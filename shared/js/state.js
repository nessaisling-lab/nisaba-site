// Nisaba Hub — state loader
// Fetches shared/state.json once on page load and populates every element
// with a [data-state-key] attribute.
//
// Usage in HTML:
//   <span data-state-key="version"></span>
//   <span data-state-key="stats.roiPercent" data-format="percent"></span>
//   <a data-state-key="urls.installer" data-attr="href">Download</a>
//   <span data-state-key="stats.portfolioValue" data-format="currency"></span>
//   <span data-state-key="lastShipDate" data-format="date"></span>

(function () {
  'use strict';

  // Resolve state.json path relative to where this script is loaded from.
  // Works whether the page is at /, /hub/, /status/, /pitches/, etc.
  // document.currentScript is null for defer/async scripts — find the
  // <script> tag by src match instead.
  const STATE_URL = (() => {
    const scripts = Array.from(document.getElementsByTagName('script'));
    const me = scripts.find((s) => s.src && /\/shared\/js\/state\.js/.test(s.src));
    if (me) {
      return me.src.replace(/\/js\/state\.js.*$/, '/state.json');
    }
    return '/shared/state.json';
  })();

  function resolveKey(obj, path) {
    return path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);
  }

  function format(value, kind) {
    if (value == null) return '';
    switch (kind) {
      case 'percent':
        return (typeof value === 'number' ? value.toFixed(2) : value) + '%';
      case 'currency':
        return '$' + Number(value).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      case 'number':
        return Number(value).toLocaleString('en-US');
      case 'date':
        try {
          const d = new Date(value);
          return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
        } catch (e) {
          return value;
        }
      case 'commit':
        return typeof value === 'string' ? value.slice(0, 7) : value;
      default:
        return value;
    }
  }

  function paint(state) {
    document.querySelectorAll('[data-state-key]').forEach((el) => {
      const path = el.dataset.stateKey;
      const value = resolveKey(state, path);
      const attr = el.dataset.attr;
      const fmt = el.dataset.format;

      if (value === undefined) {
        console.warn('[state.js] missing key:', path);
        return;
      }

      if (attr) {
        el.setAttribute(attr, value);
      } else {
        el.textContent = format(value, fmt);
      }
    });

    // Templated lists: <ul data-state-list="recentCommits" data-state-template="..."></ul>
    document.querySelectorAll('[data-state-list]').forEach((el) => {
      const path = el.dataset.stateList;
      const list = resolveKey(state, path);
      if (!Array.isArray(list)) return;

      const template = el.dataset.stateTemplate || el.innerHTML;
      el.innerHTML = list
        .map((item) =>
          template.replace(/\{\{\s*([\w.]+)\s*\}\}/g, (_, key) => {
            const v = resolveKey(item, key);
            return v == null ? '' : String(v);
          })
        )
        .join('');
    });

    // Fire a custom event so pages can hook into state-loaded
    document.dispatchEvent(new CustomEvent('state:loaded', { detail: state }));
  }

  fetch(STATE_URL, { cache: 'no-cache' })
    .then((r) => {
      if (!r.ok) throw new Error('state.json fetch failed: ' + r.status);
      return r.json();
    })
    .then(paint)
    .catch((err) => {
      console.error('[state.js]', err);
      document.querySelectorAll('[data-state-key]').forEach((el) => {
        if (!el.textContent.trim()) el.textContent = '—';
      });
    });
})();
