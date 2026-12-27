/**
 * Reference cards for cross-post and external citations.
 *
 * Usage in a Markdown post:
 *   {% linkcard 20230806-01 %}                 -> an article on this site
 *   {% linkcard 20230806-01 compact %}         -> compact variant for lists/TOCs
 *   {% linkcard https://zhuanlan.zhihu.com/p/… %} -> a curated external card
 *
 * Metadata lives in source/_data/link_cards.json. Internal links resolve to the
 * deployed GitHub Pages URL recorded there; external cards stay on the original site.
 */
'use strict'

const fs = require('fs')
const path = require('path')

let cachedData = null
let cachedMtime = 0
const warned = new Set()

function loadData () {
  const file = path.join(hexo.base_dir, 'source', '_data', 'link_cards.json')
  const mtime = fs.statSync(file).mtimeMs
  if (!cachedData || mtime !== cachedMtime) {
    cachedData = JSON.parse(fs.readFileSync(file, 'utf8'))
    cachedMtime = mtime
  }
  return cachedData
}

function escapeHTML (value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch])
}

function findCard (target, data) {
  if (/^https?:\/\//i.test(target)) {
    const clean = target.replace(/\/+$/, '')
    const card = data.external[target] || data.external[clean] || data.external[clean + '/']
    return card ? { card, external: true } : null
  }
  const key = target.replace(/^zhihu:/i, '')
  const card = data.internal[key] || Object.values(data.internal).find(item => item.zhihu_id === key)
  return card ? { card, external: false } : null
}

function renderCard (args) {
  const target = (args[0] || '').trim()
  const compact = args.slice(1).some(x => x === 'compact' || x === 'mini')
  const found = findCard(target, loadData())
  if (!found) {
    if (!warned.has(target)) {
      warned.add(target)
      hexo.log.warn('[link-card] unknown card target: %s', target)
    }
    return /^https?:\/\//i.test(target)
      ? `<a href="${escapeHTML(target)}">${escapeHTML(target)}</a>`
      : escapeHTML(target)
  }

  const { card, external } = found
  const classes = ['zh-ref-card', external ? 'zh-ref-card--external' : 'zh-ref-card--internal']
  if (compact) classes.push('zh-ref-card--compact')

  const kind = external ? '知乎文章' : '站内文章'
  const meta = external
    ? [card.author, card.published].filter(Boolean).join(' · ')
    : ['SunnyLiQwQ', card.date].filter(Boolean).join(' · ')
  const column = !external && card.column
    ? `<span class="zh-ref-card__column">${escapeHTML(card.column)}</span>`
    : ''
  const desc = card.description
    ? `<span class="zh-ref-card__desc">${escapeHTML(card.description)}</span>`
    : ''
  const thumb = card.image
    ? `<span class="zh-ref-card__thumb"><img src="${escapeHTML(card.image)}" alt="" loading="lazy" decoding="async"></span>`
    : ''
  const linkAttrs = external ? ' target="_blank" rel="noopener noreferrer"' : ''

  return `<a class="${classes.join(' ')}" href="${escapeHTML(card.url)}"${linkAttrs}>` +
    '<span class="zh-ref-card__content">' +
      '<span class="zh-ref-card__eyebrow">' +
        `<span class="zh-ref-card__kind">${kind}</span>${column}` +
      '</span>' +
      `<span class="zh-ref-card__title">${escapeHTML(card.title)}</span>` +
      desc +
      '<span class="zh-ref-card__meta">' +
        `<span class="zh-ref-card__meta-text">${escapeHTML(meta)}</span>` +
        '<span class="zh-ref-card__cta" aria-hidden="true">阅读全文 <span class="zh-ref-card__arrow">→</span></span>' +
      '</span>' +
    '</span>' +
    thumb +
  '</a>'
}

hexo.extend.tag.register('linkcard', renderCard, { ends: false })
