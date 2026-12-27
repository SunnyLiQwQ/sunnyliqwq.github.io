'use strict';

// Keep the site/browser-tab title while showing the shorter brand in the home hero.
const SITE_TITLE = 'SunnyLiQwQ的小窝';
const HERO_TITLE = 'SunnyLiQwQ';

hexo.extend.filter.register('after_render:html', function (html) {
  if (typeof html !== 'string') return html;
  return html
    .split(`<h1 id="site-title">${SITE_TITLE}</h1>`)
    .join(`<h1 id="site-title">${HERO_TITLE}</h1>`);
});
