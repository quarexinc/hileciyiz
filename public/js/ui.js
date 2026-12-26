// Visual effects: weather canvas, custom cursor, scanlines, scroll reveal,
// preloader, ambient game words. Ported cleanly from the original site.
(function () {
  'use strict';

  const REVEAL_SELECTOR = '.cheat-card, .game-cover-card, .stat-box, .review-card, .detail-block, .game-header-box';
  const HOVER_SELECTOR = 'a, button, .btn, .logo, .game-cover-card, .cheat-card, .stat-box';
  let observer = null;

  function attachHover() {
    document.querySelectorAll(HOVER_SELECTOR).forEach(el => {
      if (el.dataset.fcHover) return;
      el.dataset.fcHover = '1';
      const dot = document.getElementById('cursor-dot');
      const ring = document.getElementById('cursor-ring');
      if (!dot || !ring) return;
      el.addEventListener('mouseenter', () => {
        ring.classList.add('hovered');
        dot.classList.add('hovered');
      });
      el.addEventListener('mouseleave', () => {
        ring.classList.remove('hovered');
        dot.classList.remove('hovered');
      });
    });
  }

  function refreshReveal() {
    attachHover();
    const els = document.querySelectorAll(REVEAL_SELECTOR);
    if (!('IntersectionObserver' in window)) {
      els.forEach(el => { el.style.opacity = '1'; el.style.transform = 'none'; });
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
    }
    els.forEach(el => {
      if (el.dataset.fcReveal) return;
      el.dataset.fcReveal = '1';
      el.style.opacity = '0';
      el.style.transform = 'translateY(28px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(el);
    });
  }

  function initWeather() {
    const old = document.getElementById('snowCanvas');
    if (old) old.remove();
    if (document.getElementById('weatherCanvas')) return;

    const canvas = document.createElement('canvas');
    canvas.id = 'weatherCanvas';
    canvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:200;opacity:1;';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    let W = window.innerWidth, H = window.innerHeight;
    canvas.width = W; canvas.height = H;

    const snowflakes = [], raindrops = [];
    for (let i = 0; i < 40; i++) {
      snowflakes.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 2.5 + 0.8, d: Math.random() * 40, o: Math.random() * 0.45 + 0.1 });
    }
    for (let i = 0; i < 70; i++) {
      raindrops.push({ x: Math.random() * W, y: Math.random() * H, l: Math.random() * 18 + 8, s: Math.random() * 14 + 12, o: Math.random() * 0.18 + 0.04 });
    }
    let angle = 0;

    function draw() {
      ctx.clearRect(0, 0, W, H);
      for (const p of snowflakes) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2, true);
        ctx.fillStyle = 'rgba(0,162,255,' + p.o + ')';
        ctx.shadowBlur = 12;
        ctx.shadowColor = 'rgba(0,162,255,0.6)';
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      for (const r of raindrops) {
        ctx.beginPath();
        ctx.moveTo(r.x, r.y);
        ctx.lineTo(r.x - r.l * 0.18, r.y + r.l);
        ctx.strokeStyle = 'rgba(0,229,255,' + r.o + ')';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      angle += 0.01;
      for (let i = 0; i < snowflakes.length; i++) {
        const p = snowflakes[i];
        p.y += Math.cos(angle + p.d) + 0.8 + p.r / 2;
        p.x += Math.sin(angle) * 1.5;
        if (p.x > W + 5 || p.x < -5 || p.y > H) {
          snowflakes[i] = { x: Math.random() * W, y: -10, r: p.r, d: p.d, o: p.o };
        }
      }
      for (const r of raindrops) {
        r.y += r.s;
        r.x -= r.s * 0.15;
        if (r.y > H || r.x < 0) {
          r.y = -20;
          r.x = Math.random() * W + 100;
        }
      }
    }
    setInterval(draw, 30);
    window.addEventListener('resize', () => {
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W; canvas.height = H;
    });
  }

  function initCursor() {
    if (document.getElementById('cursor-dot')) return;
    const dot = document.createElement('div');
    dot.id = 'cursor-dot';
    const ring = document.createElement('div');
    ring.id = 'cursor-ring';
    document.body.appendChild(dot);
    document.body.appendChild(ring);

    let mx = -200, my = -200, rx = -200, ry = -200;
    window.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate(${mx - 3}px,${my - 3}px)`;
    });
    (function animRing() {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      ring.style.transform = `translate(${rx - 18}px,${ry - 18}px)`;
      requestAnimationFrame(animRing);
    })();

    if (!document.getElementById('scanlines')) {
      const sl = document.createElement('div');
      sl.id = 'scanlines';
      document.body.appendChild(sl);
    }
  }

  function initPreloader() {
    try {
      if (sessionStorage.getItem('fc_loaded')) return;
      sessionStorage.setItem('fc_loaded', '1');
    } catch (_) {}

    const preloader = document.createElement('div');
    preloader.id = 'preloader';
    preloader.innerHTML = '<div class="preloader-inner"><div class="pre-logo"><i class="fa-solid fa-shield-halved"></i></div><div class="pre-text">FeelCheats</div><div class="pre-bar"><div class="pre-fill"></div></div><div class="pre-hint">Güvenli bağlantı kuruluyor...</div></div>';
    document.body.appendChild(preloader);

    const fill = preloader.querySelector('.pre-fill');
    const hint = preloader.querySelector('.pre-hint');
    const msgs = ['Güvenli bağlantı kuruluyor...', 'Veritabanı senkronize ediliyor...', 'Hazır!'];
    let p = 0;
    const interval = setInterval(() => {
      p = Math.min(100, p + Math.random() * 22 + 6);
      fill.style.width = p + '%';
      hint.textContent = msgs[Math.min(Math.floor(p / 100 * (msgs.length - 1)), msgs.length - 1)];
      if (p >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          preloader.style.opacity = '0';
          preloader.style.transition = 'opacity 0.6s ease';
          setTimeout(() => preloader.remove(), 700);
        }, 300);
      }
    }, 110);
  }

  function initAmbient() {
    if (document.querySelector('.ambient-game-words')) return;
    const words = ['RUST', 'CS2', 'FIVEM'];
    const layer = document.createElement('div');
    layer.className = 'ambient-game-words';
    layer.setAttribute('aria-hidden', 'true');
    document.body.appendChild(layer);
    const spawn = () => {
      const el = document.createElement('span');
      el.className = 'ambient-game-word';
      el.textContent = words[Math.floor(Math.random() * words.length)];
      const duration = 4.2 + Math.random() * 2.8;
      el.style.left = (4 + Math.random() * 88) + 'vw';
      el.style.top = (8 + Math.random() * 82) + 'vh';
      el.style.fontSize = (11 + Math.random() * 7) + 'px';
      el.style.setProperty('--word-duration', duration + 's');
      layer.appendChild(el);
      setTimeout(() => el.remove(), duration * 1000 + 100);
    };
    spawn();
    setInterval(spawn, 1250 + Math.random() * 850);
  }

  window.FC = window.FC || {};
  window.FC.refreshUI = refreshReveal;

  document.addEventListener('DOMContentLoaded', () => {
    initWeather();
    initCursor();
    initPreloader();
    initAmbient();
    refreshReveal();
  });
})();
