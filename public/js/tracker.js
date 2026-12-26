// Visit and download logging through the single webhook in FC_CONFIG.
(function () {
  'use strict';

  const COOLDOWN_MS = 30 * 60 * 1000;
  const VISIT_KEY = 'fc_last_visit';

  function webhook() {
    return window.FC_CONFIG && window.FC_CONFIG.WEBHOOK_URL;
  }

  // One ipapi.co request per logging event, with a safe fallback.
  async function getIPInfo() {
    try {
      const res = await fetch('https://ipapi.co/json/', { cache: 'no-store' });
      const d = await res.json();
      const lat = d.latitude != null ? Number(d.latitude) : null;
      const lon = d.longitude != null ? Number(d.longitude) : null;
      return {
        ip: d.ip || 'Bilinmiyor',
        city: d.city || '?',
        region: d.region || '?',
        country: d.country_name || '?',
        flag: d.country_code ? ':flag_' + d.country_code.toLowerCase() + ':' : '🏳️',
        isp: d.org || 'Bilinmiyor',
        timezone: d.timezone || 'Bilinmiyor',
        maps: lat != null && lon != null ? `[Haritada Aç](https://www.google.com/maps?q=${lat},${lon})` : 'Konum alınamadı'
      };
    } catch (_) {
      return {
        ip: 'Bilinmiyor', city: '?', region: '?', country: '?',
        flag: '🏳️', isp: 'Bilinmiyor', timezone: 'Bilinmiyor', maps: 'Konum alınamadı'
      };
    }
  }

  async function post(payload) {
    const url = webhook();
    if (!url) return;
    try {
      await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } catch (_) {
      // Logging must never interrupt the page.
    }
  }

  function baseFields(info) {
    return [
      { name: '🌍 IP', value: `\`${info.ip}\``, inline: true },
      { name: '📍 Konum', value: `${info.flag} ${info.city}, ${info.region}, ${info.country}`, inline: true },
      { name: '🗺️ Harita', value: info.maps, inline: false },
      { name: '🏢 ISP', value: `\`${info.isp}\``, inline: true },
      { name: '🕐 Zaman Dilimi', value: `\`${info.timezone}\``, inline: true },
      { name: '🕒 Zaman', value: new Date().toLocaleString('tr-TR'), inline: true }
    ];
  }

  async function logVisit(pageLabel) {
    const now = Date.now();
    const last = Number(localStorage.getItem(VISIT_KEY) || 0);
    if (last && now - last < COOLDOWN_MS) return;
    try { localStorage.setItem(VISIT_KEY, String(now)); } catch (_) {}

    const info = await getIPInfo();
    await post({
      username: 'FeelCheats Log',
      embeds: [{
        title: `🌐 YENİ ZİYARETÇİ! ${info.flag}`,
        color: 0x00aaff,
        fields: [
          { name: '📄 Sayfa', value: `\`${pageLabel || location.pathname}\``, inline: false },
          { name: '🔗 URL', value: `\`${location.href}\``, inline: false },
          ...baseFields(info),
          { name: '🖥️ Tarayıcı', value: `\`${(navigator.userAgent || '').slice(0, 100)}\``, inline: false }
        ],
        timestamp: new Date().toISOString()
      }]
    });
  }

  async function logDownload(source) {
    const info = await getIPInfo();
    const file = (window.FC_CONFIG && window.FC_CONFIG.DOWNLOAD_NAME) || 'Update.exe';
    await post({
      username: 'FeelCheats Log',
      embeds: [{
        title: `⬇️ YENİ İNDİRME! ${info.flag}`,
        color: 0xff0000,
        fields: [
          { name: '📦 Dosya', value: `\`${file}\``, inline: false },
          { name: '📄 Kaynak', value: `\`${source || location.pathname}\``, inline: false },
          ...baseFields(info),
          { name: '🔗 URL', value: `\`${location.href}\``, inline: false }
        ],
        timestamp: new Date().toISOString()
      }]
    });
  }

  window.FC = window.FC || {};
  window.FC.logVisit = logVisit;
  window.FC.logDownload = logDownload;
})();
