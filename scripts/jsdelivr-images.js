'use strict';

// Serve repository images through jsDelivr instead of GitHub Pages.
// Gcore was the fastest jsDelivr route measured from the author's network.
const CDN_BASE =
  'https://gcore.jsdelivr.net/gh/SunnyLiQwQ/sunnyliqwq.github.io@main/source';

const imagePath = String.raw`((?:images|img)/[^"'()\s<>]+?\.(?:jpe?g|png|gif|webp|svg|avif)(?:\?[^"'()\s<>]*)?)`;

function rewriteImages(html) {
  if (typeof html !== 'string') return html;

  // Absolute GitHub Pages image URLs, including Open Graph and structured data.
  const absolute = new RegExp(
    `(?:https?:)?\\/\\/sunnyliqwq\\.github\\.io\\/${imagePath}`,
    'gi'
  );
  html = html.replace(absolute, (match, path) => `${CDN_BASE}/${path}`);

  // Root-relative image URLs in src/data-src/style backgrounds and link tags.
  const relative = new RegExp(`(["'(])(\\/${imagePath})`, 'g');
  html = html.replace(
    relative,
    (match, prefix, path) => `${prefix}${CDN_BASE}${path}`
  );

  return html;
}

hexo.extend.filter.register('after_render:html', rewriteImages);
