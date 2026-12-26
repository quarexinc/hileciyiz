// Client-side router and page renderer. One shell on Vercel, all routes handled here.
(function () {
  'use strict';

  const DATA = window.FC_DATA;
  const CFG = window.FC_CONFIG;
  const GAME_KEYS = Object.keys(DATA.GAMES);

  const state = {
    route: 'home',
    game: null,
    cheatId: null,
    search: '',
    filter: 'all'
  };

  const esc = s => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  const t = key => window.FC.t(key);
  const gameCount = key => DATA.CHEATS.filter(c => c.game === key).length;
  const findCheat = id => DATA.CHEATS.find(c => c.id === id);

  function downloadButton(label, cls) {
    return `<a href="${esc(CFG.DOWNLOAD_URL)}" download="${esc(CFG.DOWNLOAD_NAME)}" rel="noopener" class="${cls}" data-download="${esc(label)}"><i class="fa-solid fa-download"></i> ${t('btn_download_now')}</a>`;
  }

  function breadcrumb(items) {
    return `<div class="breadcrumb">${items.map((item, i) => {
      const sep = i ? '<span><i class="fa-solid fa-chevron-right" style="font-size:10px;"></i></span>' : '';
      const link = item.href
        ? `<a href="${esc(item.href)}">${item.icon ? `<i class="${item.icon}"></i> ` : ''}${esc(item.label)}</a>`
        : `<span class="bd-current">${esc(item.label)}</span>`;
      return sep + link;
    }).join('')}</div>`;
  }

  function homeHtml() {
    const reviews = window.FC.buildReviewTrack(window.FC.getCurrentLang());
    return `
      <section class="hero">
        <div class="status-badge">
          <span class="pulse-dot"></span>
          <span data-i18n="hero_badge">${t('hero_badge')}</span>
        </div>
        <h1>
          <span data-i18n="hero_h1_1">${t('hero_h1_1')}</span><br>
          <span class="glow-text" data-i18n="hero_h1_2">${t('hero_h1_2')}</span>
        </h1>
        <p class="hero-desc" data-i18n="hero_desc">${t('hero_desc')}</p>

        <div class="stats-container">
          <div class="stat-box">
            <div class="stat-icon"><i class="fa-solid fa-download"></i></div>
            <div class="stat-info"><strong>${DATA.CHEATS.length}+</strong><span data-i18n="stat_cheats">${t('stat_cheats')}</span></div>
          </div>
          <div class="stat-box">
            <div class="stat-icon"><i class="fa-solid fa-shield-halved"></i></div>
            <div class="stat-info"><strong>%100</strong><span data-i18n="stat_safe">${t('stat_safe')}</span></div>
          </div>
          <div class="stat-box">
            <div class="stat-icon"><i class="fa-solid fa-gamepad"></i></div>
            <div class="stat-info"><strong>${GAME_KEYS.length}</strong><span data-i18n="stat_games">${t('stat_games')}</span></div>
          </div>
          <div class="stat-box">
            <div class="stat-icon"><i class="fa-solid fa-bolt"></i></div>
            <div class="stat-info"><strong data-i18n="stat_instant">${t('stat_instant')}</strong><span data-i18n="stat_download">${t('stat_download')}</span></div>
          </div>
        </div>

        <div class="hero-actions">
          <a href="${esc(CFG.DOWNLOAD_URL)}" download="${esc(CFG.DOWNLOAD_NAME)}" rel="noopener" class="btn btn-primary" data-download="Ana Sayfa"><i class="fa-solid fa-download"></i> <span data-i18n="btn_download">${t('btn_download')}</span></a>
          <a class="btn btn-ghost" href="/kategoriler"><i class="fa-solid fa-compass"></i> <span data-i18n="btn_browse">${t('btn_browse')}</span></a>
          <a href="#reviews" class="btn btn-ghost"><i class="fa-solid fa-star"></i> <span data-i18n="btn_reviews">${t('btn_reviews')}</span></a>
        </div>
      </section>

      <section class="reviews-section" id="reviews">
        <div class="section-header">
          <span class="eyebrow"><i class="fa-solid fa-star"></i> <span data-i18n="sec_reviews_eye">${t('sec_reviews_eye')}</span></span>
          <h2>
            <span data-i18n="sec_reviews_h2_1">${t('sec_reviews_h2_1')}</span>
            <span class="glow-text" data-i18n="sec_reviews_h2_2">${t('sec_reviews_h2_2')}</span>
          </h2>
          <p data-i18n="sec_reviews_desc">${t('sec_reviews_desc')}</p>
        </div>
        <div class="review-marquee"><div class="review-track">${reviews}</div></div>
      </section>`;
  }

  function categoriesHtml() {
    const cards = GAME_KEYS.map(key => {
      const g = DATA.GAMES[key];
      const count = gameCount(key);
      const badgeKey = key === 'cs2' ? 'badge_trend' : key === 'valorant' ? 'badge_popular' : 'badge_stable';
      return `
        <div class="game-cover-card" style="background-image:linear-gradient(to top, rgba(6,20,42,1) 0%, rgba(6,20,42,.45) 55%, rgba(6,20,42,.12) 100%), url('${g.cover}');">
          <div class="card-top">
            <div class="badge-tag ${g.badge.cls}"><i class="fa-solid ${g.badge.icon}"></i> ${t(badgeKey)}</div>
            <div class="badge-count">${t(count === 1 ? 'badge_cheats1' : 'badge_cheats3').replace(/^\d+\s/, count + ' ')}</div>
          </div>
          <div class="card-bottom">
            <div class="game-icon-box"><i class="fa-solid ${g.icon}"></i></div>
            <h3>${esc(g.name)}</h3>
            <p><span data-i18n="${g.descKey}">${t(g.descKey)}</span></p>
            <a class="btn-arrow" href="/${key}" aria-label="${esc(g.name)}"><i class="fa-solid fa-arrow-right"></i></a>
          </div>
        </div>`;
    }).join('');

    return `
      ${breadcrumb([
        { href: '/', label: t('nav_home'), icon: 'fa-solid fa-house' },
        { label: t('nav_categories') }
      ])}
      <div class="section-header" style="text-align:center;margin-bottom:50px;padding:40px 0;">
        <span class="eyebrow" style="background:rgba(0,162,255,0.1);border:1px solid rgba(0,162,255,0.3);"><i class="fa-solid fa-list"></i> <span data-i18n="cat_eyebrow">${t('cat_eyebrow')}</span></span>
        <h2><span data-i18n="cat_title_1">${t('cat_title_1')}</span> <span class="glow-text" data-i18n="cat_title_2">${t('cat_title_2')}</span></h2>
        <p data-i18n="cat_desc">${t('cat_desc')}</p>
      </div>
      <div class="game-cards-container">${cards}</div>`;
  }

  function cheatCard(c) {
    const badges = [];
    if (c.status === 'safe') badges.push(`<span class="badge-safe"><i class="fa-solid fa-shield-halved"></i> ${t('cc_safe')}</span>`);
    if (c.updated) badges.push(`<span class="badge-updated"><i class="fa-solid fa-rotate"></i> ${t('cc_updated')}</span>`);
    const tags = (c.tags || []).map(([icon, label]) => `<span><i class="${icon}"></i> ${esc(label)}</span>`).join('');
    return `
      <div class="cheat-card">
        <div class="cc-image" style="background-image:url('${esc(c.bgImage)}');">
          ${badges.length ? `<div class="cc-badges-left">${badges.join('')}</div>` : ''}
          <div class="cc-badges-right"><span class="badge-type">${esc(c.type)}</span></div>
        </div>
        <div class="cc-content">
          <h3>${esc(c.title)}</h3>
          <p>${esc(c.summary)}</p>
          <div class="cc-tags">${tags}</div>
        </div>
        <div class="cc-footer">
          <div class="cc-views"><i class="fa-regular fa-eye"></i> ${c.views}</div>
          <a class="cc-btn" href="/cheat-detail/${esc(c.id)}"><span data-i18n="btn_detail">${t('btn_detail')}</span> <i class="fa-solid fa-arrow-right"></i></a>
        </div>
        <div style="padding:0 17px 17px;">${downloadButton(c.title, 'download-btn')}</div>
      </div>`;
  }

  function filterMatches(c) {
    const f = state.filter;
    if (f === 'all') return true;
    if (f === 'safe') return c.status === 'safe';
    if (f === 'external') return c.type.toLowerCase() === 'external';
    if (f === 'internal') return c.type.toLowerCase() === 'internal';
    if (f === 'script') return c.type.toLowerCase() === 'script';
    return true;
  }

  function searchMatches(c) {
    const q = state.search.trim().toLowerCase();
    if (!q) return true;
    const hay = [c.title, c.summary, c.type, c.author, c.about,
      ...(c.tags || []).map(x => x[1]), ...(c.features || []).map(x => x[1])].join(' ').toLowerCase();
    return hay.includes(q);
  }

  function gameCardsHtml(key) {
    const list = DATA.CHEATS.filter(c => c.game === key).filter(filterMatches).filter(searchMatches);
    return {
      count: list.length,
      html: list.length
        ? list.map(cheatCard).join('')
        : `<div class="detail-block" style="text-align:center;padding:40px;grid-column:1/-1;">${t('results_found')}: 0</div>`
    };
  }

  function gameHtml(key) {
    const g = DATA.GAMES[key];
    const all = DATA.CHEATS.filter(c => c.game === key);
    const rendered = gameCardsHtml(key);
    const filters = [
      ['all', 'fa-solid fa-layer-group', 'filter_all'],
      ['external', 'fa-solid fa-arrow-up-right-from-square', 'filter_ext'],
      ['internal', 'fa-solid fa-microchip', 'filter_int'],
      ['script', 'fa-solid fa-scroll', 'filter_scr'],
      ['safe', 'fa-solid fa-shield', 'filter_bypass']
    ];
    const titleKey = 'page_' + key + '_title';
    const descKey = 'page_' + key + '_desc';

    return `
      ${breadcrumb([
        { href: '/', label: t('nav_home'), icon: 'fa-solid fa-house' },
        { href: '/kategoriler', label: t('nav_categories'), icon: 'fa-solid fa-layer-group' },
        { label: g.name }
      ])}
      <section class="game-header-box ${esc(g.headerClass)}" ${g.headerStyle ? `style="${esc(g.headerStyle)}"` : ''}>
        <div class="gh-left">
          <div class="gh-icon"><i class="fa-solid ${g.icon}"></i></div>
          <div class="gh-text">
            <h1 data-i18n="${titleKey}">${t(titleKey)}</h1>
            <p data-i18n="${descKey}">${t(descKey)}</p>
          </div>
        </div>
        <div class="gh-right">
          <div class="gh-stat"><strong>${all.length}</strong><span>HİLE</span></div>
          <div class="gh-stat"><strong>${all.filter(c => c.status === 'safe').length}</strong><span>${t('cc_safe')}</span></div>
        </div>
      </section>

      <div class="tools-bar">
        <div class="search-box">
          <i class="fa-solid fa-search"></i>
          <input type="text" data-search placeholder="${esc(t('search_ph'))}" value="${esc(state.search)}">
        </div>
        <div class="filters-group">
          ${filters.map(([val, icon, keyName]) => `<button class="filter-btn${state.filter === val ? ' active' : ''}" data-filter="${val}"><i class="${icon}"></i> ${t(keyName)}</button>`).join('')}
        </div>
        <div class="results-count" data-results-count>${rendered.count} ${t('results_found')}</div>
      </div>

      <div class="cheat-cards-container" data-cards>${rendered.html}</div>`;
  }

  function detailHtml(id) {
    const c = findCheat(id) || DATA.CHEATS[0];
    const g = DATA.GAMES[c.game];
    const related = DATA.CHEATS.filter(x => x.id !== c.id).slice(0, 2);
    const badges = [];
    if (c.status === 'safe') badges.push(`<span class="badge-safe"><i class="fa-solid fa-shield-halved"></i> ${t('cc_safe')}</span>`);
    if (c.updated) badges.push(`<span class="badge-updated"><i class="fa-solid fa-rotate"></i> ${t('cc_updated')}</span>`);
    badges.push(`<span class="badge-type"><i class="fa-solid fa-gamepad"></i> ${esc(g.short)}</span>`);
    const features = (c.features || []).map(([icon, label]) => `<div class="feature-item"><i class="${icon}"></i> ${esc(label)}</div>`).join('');
    const relatedHtml = related.map(r => `
      <a class="related-item" href="/cheat-detail/${esc(r.id)}">
        <div class="related-img" style="background-image:url('${esc(r.bgImage)}');"></div>
        <div class="related-text"><h5>${esc(r.title)}</h5><span>${esc(r.type)}</span></div>
      </a>`).join('');

    return `
      ${breadcrumb([
        { href: '/', label: t('nav_home'), icon: 'fa-solid fa-house' },
        { href: '/kategoriler', label: t('nav_categories'), icon: 'fa-solid fa-layer-group' },
        { href: '/' + c.game, label: g.name },
        { label: c.title }
      ])}
      <div class="detail-layout">
        <div class="detail-main">
          <div class="detail-block hero-detail-block">
            <div class="hero-detail-bg" style="background-image:url('${esc(c.bgImage)}');"></div>
            <div class="hero-detail-overlay"></div>
            <div class="hero-detail-content">
              <div class="detail-badges">${badges.join('')}</div>
              <h1>${esc(c.title)}</h1>
              <div class="detail-meta">
                <span><i class="fa-solid fa-folder"></i> ${esc(c.type)}</span>
                <span><i class="fa-regular fa-eye"></i> ${c.views}</span>
                <span><i class="fa-solid fa-user"></i> ${esc(c.author)}</span>
              </div>
            </div>
          </div>
          <div class="detail-block">
            <div class="detail-block-header"><i class="fa-solid fa-circle-info"></i> <span data-i18n="detail_about">${t('detail_about')}</span></div>
            <div class="text-content"><p>${esc(c.about)}</p></div>
          </div>
          <div class="detail-block">
            <div class="detail-block-header"><i class="fa-solid fa-list-check"></i> <span data-i18n="detail_features">${t('detail_features')}</span></div>
            <div class="features-grid">${features}</div>
          </div>
        </div>
        <div class="detail-sidebar">
          <div class="detail-block">
            <div class="detail-block-header" style="font-size:14px;margin-bottom:15px;"><i class="fa-solid fa-cloud-arrow-down"></i> <span data-i18n="detail_download">${t('detail_download')}</span></div>
            ${downloadButton(c.title, 'download-btn')}
            <button class="how-it-works-btn" onclick="document.getElementById('how-it-works-modal').style.display='flex'"><i class="fa-solid fa-circle-info"></i> <span data-i18n="btn_howworks">${t('btn_howworks')}</span></button>
            <div class="file-info"><span data-i18n="detail_file">${t('detail_file')}</span> <span>${esc(CFG.DOWNLOAD_NAME)}</span> <i class="fa-solid fa-circle-info" style="color:#555;"></i></div>
          </div>
          <div class="detail-block">
            <div class="detail-block-header" style="font-size:14px;margin-bottom:15px;"><i class="fa-solid fa-user"></i> <span data-i18n="detail_author">${t('detail_author')}</span></div>
            <div class="author-info">
              <div class="author-avatar" style="background-image:url('/resim/hileresimleri/PP.png');background-size:cover;background-position:center;"></div>
              <div class="author-details"><h4>${esc(c.author)}</h4><p data-i18n="author_title">${t('author_title')}</p></div>
            </div>
          </div>
          <div class="detail-block">
            <div class="detail-block-header" style="font-size:14px;margin-bottom:15px;"><i class="fa-solid fa-layer-group"></i> <span data-i18n="detail_related">${t('detail_related')}</span></div>
            <div class="related-list">${relatedHtml}</div>
          </div>
        </div>
      </div>`;
  }

  function parseRoute() {
    let path = decodeURIComponent(location.pathname).replace(/\/+$/, '') || '/';
    path = path.replace(/\.html$/i, '');
    const params = new URLSearchParams(location.search);

    if (path === '/' || path === '') return { route: 'home' };
    if (path === '/kategoriler') return { route: 'categories' };
    if (path === '/cheat-detail' || path.startsWith('/cheat-detail/')) {
      const id = params.get('id') || path.split('/')[2] || DATA.CHEATS[0].id;
      return { route: 'detail', cheatId: findCheat(id) ? id : DATA.CHEATS[0].id };
    }
    const key = path.slice(1);
    if (DATA.GAMES[key]) return { route: 'game', game: key };
    return { route: 'home' };
  }

  function updateHeader() {
    const nav = document.querySelector('.main-nav');
    if (!nav) return;
    const oldGame = nav.querySelector('[data-nav="game"]');
    if (oldGame) oldGame.remove();

    let active = state.route === 'categories' ? 'kategoriler' : state.route === 'home' ? 'home' : '';
    if (state.route === 'game' || state.route === 'detail') {
      const key = state.route === 'game' ? state.game : findCheat(state.cheatId).game;
      const g = DATA.GAMES[key];
      const a = document.createElement('a');
      a.setAttribute('data-nav', 'game');
      a.setAttribute('href', '/' + key);
      a.classList.add('active');
      a.innerHTML = `<i class="fa-solid ${g.icon}"></i> ${esc(g.short)}`;
      nav.appendChild(a);
      active = 'game';
    }
    nav.querySelectorAll('a').forEach(a => {
      a.classList.toggle('active', a.getAttribute('data-nav') === active);
    });
  }

  function render(isRefresh) {
    const next = parseRoute();
    if (!isRefresh && (next.game !== state.game || next.route !== state.route)) {
      state.search = '';
      state.filter = 'all';
    }
    state.route = next.route;
    state.game = next.game || null;
    state.cheatId = next.cheatId || null;

    const root = document.getElementById('app');
    if (!root) return;

    if (next.route === 'home') {
      root.className = '';
      root.innerHTML = homeHtml();
      document.title = 'FeelCheats | #1 Ücretsiz Oyun Hileleri';
    } else if (next.route === 'categories') {
      root.className = 'page-container';
      root.innerHTML = categoriesHtml();
      document.title = 'FeelCheats | Kategoriler';
    } else if (next.route === 'game') {
      root.className = 'page-container';
      root.innerHTML = gameHtml(next.game);
      document.title = 'FeelCheats | ' + DATA.GAMES[next.game].title;
    } else {
      root.className = 'page-container';
      root.innerHTML = detailHtml(next.cheatId);
      document.title = 'FeelCheats | ' + findCheat(next.cheatId).title;
    }

    updateHeader();
    if (window.FC && typeof window.FC.refreshUI === 'function') window.FC.refreshUI();
  }

  function navigate(target) {
    const url = new URL(target, location.origin);
    const full = url.pathname + url.search + url.hash;
    if (full !== location.pathname + location.search + location.hash) {
      history.pushState({}, '', full);
    }
    render(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateGameList() {
    const container = document.querySelector('[data-cards]');
    const count = document.querySelector('[data-results-count]');
    if (!container || !state.game) return;
    const rendered = gameCardsHtml(state.game);
    container.innerHTML = rendered.html;
    if (count) count.textContent = `${rendered.count} ${t('results_found')}`;
    if (window.FC && typeof window.FC.refreshUI === 'function') window.FC.refreshUI();
  }

  document.addEventListener('click', e => {
    const dl = e.target.closest('[data-download]');
    if (dl && window.FC.logDownload) window.FC.logDownload(dl.getAttribute('data-download'));

    const filter = e.target.closest('[data-filter]');
    if (filter) {
      state.filter = filter.getAttribute('data-filter');
      document.querySelectorAll('[data-filter]').forEach(b => b.classList.toggle('active', b === filter));
      updateGameList();
      return;
    }

    const link = e.target.closest('a[href]');
    if (!link || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (link.target === '_blank' || link.hasAttribute('download')) return;
    const href = link.getAttribute('href');
    if (!href || !href.startsWith('/') || /^\/(js|resim|style\.css)(\/|$)/.test(href)) return;
    e.preventDefault();
    navigate(href);
  });

  document.addEventListener('input', e => {
    if (e.target.matches('[data-search]')) {
      state.search = e.target.value;
      updateGameList();
    }
  });

  window.addEventListener('popstate', () => render(false));

  window.FC = window.FC || {};
  window.FC.render = render;
  window.FC.refresh = () => render(true);
  window.FC.navigate = navigate;

  document.addEventListener('DOMContentLoaded', () => {
    render(false);
    window.FC.logVisit(location.pathname + location.search);
  });
})();
