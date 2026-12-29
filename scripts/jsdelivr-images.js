'use strict';

const fs = require('fs');
const path = require('path');

// Serve repository images through jsDelivr's gcore endpoint.
// cdn.jsdelivr.net / fastly.jsdelivr.net redirect GitHub image files to
// raw.githubusercontent.com, which is slow or blocked on many networks.
// gcore serves images directly, but its @main cache can keep an old image when
// a same-named cover is overwritten. Pin to an immutable commit that jsDelivr
// has already indexed so every URL resolves to the intended image.
//
// IMPORTANT: after replacing any image, update CDN_REF to the pushed commit
// that contains the new image (and confirm gcore can serve that commit).
const CDN_REF = '7d0db0cbf3766fa47a80580e5db90411e24563bd';
const CDN_BASE =
  `https://gcore.jsdelivr.net/gh/SunnyLiQwQ/sunnyliqwq.github.io@${CDN_REF}/source`;

// jsDelivr rejects single GitHub files larger than 20 MB; keep those on GitHub Pages.
const MAX_CDN_FILE_BYTES = 20 * 1000 * 1000;
const largeFileCache = new Map();

const imagePath = String.raw`((?:images|img)/[^"'()\s<>]+?\.(?:jpe?g|png|gif|webp|svg|avif)(?:\?[^"'()\s<>]*)?)`;

function exceedsCdnLimit (imagePath) {
  let clean = imagePath.split('?')[0];
  try {
    clean = decodeURIComponent(clean);
  } catch (err) {
    // keep the original path if it contains malformed escape sequences
  }
  clean = clean.replace(/^\/+/, '');
  if (largeFileCache.has(clean)) return largeFileCache.get(clean);

  let tooLarge = false;
  try {
    const stat = fs.statSync(path.join(hexo.source_dir, clean));
    tooLarge = stat.isFile() && stat.size > MAX_CDN_FILE_BYTES;
  } catch (err) {
    // missing files should keep their normal URL rewriting behavior
  }
  largeFileCache.set(clean, tooLarge);
  return tooLarge;
}

function rewriteImages(html) {
  if (typeof html !== 'string') return html;

  // Absolute GitHub Pages image URLs, including Open Graph and structured data.
  const absolute = new RegExp(
    `(?:https?:)?\\/\\/sunnyliqwq\\.github\\.io\\/${imagePath}`,
    'gi'
  );
  html = html.replace(absolute, (match, imagePath) =>
    exceedsCdnLimit(imagePath) ? match : `${CDN_BASE}/${imagePath}`
  );

  // Root-relative image URLs in src/data-src/style backgrounds and link tags.
  const relative = new RegExp(`(["'(])(\\/${imagePath})`, 'g');
  html = html.replace(
    relative,
    (match, prefix, imagePath) =>
      exceedsCdnLimit(imagePath) ? match : `${prefix}${CDN_BASE}${imagePath}`
  );

  return html;
}

hexo.extend.filter.register('after_render:html', rewriteImages);
