/**
 * Render the LaTeX in imported Zhihu articles to self-contained KaTeX HTML.
 *
 * The importer protects $...$ / $$...$$ from Nunjucks with {% raw %}; by the
 * time this after_post_render filter runs, Hexo has removed those wrappers and
 * marked has produced HTML. Rendering here keeps the generated GitHub Pages
 * site static and avoids relying on a client-side math CDN.
 */
'use strict'

const katex = require('katex')
require('katex/contrib/mhchem')
const { unescapeHTML } = require('hexo-util')

const KATEX_OPTIONS = {
  throwOnError: false,
  strict: 'ignore',
  trust: false,
  output: 'htmlAndMathml'
}

function renderDisplay (tex) {
  return katex.renderToString(tex, { ...KATEX_OPTIONS, displayMode: true })
}

function renderInline (tex) {
  return katex.renderToString(tex, { ...KATEX_OPTIONS, displayMode: false })
}

function sanitizeTex (tex) {
  let out = unescapeHTML(tex.replace(/<br\s*\/?>/gi, '\n')).trim()
  out = out.replace(/[’‘]/g, "'")
  // A couple of source formulas end with one stray backslash or an empty ^ group.
  const trailing = out.match(/\\+$/)
  if (trailing && trailing[0].length % 2 === 1) out = out.slice(0, -1).trimEnd()
  if (out.includes('\\ce{')) out = out.replace(/\s*\^\s*}/g, '}')
  // Source uses "\int_0^\vec I" once where the superscript needs a group.
  out = out.replace(/\^\\vec\s+([A-Za-z])/g, '^{\\vec $1}')
  return out
}

function renderMath (html) {
  let output = html
  // Block formulas pass through marked as literal $$ ... $$ blocks on their own lines.
  // The line anchors matter: two adjacent inline formulas can produce "$A$$B$" in HTML.
  output = output.replace(/(^|\n)\$\$[ \t]*\n([\s\S]*?)\n\$\$[ \t]*(?=\n|$)/g, (whole, lead, tex) => {
    const clean = sanitizeTex(tex)
    if (!clean) return whole
    try {
      return `${lead}<div class="math-block">${renderDisplay(clean)}</div>`
    } catch (err) {
      hexo.log.warn('[math] display formula failed: %s', err.message)
      return whole
    }
  })

  // Inline formulas: only rewrite text nodes, never tag attributes/markup.
  const pieces = output.split(/(<[^>]+>)/g)
  for (let i = 0; i < pieces.length; i += 2) {
    if (!pieces[i].includes('$')) continue
    pieces[i] = pieces[i].replace(/\$([^$\n]+?)\$/g, (whole, tex) => {
      const clean = sanitizeTex(tex)
      if (!clean) return whole
      try {
        return renderInline(clean)
      } catch (err) {
        hexo.log.warn('[math] inline formula failed: %s', err.message)
        return whole
      }
    })
  }
  return pieces.join('')
}

hexo.extend.filter.register('after_post_render', data => {
  if (data.content && data.content.includes('$')) {
    data.content = renderMath(data.content)
  }
  return data
})
