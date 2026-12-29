'use strict';

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Serve repository images through jsDelivr instead of GitHub Pages.
// Gcore was the fastest jsDelivr route measured from the author's network.
// Pin the CDN URL to the deployed commit so renamed/replaced images never hit
// a stale jsDelivr cache entry from an earlier commit on @main.
function resolveCdnRef () {
  if (process.env.GITHUB_SHA) return process.env.GITHUB_SHA;
  try {
    return execSync('git rev-parse HEAD', { cwd: hexo.base_dir, encoding: 'utf8' }).trim();
  } catch (err) {
    return 'main';
  }
}

const CDN_BASE =
  `https://gcore.jsdelivr.net/gh/SunnyLiQwQ/sunnyliqwq.github.io@${resolveCdnRef()}/source`;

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
