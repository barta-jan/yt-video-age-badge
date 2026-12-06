// Video Age Badge for YouTube – shows a TV-style age badge on old videos
(() => {
  'use strict';

  const I18N = globalThis.YTA_I18N;

  const DEFAULTS = {
    language: I18N.DEFAULT_LANGUAGE, // en | cs
    thresholdYears: 1,     // how many years old a video must be to count as "archive"
    position: 'bottom-left', // top-left | top-right | bottom-left | bottom-right
    opacity: 0.8,          // badge opacity
    showDetail: true       // show year and age below the badge
  };

  const BADGE_ID = 'yt-archiv-badge';
  let settings = { ...DEFAULTS };
  const dateCache = new Map(); // videoId -> Promise<Date|null>
  let renderToken = 0;

  const t = () => I18N.t(settings.language);

  // ---------- helpers ----------

  function getVideoId() {
    const url = new URL(location.href);
    if (url.pathname === '/watch') return url.searchParams.get('v');
    return null;
  }

  function parseDate(str) {
    if (!str) return null;
    const d = new Date(str);
    return isNaN(d.getTime()) ? null : d;
  }

  // Try to read the date straight from the page (works only on the first load;
  // YouTube does not reliably update these tags when navigating between videos).
  function dateFromCurrentPage(videoId) {
    const canonical = document.querySelector('link[rel="canonical"]')?.href || '';
    if (!canonical.includes(videoId)) return null;
    const meta =
      document.querySelector('meta[itemprop="datePublished"]') ||
      document.querySelector('meta[itemprop="uploadDate"]');
    return parseDate(meta?.content);
  }

  // Reliable path: fetch the video page HTML and extract the date from it.
  async function fetchPublishDate(videoId) {
    const res = await fetch(`/watch?v=${encodeURIComponent(videoId)}`, {
      credentials: 'include'
    });
    const html = await res.text();
    const m =
      html.match(/"publishDate":"([^"]+)"/) ||
      html.match(/"uploadDate":"([^"]+)"/) ||
      html.match(/itemprop="datePublished" content="([^"]+)"/);
    return parseDate(m?.[1]);
  }

  function getPublishDate(videoId) {
    if (dateCache.has(videoId)) return dateCache.get(videoId);
    const local = dateFromCurrentPage(videoId);
    const p = local ? Promise.resolve(local) : fetchPublishDate(videoId);
    dateCache.set(videoId, p);
    p.catch(() => dateCache.delete(videoId));
    return p;
  }

  function isOlderThan(date, years) {
    const limit = new Date(date);
    limit.setMonth(limit.getMonth() + Math.round(years * 12));
    return limit <= new Date();
  }

  function ageText(date) {
    const now = new Date();
    let years = now.getFullYear() - date.getFullYear();
    const anniversary = new Date(date);
    anniversary.setFullYear(date.getFullYear() + years);
    if (anniversary > now) years--;
    if (years < 1) return t().ageUnderYear;
    if (years === 1) return t().ageOneYear;
    return t().ageYears(years);
  }

  function waitForPlayer(timeoutMs = 10000) {
    return new Promise((resolve) => {
      const start = Date.now();
      (function check() {
        const player = document.querySelector('#movie_player');
        if (player) return resolve(player);
        if (Date.now() - start > timeoutMs) return resolve(null);
        setTimeout(check, 250);
      })();
    });
  }

  // ---------- rendering ----------

  // "History" icon: a counter-clockwise arrow around clock hands.
  function createHistoryIcon() {
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2.2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    for (const d of [
      'M3.5 12a8.5 8.5 0 1 0 2.49-6.01', // arc, counter-clockwise
      'M6 2.5V6h3.5',                     // arrowhead
      'M12 7.5V12l3 2'                    // clock hands
    ]) {
      const path = document.createElementNS(NS, 'path');
      path.setAttribute('d', d);
      svg.appendChild(path);
    }
    return svg;
  }

  function removeBadge() {
    document.getElementById(BADGE_ID)?.remove();
  }

  function showBadge(player, date) {
    removeBadge();
    const badge = document.createElement('div');
    badge.id = BADGE_ID;
    badge.className = `yt-archiv-${settings.position}`;
    badge.style.opacity = settings.opacity;

    const icon = document.createElement('div');
    icon.className = 'yt-archiv-icon';
    icon.appendChild(createHistoryIcon());
    badge.appendChild(icon);

    if (settings.showDetail) {
      const detail = document.createElement('div');
      detail.className = 'yt-archiv-detail';
      detail.textContent = `${date.getFullYear()} · ${ageText(date)}`;
      badge.appendChild(detail);
    }

    badge.title = t().publishedOn(date.toLocaleDateString(t().dateLocale));
    player.appendChild(badge);
  }

  async function update() {
    const token = ++renderToken;
    const videoId = getVideoId();
    if (!videoId) return removeBadge();

    const player = await waitForPlayer();
    if (!player || token !== renderToken) return;

    try {
      const date = await getPublishDate(videoId);
      // the user may have navigated to another video in the meantime
      if (token !== renderToken || getVideoId() !== videoId) return;
      if (date && isOlderThan(date, settings.thresholdYears)) {
        showBadge(player, date);
      } else {
        removeBadge();
      }
    } catch (e) {
      console.warn(`[Video Age Badge] ${t().fetchFailed}`, e);
      if (token === renderToken) removeBadge();
    }
  }

  // ---------- settings and events ----------

  chrome.storage.sync.get(DEFAULTS, (stored) => {
    settings = { ...DEFAULTS, ...stored };
    update();
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'sync') return;
    for (const [key, { newValue }] of Object.entries(changes)) {
      settings[key] = newValue;
    }
    update();
  });

  // YouTube is a SPA – it fires these events when navigating to another video
  document.addEventListener('yt-navigate-start', removeBadge);
  document.addEventListener('yt-navigate-finish', update);
  window.addEventListener('popstate', update);
})();
