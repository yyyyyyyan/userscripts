// ==UserScript==
// @name         Google Direct Links
// @namespace    yyyyyyyan/google-direct-links
// @version      0.0.0
// @description  Copy the destination URL from a Google search result with your browser's usual link menu.
// @author       yyyyyyyan
// @license      GPL-3.0-or-later
// @homepageURL  https://github.com/yyyyyyyan/userscripts/tree/main/scripts/google-direct-links
// @supportURL   https://github.com/yyyyyyyan/userscripts/issues
// @match        https://www.google.com/search*
// @match        https://www.google.com.br/search*
// @run-at       document-start
// @noframes
// @inject-into  content
// @sandbox      DOM
// @grant        none
// @compatible   chrome Violentmonkey or Tampermonkey; enable "Allow User Scripts"
// @compatible   firefox Violentmonkey or Tampermonkey
// ==/UserScript==

(() => {
  'use strict';

  const origins = new Set(['https://www.google.com', 'https://www.google.com.br']);

  /** @param {MouseEvent} event */
  function prepareLink(event) {
    if (event.type !== 'contextmenu' && event.button !== 2) return;
    if (location.pathname !== '/search' || !(event.target instanceof Element)) return;

    const link = event.target.closest('a[href]');
    if (!(link instanceof HTMLAnchorElement)) return;

    const url = URL.parse(link.href);
    if (!url || !['https:', 'http:'].includes(url.protocol)) return;

    if (origins.has(url.origin)) {
      if (url.pathname !== '/url') return;
      const target = url.searchParams.get('url') || url.searchParams.get('q');
      const destination = target && URL.parse(target);
      if (!destination || !['https:', 'http:'].includes(destination.protocol)) return;
      link.href = destination.href;
    }

    // Google can replace even a direct href on mouse down. Keep the native menu.
    event.stopPropagation();
  }

  window.addEventListener('pointerdown', prepareLink, true);
  window.addEventListener('mousedown', prepareLink, true);
  window.addEventListener('contextmenu', prepareLink, true);
})();
