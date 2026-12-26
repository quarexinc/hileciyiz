// TR / EN language system + reviews marquee, sourced from FC_DATA.
(function () {
  'use strict';

  const LANG_KEY = 'fc_lang';

  function getCurrentLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      return saved === 'en' ? 'en' : 'tr';
    } catch (_) {
      return 'tr';
    }
  }

  function t(key) {
    const entry = window.FC_DATA && window.FC_DATA.TRANSLATIONS[key];
    if (!entry) return key;
    return entry[getCurrentLang()] || entry.tr || key;
  }

  function renderStars(count) {
    let s = '';
    for (let i = 1; i <= 5; i++) {
      s += i <= count ? '★' : '<span style="color:rgba(255,255,255,0.15)">★</span>';
    }
    return s;
  }

  function buildReviewTrack(lang) {
    const reviews = (window.FC_DATA.REVIEWS[lang] || window.FC_DATA.REVIEWS.tr);
    let html = '';
    // Two identical passes for the infinite marquee.
    for (let pass = 0; pass < 2; pass++) {
      for (const r of reviews) {
        html += `
          <article class="review-card">
            <header class="review-head">
              <div class="review-avatar">${r.user[0].toUpperCase()}</div>
              <div><strong>${r.user}</strong><span>${r.game}</span></div>
              <div class="review-stars">${renderStars(r.stars)}</div>
            </header>
            <p>${r.text}</p>
          </article>`;
      }
    }
    return html;
  }

  function applyLanguage(lang) {
    const active = lang === 'en' ? 'en' : 'tr';
    try { localStorage.setItem(LANG_KEY, active); } catch (_) {}

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const entry = window.FC_DATA.TRANSLATIONS[key];
      if (!entry) return;
      const value = entry[active] || entry.tr;
      if (el.tagName === 'INPUT') el.placeholder = value;
      else el.innerHTML = value;
    });

    document.querySelectorAll('.review-track').forEach(track => {
      track.innerHTML = buildReviewTrack(active);
    });

    document.querySelectorAll('.lang-toggle .lang').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === active);
    });

    document.documentElement.lang = active;
    if (window.FC && typeof window.FC.refresh === 'function') window.FC.refresh();
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.addEventListener('click', e => {
      const btn = e.target.closest('.lang-toggle .lang');
      if (!btn) return;
      e.preventDefault();
      applyLanguage(btn.getAttribute('data-lang'));
    });

    applyLanguage(getCurrentLang());
  });

  window.FC = window.FC || {};
  window.FC.getCurrentLang = getCurrentLang;
  window.FC.t = t;
  window.FC.applyLanguage = applyLanguage;
  window.FC.buildReviewTrack = buildReviewTrack;
})();
