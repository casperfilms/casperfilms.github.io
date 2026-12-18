/* منطق الموقع — مش محتاج تعدّل هنا. المحتوى كله في content.js */
{
  const S = window.SITE || {};
  const L = window.CASPER_LOGO;
  const C = S.contact || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const store = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };
  const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const rtl = () => document.documentElement.dir === 'rtl';

  let lang = new URLSearchParams(location.search).get('lang') || store.get('lang') || S.defaultLang || 'ar';
  if (lang !== 'ar' && lang !== 'en') lang = 'ar';
  let cat = 'all';
  let view = store.get('view') === 'list' ? 'list' : 'grid';
  let paused = false;

  const t = v => (v && typeof v === 'object' && !Array.isArray(v)) ? (v[lang] ?? v.ar ?? v.en ?? '') : (v ?? '');
  const ts = v => String(t(v));
  const u = k => ts((S.ui || {})[k]) || k;
  const ratio = r => { const [w, h] = String(r || '16:9').split(/[:/x]/).map(Number); return w > 0 && h > 0 ? [w, h] : [16, 9]; };
  const isUrl = v => /^https?:\/\//i.test(v);
  const p2 = n => String(n).padStart(2, '0');
  const fmtTC = f => `${p2(Math.floor(f / 90000) % 24)}:${p2(Math.floor(f / 1500) % 60)}:${p2(Math.floor(f / 25) % 60)}:${p2(Math.floor(f) % 25)}`;

  /* ---------- logo ---------- */
  const ghostG = `<g class="gh" style="--i:3"><g class="bob"><path d="${L.ghost}"/><g class="eyes"><g class="blinker"><path d="${L.eyes[0]}"/><path d="${L.eyes[1]}"/></g></g></g></g>`;
  function logoSVG(kind) {
    if (kind === 'ghost') {
      const [x0, y0, x1, y1] = L.ghostBox;
      return `<svg viewBox="${x0 - 12} ${y0 - 12} ${x1 - x0 + 24} ${y1 - y0 + 24}" aria-hidden="true">${ghostG}</svg>`;
    }
    const lt = (k, i) => `<path class="lt" style="--i:${i}" d="${L.letters[k]}"/>`;
    return `<svg viewBox="0 0 ${L.w} ${L.h}" role="img" aria-label="CASPER">${lt('C', 0)}${lt('A', 1)}${lt('S', 2)}${ghostG}${lt('E', 4)}${lt('R', 5)}</svg>`;
  }
  const GHOST = logoSVG('ghost');
  $$('[data-logo]').forEach(el => { el.innerHTML = logoSVG(el.dataset.logo); });
  const heroLogo = $('.hero-logo');
  setTimeout(() => heroLogo.classList.add('ready'), motion ? 1600 : 0);

  /* ---------- icons ---------- */
  const sv = (d, fill) => `<svg viewBox="0 0 24 24" fill="${fill ? 'currentColor' : 'none'}" stroke="${fill ? 'none' : 'currentColor'}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const IC = {
    play: sv('<path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z"/>', true),
    arrow: sv('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    whatsapp: sv('<path d="M3.5 20.5l1.3-4.3a8.5 8.5 0 1 1 3.2 3.2z"/><path d="M9.2 8.4c.3-.6 1.3-.6 1.5 0l.6 1.5c.1.3 0 .6-.2.8l-.5.5a6 6 0 0 0 2.4 2.4l.5-.5c.2-.2.5-.3.8-.2l1.5.6c.6.2.6 1.2 0 1.5-.8.5-1.9.6-3.2 0a8.3 8.3 0 0 1-3.6-3.6c-.6-1.3-.5-2.4 0-3.2z"/>'),
    email: sv('<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 7l8 6 8-6"/>'),
    instagram: sv('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/>'),
    tiktok: sv('<path d="M14 3.5v11a3.75 3.75 0 1 1-3.75-3.75"/><path d="M14 3.5c.4 2.6 2.2 4.4 5 4.6"/>'),
    youtube: sv('<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10.5 9.5v5l4.3-2.5z" fill="currentColor"/>'),
    link: sv('<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>'),
    reel: sv('<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M10.5 9.5v5l4-2.5z"/>'),
    ad: sv('<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 9.5h18M3 14.5h18M7 6v3.5M12 6v3.5M17 6v3.5M7 14.5V18M12 14.5V18M17 14.5V18"/>'),
    brand: sv('<path d="M12 3l8.5 5v8L12 21l-8.5-5V8z"/><path d="M12 12l8.5-4M12 12v9M12 12L3.5 8"/>'),
    camera: sv('<rect x="2.5" y="7" width="13" height="10" rx="2"/><path d="M15.5 10.5l5-3v9l-5-3"/><circle cx="7" cy="12" r="2"/>'),
    mic: sv('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>'),
    motion: sv('<path d="M3 20C10 20 9 4 21 4"/><circle cx="3" cy="20" r="1.6" fill="currentColor"/><circle cx="21" cy="4" r="1.6" fill="currentColor"/><path d="M3 20h5M21 4h-5" stroke-dasharray="1.5 2"/>'),
    color: sv('<circle cx="12" cy="8.5" r="5"/><circle cx="8.5" cy="14.5" r="5"/><circle cx="15.5" cy="14.5" r="5"/>'),
    sound: sv('<path d="M3 12h2M7 8v8M11 4v16M15 7v10M19 10v4"/>')
  };
  const CORNERS = '<i class="cn c1"></i><i class="cn c2"></i><i class="cn c3"></i><i class="cn c4"></i>';

  /* brand icons from CASPER-Brand-Master (05-Icons). a = main, b = inner, c = accent; colours come from CSS */
  const BI_D = {
    cut: '<circle cx="13" cy="35" r="7" class="sa" stroke-width="5"/><circle cx="35" cy="35" r="7" class="sa" stroke-width="5"/><path d="M17,29 L36,4 M31,29 L12,4" class="sa" stroke-width="5"/>',
    clap: '<rect x="4" y="19" width="40" height="25" class="a"/><path d="M4,6 L42,1 L43.5,10 L5.5,15 Z" class="a"/><path d="M12,4.9 L18,13.6 M22,3.6 L28,12.3 M32,2.3 L38,11" class="sb" stroke-width="3.5"/><rect x="10" y="26" width="16" height="4" class="c"/><rect x="10" y="34" width="24" height="4" class="b"/>',
    frame: '<path d="M4,16 V4 H16 M32,4 H44 V16 M44,32 V44 H32 M16,44 H4 V32" class="sa" stroke-width="5"/><circle cx="24" cy="24" r="4" class="c"/>',
    camera: '<rect x="4" y="13" width="40" height="27" class="a"/><rect x="8" y="7" width="12" height="6" class="a"/><circle cx="25" cy="26.5" r="9" class="b"/><circle cx="25" cy="26.5" r="4.5" class="c"/>',
    rec: '<rect x="4" y="10" width="40" height="28" rx="14" class="a"/><circle cx="18" cy="24" r="6" class="c"/><rect x="27" y="21" width="10" height="6" class="b"/>',
    keyframe: '<path d="M24,6 L42,24 L24,42 L6,24 Z" class="a"/><path d="M24,16 L32,24 L24,32 L16,24 Z" class="b"/>',
    color: '<circle cx="24" cy="24" r="19" class="sa" stroke-width="5"/><path d="M24,9 A15,15 0 0 1 24,39 Z" class="c"/>',
    beat: '<rect x="4" y="18" width="5" height="12" class="a"/><rect x="12" y="10" width="5" height="28" class="a"/><rect x="20" y="4" width="5" height="40" class="c"/><rect x="28" y="13" width="5" height="22" class="a"/><rect x="36" y="19" width="5" height="10" class="a"/>',
    eye: '<path d="M3,24 Q24,4 45,24 Q24,44 3,24 Z" class="a"/><circle cx="24" cy="24" r="8" class="b"/><circle cx="24" cy="24" r="3.5" class="a"/>',
    timeline: '<rect x="4" y="9" width="22" height="7" class="a"/><rect x="18" y="20.5" width="26" height="7" class="a"/><rect x="4" y="32" width="16" height="7" class="a"/><rect x="28" y="4" width="4" height="40" class="c"/>',
    play: '<rect x="4" y="4" width="40" height="40" class="a"/><path d="M19,15 L33,24 L19,33 Z" class="b"/>',
    reel: '<circle cx="24" cy="24" r="20" class="a"/><circle cx="24" cy="12.5" r="4.5" class="b"/><circle cx="34.9" cy="20.4" r="4.5" class="b"/><circle cx="30.8" cy="33.3" r="4.5" class="b"/><circle cx="17.2" cy="33.3" r="4.5" class="b"/><circle cx="13.1" cy="20.4" r="4.5" class="b"/><circle cx="24" cy="24" r="2" class="b"/>',
    type: '<rect x="5" y="5" width="38" height="9" class="a"/><rect x="19.5" y="14" width="9" height="29" class="a"/><rect x="5" y="14" width="5" height="6" class="a"/><rect x="38" y="14" width="5" height="6" class="a"/>',
    metronome: '<path d="M16,4 H32 L42,44 H6 Z" class="a"/><path d="M24,36 L33,10" class="sc" stroke-width="4"/><rect x="12" y="34" width="24" height="5" class="b"/>'
  };
  const BI_ALIAS = { ad: 'clap', brand: 'frame', mic: 'rec', motion: 'keyframe', sound: 'beat', shoot: 'camera', edit: 'timeline' };
  const bi = name => { const d = BI_D[name] || BI_D[BI_ALIAS[name]]; return d ? `<svg class="bi" viewBox="0 0 48 48" aria-hidden="true">${d}</svg>` : ''; };

  /* ---------- site sounds (synthesised, off until switched on) ---------- */
  const SND = (() => {
    let ctx = null, on = store.get('snd') === '1', last = 0;
    const ac = () => ctx || (ctx = new (window.AudioContext || window.webkitAudioContext)());
    function tone(f0, f1, dur, vol, type) {
      if (!on) return;
      const c = ac(), t0 = c.currentTime, o = c.createOscillator(), g = c.createGain();
      o.type = type || 'sine';
      o.frequency.setValueAtTime(f0, t0);
      o.frequency.exponentialRampToValueAtTime(f1, t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol, t0 + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g).connect(c.destination);
      o.start(t0); o.stop(t0 + dur + 0.03);
    }
    function noise(dur, vol, f0, f1) {
      if (!on) return;
      const c = ac(), t0 = c.currentTime, b = c.createBuffer(1, Math.floor(c.sampleRate * dur), c.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
      s.buffer = b; f.type = 'bandpass'; f.Q.value = 1.4;
      f.frequency.setValueAtTime(f0, t0); f.frequency.exponentialRampToValueAtTime(f1, t0 + dur);
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + dur * 0.35); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      s.connect(f).connect(g).connect(c.destination); s.start(t0);
    }
    addEventListener('pointerdown', () => { if (on && ctx && ctx.state === 'suspended') ctx.resume(); }, { passive: true });
    return {
      get on() { return on; },
      set(v) { on = v; store.set('snd', v ? '1' : '0'); if (v) { ac().resume(); tone(660, 990, 0.14, 0.06); } },
      tick() { const n = performance.now(); if (n - last < 60) return; last = n; tone(2300, 1900, 0.035, 0.022, 'triangle'); },
      click() { tone(620, 380, 0.08, 0.05, 'triangle'); },
      note(i) { const f = [523.25, 587.33, 659.25, 698.46, 783.99, 880][i] || 660; tone(f, f * 0.995, 0.22, 0.05); },
      whoosh() { noise(0.45, 0.13, 280, 2600); },
      boo() {
        if (!on) return;
        const c = ac(), t0 = c.currentTime, o = c.createOscillator(), g = c.createGain(), l = c.createOscillator(), lg = c.createGain();
        o.frequency.setValueAtTime(560, t0); o.frequency.exponentialRampToValueAtTime(240, t0 + 0.9);
        l.frequency.value = 7; lg.gain.value = 20; l.connect(lg).connect(o.frequency);
        g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.09, t0 + 0.07); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.95);
        o.connect(g).connect(c.destination); o.start(t0); l.start(t0); o.stop(t0 + 1); l.stop(t0 + 1);
      }
    };
  })();

  /* ---------- video links ---------- */
  function vid(link) {
    const s = String(link || '').trim();
    if (!s) return null;
    let m;
    if ((m = s.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/)))
      return { embed: `https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&rel=0&playsinline=1`, thumb: `https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg` };
    if ((m = s.match(/vimeo\.com\/(?:video\/)?(\d+)/)))
      return { embed: `https://player.vimeo.com/video/${m[1]}?autoplay=1`, thumb: `https://vumbnail.com/${m[1]}.jpg` };
    if ((m = s.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]+)/)))
      return { embed: `https://drive.google.com/file/d/${m[1]}/preview`, thumb: `https://drive.google.com/thumbnail?id=${m[1]}&sz=w1000` };
    if ((m = s.match(/instagram\.com\/(?:[\w.]+\/)?(reels?|p|tv)\/([\w-]+)/)))
      return { embed: `https://www.instagram.com/${m[1] === 'reels' ? 'reel' : m[1]}/${m[2]}/embed`, thumb: '' };
    if ((m = s.match(/tiktok\.com\/.*\/video\/(\d+)/)))
      return { embed: `https://www.tiktok.com/embed/v2/${m[1]}`, thumb: '' };
    if ((m = s.match(/adobe\.io\/v1\/player\/ccv\/(\w+)/)))   // Behance's own video player
      return { embed: `https://www-ccv.adobe.io/v1/player/ccv/${m[1]}/embed?api_key=behance1&bgcolor=%23160D0B&autoplay=true`, thumb: '' };
    if (/\.(mp4|webm|mov|m4v)([?#].*)?$/i.test(s)) return { file: s, thumb: '' };
    return { link: s, thumb: '' };
  }

  /* ---------- work media ---------- */
  const PAL = {
    reels: ['#4A2229', '#160D0B'], ads: ['#5A3F2B', '#170F0B'], brand: ['#3E2B26', '#140C0A'],
    podcast: ['#4D2A24', '#150C0A'], medical: ['#3A302B', '#120C0A'], business: ['#44332A', '#140D0A'], film: ['#52262C', '#170D0C']
  };
  function ph(c, i) {
    const p = PAL[c] || PAL.reels;
    const r = n => Math.round(((Math.sin((i + 1) * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1 * 70 + 15) + '%';
    return `<span class="ph" style="--c1:${p[0]};--c2:${p[1]};--x1:${r(1)};--y1:${r(2)};--x2:${r(3)};--y2:${r(4)};--x3:${r(5)};--y3:${r(6)}"><span class="logo">${GHOST}</span></span>`;
  }
  function media(p, i, live) {
    const v = vid(p.video);
    const src = p.thumb || (v && v.thumb);
    const prev = p.preview || (v && v.file) || '';
    let h = src ? `<img src="${esc(src)}" alt="" loading="lazy" decoding="async">` : ph(p.cat, i);
    if (prev) h += `<video src="${esc(prev)}${src ? '' : '#t=0.5'}" muted playsinline loop preload="${live || !src ? 'metadata' : 'none'}"${src && !live ? ' style="opacity:0"' : ''}></video>`;
    return h;
  }
  const thumbOnly = (p, i) => { const v = vid(p.video); const src = p.thumb || (v && v.thumb); return src ? `<img src="${esc(src)}" alt="" loading="lazy">` : ph(p.cat, i); };
  const catName = id => ts(((S.categories || []).find(c => c.id === id) || {}).name);
  const subOf = p => [ts(p.client), catName(p.cat), p.year].filter(Boolean).join(' · ');
  const roleOf = p => ts(p.role) ? `<small class="role">${esc(ts(p.role))}</small>` : '';

  function card(p, i) {
    const [w, h] = ratio(p.ratio);
    return `<button class="card${w / h > 1.2 ? ' wide' : ''}" type="button" data-i="${i}" data-cat="${esc(p.cat)}">
      <span class="card-in"><span class="media" style="--ar:${w}/${h}">${media(p, i)}<span class="rt">${w}:${h}</span><span class="pl">${IC.play}</span></span>
      <span class="cap"><b>${esc(ts(p.title))}</b><small>${esc(subOf(p))}</small>${roleOf(p)}</span></span></button>`;
  }
  function row(p, i) {
    const [w, h] = ratio(p.ratio);
    return `<button class="row-i" type="button" data-i="${i}" data-cat="${esc(p.cat)}"><span class="ri-th">${thumbOnly(p, i)}</span>
      <span class="ri-t">${esc(ts(p.title))}</span><span class="ri-m">${esc(subOf(p))}${roleOf(p)}</span><span class="ri-r">${w}:${h}</span><span class="ri-a">${IC.arrow}</span></button>`;
  }

  const grid = $('#grid'), rows = $('#rows');
  let lastW = 0;
  function layout() {
    for (const c of grid.children) {
      if (c.hidden) continue;
      c.style.gridRowEnd = `span ${Math.max(1, Math.ceil(c.firstElementChild.getBoundingClientRect().height / 2))}`;
    }
  }
  new ResizeObserver(([e]) => { const w = Math.round(e.contentRect.width); if (w !== lastW) { lastW = w; layout(); } }).observe(grid);

  function filter() {
    $$('#chips .chip').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.c === cat)));
    $$('[data-i]', grid).concat($$('[data-i]', rows)).forEach(c => { c.hidden = cat !== 'all' && c.dataset.cat !== cat; });
    layout();
  }
  function setView(v) {
    view = v;
    store.set('view', v);
    $('#vGrid').setAttribute('aria-pressed', String(v === 'grid'));
    $('#vList').setAttribute('aria-pressed', String(v === 'list'));
    grid.hidden = v !== 'grid';
    rows.hidden = v !== 'list';
    if (v === 'grid') layout();
  }

  /* ---------- contact links ---------- */
  const MK = {
    whatsapp: v => `https://wa.me/${v.replace(/\D/g, '')}?text=${encodeURIComponent(ts(C.whatsappText))}`,
    email: v => `mailto:${v}`,
    instagram: v => isUrl(v) ? v : `https://www.instagram.com/${v.replace(/^@/, '')}/`,
    tiktok: v => isUrl(v) ? v : `https://www.tiktok.com/@${v.replace(/^@/, '')}`,
    youtube: v => isUrl(v) ? v : `https://www.youtube.com/@${v.replace(/^@/, '')}`,
    vimeo: v => isUrl(v) ? v : `https://vimeo.com/${v}`,
    behance: v => isUrl(v) ? v : `https://www.behance.net/${v}`,
    linkedin: v => isUrl(v) ? v : `https://www.linkedin.com/in/${v}`
  };
  function links() {
    const out = [];
    for (const k in MK) {
      const v = String(C[k] || '').trim();
      if (v) out.push({ k, href: MK[k](v), ext: k !== 'email' });
      else if (S.demo && (k === 'whatsapp' || k === 'email' || k === 'instagram')) out.push({ k, href: '#contact', ext: false });
    }
    return out;
  }
  const tgt = l => l.ext ? ' target="_blank" rel="noopener"' : '';

  /* ---------- drawn sample frame for the grade slider ---------- */
  function sky(seed, y0, hMin, hMax, wMin, wMax) {
    let x = 0, s = seed, d = `M0 ${y0}`;
    const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    while (x < 1600) {
      const w = wMin + rnd() * (wMax - wMin), h = hMin + rnd() * (hMax - hMin);
      d += `V${Math.round(y0 - h)}H${Math.round(Math.min(1600, x + w))}`;
      x += w;
    }
    return d + `V${y0}Z`;
  }
  function scene(id) {
    const refl = [[120, 612, .75], [92, 630, .55], [66, 652, .45], [46, 680, .35], [30, 714, .25], [20, 756, .18]]
      .map(([w, y, o]) => `<rect x="${1040 - w}" y="${y}" width="${w * 2}" height="5" rx="2.5" opacity="${o}"/>`).join('');
    return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><linearGradient id="sk${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d0c1d"/><stop offset=".62" stop-color="#d9583a"/><stop offset="1" stop-color="#ffb36f"/></linearGradient>
      <linearGradient id="se${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a1822"/><stop offset="1" stop-color="#1c0508"/></linearGradient></defs>
      <rect width="1600" height="600" fill="url(#sk${id})"/>
      <circle cx="1040" cy="520" r="250" fill="#ffc68c" opacity=".16"/><circle cx="1040" cy="520" r="140" fill="#ffc68c" opacity=".3"/><circle cx="1040" cy="520" r="74" fill="#ffe6c0"/>
      <g fill="none" stroke="#3a0c12" stroke-width="3" stroke-linecap="round"><path d="M640 250q10-10 20 0q10-10 20 0"/><path d="M700 214q7-7 14 0q7-7 14 0"/><path d="M590 290q6-6 12 0q6-6 12 0"/></g>
      <path d="${sky(7, 600, 30, 90, 26, 60)}" fill="#c9664a"/>
      <path d="${sky(19, 600, 60, 190, 40, 90)}" fill="#8a2628"/>
      <path d="M375 600V470H385V400H395V330H403V260H411L416 180L420 110L424 180L429 260H437V330H445V400H455V470H465V600Z" fill="#8a2628"/>
      <path d="M420 110L424 180L429 260H437V330H445V400H455V470H465V600H459V476H449V406H439V336H431V266H425Z" fill="#ff9d6e" opacity=".45"/>
      <path d="${sky(31, 600, 14, 46, 30, 80)}" fill="#3a0c12"/>
      <rect x="1244" y="380" width="8" height="220" fill="#3a0c12"/><path d="M1252 600V392C1300 410 1340 480 1350 600Z" fill="#3a0c12"/>
      <path d="M1253 600V394" stroke="#ffb27a" stroke-opacity=".6" stroke-width="3"/>
      <rect y="600" width="1600" height="300" fill="url(#se${id})"/>
      <g fill="#ffc68c">${refl}</g>
      <rect x="410" y="602" width="20" height="150" fill="#8a2628" opacity=".35"/>
    </svg>`;
  }

  /* ---------- waveform ---------- */
  function wave(n, s) {
    const top = [], bot = [];
    for (let i = 0; i <= n; i++) {
      const x = (i / n * 100).toFixed(2);
      const a = 1 + 8.5 * Math.abs(Math.sin(i * 0.61 + s) * Math.sin(i * 0.13 + s * 2.3));
      top.push(`${x} ${(10 - a).toFixed(2)}`);
      bot.unshift(`${x} ${(10 + a).toFixed(2)}`);
    }
    return `<svg viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M${top.join(' L')} L${bot.join(' L')} Z"/></svg>`;
  }
  $$('.wv').forEach((el, k) => { el.innerHTML = wave(160, k * 1.9 + 0.7); });

  /* ---------- render (runs again on language switch) ---------- */
  // Outside demo mode, never show the drawn sample as if it were real work:
  // no grade frame = no grade section, no showreel = no "Showreel" clip in the dock.
  const liveSite = !S.demo;
  if (liveSite && !(S.grade || {}).after) $('#grade').hidden = true;
  const SEC_ALL = [['hero', 'navHome'], ['reel', 'showreel'], ['work', 'navWork'], ['services', 'navServices'], ['grade', 'navGrade'], ['about', 'navAbout'], ['contact', 'navContact']]
    .filter(([id]) => !$('#' + id).hidden && !(id === 'reel' && liveSite && !S.showreel));
  const SECS = SEC_ALL.map(s => s[0]);
  const SEC_LABEL = SEC_ALL.map(s => s[1]);
  const mq = $('#mq'), mq2 = $('#mq2');
  let words = [], mqHalf = 0, mq2Half = 0;

  function render() {
    const ar = lang === 'ar';
    const root = document.documentElement;
    root.lang = lang;
    root.dir = ar ? 'rtl' : 'ltr';
    document.title = `${S.brand || 'CASPER'} | ${ts(S.role)}`;
    const md = $('meta[name="description"]');
    if (md) md.content = `${ts(S.statement)} ${ts(S.intro)}`;
    $$('[data-s]').forEach(el => { el.textContent = ts(S[el.dataset.s]); });
    $$('[data-u]').forEach(el => { el.textContent = u(el.dataset.u); });
    const realWork = (S.projects || []).some(p => p.video);
    $$('[data-demo]').forEach(el => { el.hidden = !S.demo || (el.dataset.demo === 'work' && realWork); });
    $('#bio').innerHTML = ts(S.bio).split(/\n\s*\n/).map(x => x.trim()).filter(Boolean).map(x => `<p>${esc(x)}</p>`).join('');

    const lb = $('#langBtn');
    lb.textContent = ar ? 'EN' : 'ع';
    lb.lang = ar ? 'en' : 'ar';
    lb.setAttribute('aria-label', ar ? 'English' : 'العربية');
    $('#sndBtn').setAttribute('aria-pressed', String(SND.on));
    $('#sndBtn').title = u('sound');
    $('#keysBtn').title = u('keysBtn');

    $$('[data-reel]').forEach(b => { b.hidden = !S.showreel && !S.demo; });

    const ls = links();
    const wa = ls.find(l => l.k === 'whatsapp') || ls[0];
    $$('.js-wa').forEach(a => {
      a.href = wa ? wa.href : '#contact';
      if (wa && wa.ext) { a.target = '_blank'; a.rel = 'noopener'; } else a.removeAttribute('target');
    });

    // statement split into words that light up on scroll
    const st = $('.statement');
    st.innerHTML = ts(S.statement).split(/\s+/).filter(Boolean).map(w => `<span class="w">${esc(w)}</span>`).join(' ');
    words = $$('.w', st);
    lastWords = -1;

    // marquee: big words on the oxblood tape, a camera-data ticker on the bone tape
    const list = (S.marquee && S.marquee[lang]) || [];
    const seq = list.map((w, i) => `<span class="mw${i % 2 ? ' dim' : ''}">${esc(w)}</span><span class="ms">${bi('keyframe')}</span>`).join('');
    mq.innerHTML = seq.repeat(6);
    mqHalf = mq.scrollWidth / 2;
    const tick = (S.ticker || []).map(x => `<span class="tk">${esc(x)}</span><i class="sl">/</i>`).join('');
    mq2.innerHTML = tick ? `<span class="tk"><span class="rec"></span>REC</span><i class="sl">/</i>${tick}`.repeat(6) : '';
    mq2Half = mq2.scrollWidth / 2;

    // work
    const projects = S.projects || [];
    const used = new Set(projects.map(p => p.cat));
    const cats = [{ id: 'all', name: (S.ui || {}).all }, ...(S.categories || []).filter(c => used.has(c.id))];
    if (!cats.some(c => c.id === cat)) cat = 'all';
    $('#chips').innerHTML = cats.length > 2 ? cats.map(c => `<button class="chip" type="button" data-c="${esc(c.id)}">${esc(ts(c.name))}</button>`).join('') : '';
    grid.innerHTML = projects.map(card).join('');
    rows.innerHTML = projects.map(row).join('');
    setView(view);
    filter();

    $('#svc').innerHTML = (S.services || []).map(s => `<div class="svc-r">${bi(s.icon) || IC[s.icon] || bi('cut')}<h3>${esc(ts(s.title))}</h3><p>${esc(ts(s.text))}</p></div>`).join('');

    $('#me').innerHTML = S.photo
      ? `<img src="${esc(S.photo)}" alt="${esc(ts(S.name))}">`
      : `<span class="logo">${logoSVG('ghost')}</span>${CORNERS}`;
    $('#tools').innerHTML = (S.tools || []).map(x => `<span dir="auto">${esc(ts(x))}</span>`).join('');
    $('#langs').innerHTML = (S.languages || []).map(x => `<span>${esc(ts(x))}</span>`).join('');
    $('#steps').innerHTML = (S.steps || []).map(s => `<li>${bi(s.icon)}<b>${esc(ts(s.title))}</b><p>${esc(ts(s.text))}</p></li>`).join('');
    setPP();

    const cl = S.clients || [];
    $('#clients').hidden = !cl.length;
    $('#clientList').innerHTML = cl.map(c => (c && c.logo)
      ? `<img src="${esc(c.logo)}" alt="${esc(ts(c.name))}" loading="lazy">`
      : `<span>${esc(ts(c && c.name ? c.name : c))}</span>`).join('');

    $('#links').innerHTML = ls.map((l, i) => `<a class="btn ${i ? 'btn-lk' : 'btn-k'}" href="${esc(l.href)}"${tgt(l)}>${IC[l.k] || IC.link}<span>${esc(u(l.k))}</span></a>`).join('');
    $('#year').textContent = new Date().getFullYear();

    $('#dockClips').innerHTML = SECS.map((id, i) => `<span>${esc(u(SEC_LABEL[i]))}</span>`).join('');
    layoutDock();
    trackEyes();
    needScroll = true;
  }

  /* ---------- lightbox ---------- */
  const box = $('#lb');
  let list = [], idx = -1;
  function play(link, r, cap) {
    const v = vid(link);
    const [w, h] = ratio(r);
    const m = $('#lbM');
    m.style.setProperty('--ar', `${w}/${h}`);
    m.style.setProperty('--arn', (w / h).toFixed(4));
    m.innerHTML = !v ? `<div class="lb-empty">${bi('clap')}<span>${esc(u(S.demo ? 'noVideoDemo' : 'noVideo'))}</span></div>`
      : v.link ? `<div class="lb-empty"><a class="btn btn-w" href="${esc(v.link)}" target="_blank" rel="noopener">${IC.play}<span>${esc(u('play'))}</span></a></div>`
      : v.file ? `<video src="${esc(v.file)}" controls autoplay playsinline></video>`
      : `<iframe src="${esc(v.embed)}" title="${esc(cap)}" allow="autoplay; fullscreen; picture-in-picture; encrypted-media; clipboard-write" allowfullscreen></iframe>`;
    $('#lbC').textContent = cap || '';
    if (!box.open) {
      if (typeof box.showModal === 'function') box.showModal(); else box.setAttribute('open', '');
      document.documentElement.classList.remove('cur-on');
      SND.whoosh();
    }
  }
  function showItem() {
    const p = (S.projects || [])[list[idx]] || {};
    $$('.lb-nav').forEach(b => { b.hidden = list.length < 2; });
    play(p.video, p.ratio, [ts(p.title), ts(p.client), ts(p.role)].filter(Boolean).join(' · '));
  }
  function step(d) { if (list.length < 2) return; idx = (idx + d + list.length) % list.length; showItem(); }
  function openReel() { list = []; $$('.lb-nav').forEach(b => { b.hidden = true; }); play(S.showreel, S.showreelRatio, u('showreel')); }
  function openProject(el) {
    const host = el.closest('#grid, #rows');
    list = $$('[data-i]', host).filter(x => !x.hidden).map(x => +x.dataset.i);
    idx = list.indexOf(+el.dataset.i);
    showItem();
  }
  // 'close' fires a moment after close(): if something was opened again in between, keep it
  box.addEventListener('close', () => { if (box.open) return; $('#lbM').innerHTML = ''; if (fine) document.documentElement.classList.add('cur-on'); });
  box.addEventListener('click', e => { if (e.target === box || e.target.classList.contains('lb-in')) box.close(); });
  box.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    step((e.key === 'ArrowRight') === !rtl() ? 1 : -1);
  });
  $('#lbX').addEventListener('click', () => box.close());
  $('#lbP').addEventListener('click', () => step(-1));
  $('#lbN').addEventListener('click', () => step(1));

  /* ---------- work events: filter, views, previews, tilt, floating preview ---------- */
  $('#chips').addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) { cat = b.dataset.c; filter(); needLayoutDock = true; } });
  $('#vGrid').addEventListener('click', () => { setView('grid'); needLayoutDock = true; });
  $('#vList').addEventListener('click', () => { setView('list'); needLayoutDock = true; });
  grid.addEventListener('click', e => { const c = e.target.closest('.card'); if (c) openProject(c); });
  rows.addEventListener('click', e => { const r = e.target.closest('.row-i'); if (r) openProject(r); });
  grid.addEventListener('pointerover', e => {
    const v = e.target.closest('.card')?.querySelector('video');
    if (v) { v.style.opacity = ''; v.play().catch(() => {}); }
  });
  grid.addEventListener('pointerout', e => {
    const c = e.target.closest('.card');
    if (!c || c.contains(e.relatedTarget)) return;
    const v = c.querySelector('video');
    if (v) { v.pause(); if (c.querySelector('img')) v.style.opacity = '0'; }
    c.querySelector('.media').style.transform = '';
  });
  grid.addEventListener('pointermove', e => {
    if (!fine || !motion) return;
    const c = e.target.closest('.card');
    if (!c) return;
    const m = c.querySelector('.media'), r = m.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
    m.style.transform = `perspective(900px) rotateY(${(px * 9).toFixed(2)}deg) rotateX(${(-py * 9).toFixed(2)}deg)`;
  });
  grid.addEventListener('error', e => {
    if (e.target.tagName !== 'IMG') return;
    const c = e.target.closest('[data-i]');
    if (c) e.target.outerHTML = ph(c.dataset.cat, +c.dataset.i);
  }, true);

  const float = $('#float');
  let floatRow = null, floatOn = false, fx = 0, fy = 0, fW = 0, fH = 0;
  rows.addEventListener('pointerover', e => {
    if (!fine) return;
    const r = e.target.closest('.row-i');
    if (!r || r === floatRow) return;
    floatRow = r;
    const i = +r.dataset.i, p = (S.projects || [])[i] || {};
    const [w, h] = ratio(p.ratio);
    fW = w / h > 1.2 ? 420 : w / h > 0.9 ? 300 : 240;
    fH = fW * h / w;
    float.style.setProperty('--fw', fW + 'px');
    float.style.setProperty('--far', `${w}/${h}`);
    float.innerHTML = media(p, i, true);
    const v = float.querySelector('video');
    if (v) { v.style.opacity = ''; v.play().catch(() => {}); }
    if (!floatOn) { fx = mx; fy = my; }
    floatOn = true;
    float.classList.add('on');
  });
  rows.addEventListener('pointerleave', () => { floatRow = null; floatOn = false; float.classList.remove('on'); float.querySelector('video')?.pause(); });

  $$('[data-reel]').forEach(b => b.addEventListener('click', openReel));
  $('#langBtn').addEventListener('click', () => { lang = lang === 'ar' ? 'en' : 'ar'; store.set('lang', lang); render(); });
  $('#sndBtn').addEventListener('click', () => {
    SND.set(!SND.on);
    $('#sndBtn').setAttribute('aria-pressed', String(SND.on));
    toast(u(SND.on ? 'soundOn' : 'soundOff'));
  });

  const hdr = $('#hdr');
  const menuBtn = $('#menuBtn');
  menuBtn.addEventListener('click', () => { const o = hdr.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', String(o)); });
  $('#nav').addEventListener('click', e => { if (e.target.closest('a')) { hdr.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); } });

  /* ---------- background loop video ---------- */
  const loop = S.loopVideo || (vid(S.showreel) || {}).file || '';
  const vids = [];
  if (loop) {
    for (const id of ['heroBg', 'reelVid']) {
      const v = $('#' + id);
      v.src = loop;
      v.hidden = false;
      vids.push(v);
    }
    $('.reel-ph').hidden = true;
  }
  const vio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !paused) e.target.play().catch(() => {}); else e.target.pause(); }));
  vids.forEach(v => vio.observe(v));

  /* ---------- grade slider ---------- */
  const ba = $('#ba'), baR = $('#baR'), G = S.grade || {};
  if (G.after) {
    $('#baA').innerHTML = `<img src="${esc(G.after)}" alt="">`;
    $('#baB').innerHTML = `<img src="${esc(G.before || G.after)}" alt="">`;
    if (!G.before) $('#baB').classList.add('sim');
  } else {
    $('#baA').innerHTML = scene('a');
    $('#baB').innerHTML = scene('b');
    $('#baB').classList.add('sim');
  }
  const setBA = v => { baR.value = v; ba.style.setProperty('--pos', v + '%'); };
  let baTouched = false;
  baR.addEventListener('input', () => { baTouched = true; ba.style.setProperty('--pos', baR.value + '%'); SND.tick(); });
  if (motion) {
    new IntersectionObserver(([e], o) => {
      if (!e.isIntersecting) return;
      o.disconnect();
      const t0 = performance.now();
      const hint = now => {
        const k = (now - t0) / 1600;
        if (baTouched || k >= 1) { if (!baTouched) setBA(50); return; }
        setBA((50 + Math.sin(k * Math.PI * 2) * 22 * (1 - k)).toFixed(1));
        requestAnimationFrame(hint);
      };
      requestAnimationFrame(hint);
    }, { threshold: 0.6 }).observe(ba);
  }

  /* ---------- process timeline: auto playhead, drag to scrub ---------- */
  const tline = $('.tline'), head = $('.head-ph');
  let pp = 0.1, procDrag = false, procHold = 0, procVis = false, lastClip = -1;
  function setPP() {
    head.style.insetInlineStart = `calc(16px + ${pp.toFixed(4)} * (100% - 32px))`;
    const lis = $$('#steps li');
    const k = Math.min(lis.length - 1, Math.floor(pp * lis.length));
    if (k !== lastClip || !lis[k]?.classList.contains('on')) { lis.forEach((li, i) => li.classList.toggle('on', i === k)); if (lastClip !== -1 && k !== lastClip) SND.tick(); lastClip = k; }
  }
  function procScrub(e) {
    const r = $('#steps').getBoundingClientRect();
    let p = (e.clientX - r.left) / r.width;
    if (rtl()) p = 1 - p;
    pp = clamp(p, 0, 0.9999);
    setPP();
  }
  tline.addEventListener('pointerdown', e => { if (innerWidth <= 760) return; procDrag = true; tline.setPointerCapture(e.pointerId); procScrub(e); });
  tline.addEventListener('pointermove', e => { if (procDrag) procScrub(e); });
  const procUp = () => { procDrag = false; procHold = performance.now() + 2500; };
  tline.addEventListener('pointerup', procUp);
  tline.addEventListener('pointercancel', procUp);
  $('#steps').addEventListener('click', e => {
    const li = e.target.closest('li');
    if (!li || innerWidth > 760) return;
    const lis = $$('#steps li');
    pp = (lis.indexOf(li) + 0.5) / lis.length;
    procHold = performance.now() + 4000;
    setPP();
  });
  new IntersectionObserver(([e]) => { procVis = e.isIntersecting; }).observe(tline);

  /* ---------- the page as an edit timeline (dock) ---------- */
  const dock = $('#dock'), dockTrk = $('#dockTrk'), dockPh = $('#dockPh'), dockTc = $('#dockTc');
  let secFrac = [], dockDrag = false, needLayoutDock = false, lastSec = -1;
  function layoutDock() {
    const H = innerHeight, max = Math.max(1, document.documentElement.scrollHeight - H);
    secFrac = SECS.map(id => { const el = $('#' + id); return clamp((el.getBoundingClientRect().top + scrollY) / max, 0, 1); });
    $$('#dockClips span').forEach((s, i) => { const end = i < secFrac.length - 1 ? secFrac[i + 1] : 1; s.style.flex = `${Math.max(0.0001, end - secFrac[i]).toFixed(5)} 1 0`; });
    lastSec = -1;
  }
  function scrub(e) {
    const r = dockTrk.getBoundingClientRect();
    let p = (e.clientX - r.left) / r.width;
    if (rtl()) p = 1 - p;
    p = clamp(p, 0, 1);
    window.scrollTo({ top: p * (document.documentElement.scrollHeight - innerHeight), behavior: 'instant' });
  }
  dockTrk.addEventListener('pointerdown', e => { dockDrag = true; dockTrk.setPointerCapture(e.pointerId); scrub(e); SND.click(); });
  dockTrk.addEventListener('pointermove', e => { if (dockDrag) scrub(e); });
  dockTrk.addEventListener('pointerup', () => { dockDrag = false; });
  dockTrk.addEventListener('pointercancel', () => { dockDrag = false; });
  new ResizeObserver(() => { needLayoutDock = true; }).observe(document.body);

  /* ---------- shortcuts, pause, toast ---------- */
  const keys = $('#keys'), keysBtn = $('#keysBtn'), toastEl = $('#toast');
  let toastT = 0;
  function toast(msg) { toastEl.textContent = msg; toastEl.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('on'), 1600); }
  function toggleKeys(force) {
    const show = force === undefined ? keys.hidden : force;
    keys.hidden = !show;
    keysBtn.setAttribute('aria-expanded', String(show));
  }
  keysBtn.addEventListener('click', e => { e.stopPropagation(); toggleKeys(); });
  document.addEventListener('click', e => { if (!keys.hidden && !keys.contains(e.target)) toggleKeys(false); });
  function togglePause() {
    paused = !paused;
    document.documentElement.classList.toggle('paused', paused);
    vids.forEach(v => { if (paused) v.pause(); else v.play().catch(() => {}); });
    toast(u(paused ? 'paused' : 'playing'));
  }
  function jump(d) {
    const els = SECS.map(id => $('#' + id));
    let k = 0;
    els.forEach((el, i) => { if (el.getBoundingClientRect().top <= 90) k = i; });
    els[clamp(k + d, 0, els.length - 1)].scrollIntoView({ behavior: motion ? 'smooth' : 'auto' });
  }
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || box.open) return;
    const ae = document.activeElement;
    if (ae && (ae.isContentEditable || /^(TEXTAREA|SELECT)$/.test(ae.tagName) || (ae.tagName === 'INPUT' && ae.type !== 'range'))) return;
    if (e.code === 'Space') {
      if (ae && ae !== document.body && /^(BUTTON|A|INPUT)$/.test(ae.tagName)) return;
      e.preventDefault(); openReel();
    } else if (e.code === 'KeyJ' || e.code === 'KeyL') jump(e.code === 'KeyL' ? 1 : -1);
    else if (e.code === 'KeyK') togglePause();
    else if (e.code === 'Slash' || e.key === '?') toggleKeys();
    else if (e.code === 'Escape') toggleKeys(false);
  });

  /* ---------- pointer: cursor, eyes, magnet, letters, ghost ---------- */
  const cur = $('#cur'), curB = $('#curB');
  let mx = innerWidth / 2, my = innerHeight * 0.4, cx = -200, cy = -200, curMode = '', inHero = false, seen = false;
  if (fine) document.documentElement.classList.add('cur-on');
  function modeFor(tg) {
    if (!tg || !tg.closest) return '';
    if (tg.closest('.hero-logo .gh, .big-logo .gh, .me .gh')) return 'boo';
    if (tg.closest('.card, .row-i, .reel')) return 'play';
    if (tg.closest('.ba, .dock-trk') || (innerWidth > 760 && tg.closest('.tline'))) return 'drag';
    if (tg.closest('a, button, input, label')) return 'link';
    return '';
  }
  const MAG = '.btn, .reel-play, .lang, .snd, .up, .views button, .dock-k';
  let magEl = null;
  function magnet(e) {
    const el = e.target.closest ? e.target.closest(MAG) : null;
    if (magEl && magEl !== el) { magEl.style.translate = ''; magEl = null; }
    if (!el || !motion) return;
    const r = el.getBoundingClientRect();
    el.style.translate = `${((e.clientX - (r.left + r.width / 2)) * 0.25).toFixed(1)}px ${((e.clientY - (r.top + r.height / 2)) * 0.35).toFixed(1)}px`;
    magEl = el;
  }
  addEventListener('pointermove', e => {
    mx = e.clientX; my = e.clientY;
    if (!seen) { seen = true; cx = mx; cy = my; cur.style.opacity = '1'; }
    inHero = !!(e.target.closest && e.target.closest('#hero'));
    queueEyes();
    if (!fine) return;
    const m = modeFor(e.target);
    if (m !== curMode) {
      curMode = m;
      cur.className = 'cursor' + (m ? ' c-' + m : '');
      curB.textContent = m === 'play' ? u('play') : m === 'drag' ? u('drag') : m === 'boo' ? u('boo') : '';
    }
    magnet(e);
  }, { passive: true });
  document.addEventListener('pointerleave', () => { cur.style.opacity = '0'; seen = false; inHero = false; });
  addEventListener('pointerdown', () => cur.classList.add('c-down'), { passive: true });
  addEventListener('pointerup', () => cur.classList.remove('c-down'), { passive: true });

  document.addEventListener('pointerover', e => {
    const tg = e.target;
    if (!tg.closest) return;
    const lt = tg.closest('.hero-logo.ready .lt, .big-logo .lt');
    if (lt && !lt.classList.contains('hop') && motion) { lt.classList.add('hop'); SND.note(+lt.style.getPropertyValue('--i')); }
    const el = tg.closest('.btn, .chip, .card, .row-i, .nav a, .lang, .snd, .views button, .dock-k, .reel, .up');
    if (el && !(e.relatedTarget && el.contains(e.relatedTarget))) SND.tick();
  });
  document.addEventListener('animationend', e => {
    if (e.animationName === 'hop') e.target.classList.remove('hop');
    if (e.animationName === 'boo') e.target.classList.remove('boo');
  });
  document.addEventListener('click', e => {
    const tg = e.target;
    if (!tg.closest) return;
    const gh = tg.closest('.hero-logo.ready .gh, .big-logo .gh, .me .gh');
    if (gh && !gh.classList.contains('boo') && motion) { gh.classList.add('boo'); SND.boo(); return; }
    if (tg.closest('a, button') && !tg.closest('#sndBtn')) SND.click();
  });

  // ghost eyes follow the pointer
  let eyes = [], pendEyes = false;
  function trackEyes() { eyes = $$('.brand .eyes, .hero-logo .eyes, .me .eyes, .big-logo .eyes, .reel-ph .eyes'); look(); }
  function look() {
    pendEyes = false;
    for (const g of eyes) {
      const r = g.getBoundingClientRect();
      if (r.bottom < -50 || r.top > innerHeight + 50 || !r.width) continue;
      const svg = g.ownerSVGElement;
      const k = svg.viewBox.baseVal.width / svg.getBoundingClientRect().width;
      const dx = mx - (r.left + r.width / 2), dy = my - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy) || 1, f = Math.min(1, d / 320);
      const ex = Math.min(12, 8 * k), ey = Math.min(8, 5 * k);
      g.setAttribute('transform', `translate(${(dx / d * ex * f).toFixed(2)} ${(dy / d * ey * f).toFixed(2)})`);
    }
  }
  function queueEyes() { if (!pendEyes) { pendEyes = true; requestAnimationFrame(look); } }
  addEventListener('scroll', queueEyes, { passive: true });

  /* ---------- camera autofocus box locks onto the ghost's face ---------- */
  const heroEl = $('#hero'), af = $('#af'), afL = $('#afL');
  let ax = 0, ay = 0, aw = 80, ah = 80, afInit = false, afLock = null;
  function afStep() {
    const eye = $('.hero-logo .eyes');
    if (!eye) return;
    const hr = heroEl.getBoundingClientRect(), e = eye.getBoundingClientRect();
    const fw = e.width * 1.9, fh = e.width * 1.25;
    const face = [e.left - hr.left + e.width / 2 - fw / 2, e.top - hr.top + e.height / 2 - fh * 0.42, fw, fh];
    let tx = face[0], ty = face[1], tw = face[2], th = face[3], lock = true;
    if (inHero) {
      const lx = mx - hr.left, ly = my - hr.top;
      if (!(lx > face[0] && lx < face[0] + fw && ly > face[1] && ly < face[1] + fh)) { tw = th = 86; tx = lx - 43; ty = ly - 43; lock = false; }
    }
    if (!afInit) { ax = tx; ay = ty; aw = tw; ah = th; afInit = true; }
    const k = motion ? 0.18 : 1;
    ax += (tx - ax) * k; ay += (ty - ay) * k; aw += (tw - aw) * k; ah += (th - ah) * k;
    af.style.transform = `translate3d(${ax.toFixed(1)}px,${ay.toFixed(1)}px,0)`;
    af.style.width = aw.toFixed(1) + 'px';
    af.style.height = ah.toFixed(1) + 'px';
    if (lock !== afLock) { afLock = lock; af.classList.toggle('lock', lock); afL.textContent = lock ? 'FACE' : 'AF'; }
  }

  /* ---------- scroll-linked effects ---------- */
  const reel = $('.reel');
  let needScroll = true, lastWords = -1;
  function scrollFx() {
    const H = innerHeight;
    if (words.length) {
      const r = $('.statement').getBoundingClientRect();
      const p = clamp((H * 0.85 - r.top) / (r.height + H * 0.35), 0, 1);
      const n = motion ? Math.round(p * words.length) : words.length;
      if (n !== lastWords) { words.forEach((w, i) => w.classList.toggle('on', i < n)); lastWords = n; }
    }
    if (motion) {
      const r = reel.getBoundingClientRect();
      reel.style.transform = `scale(${(0.88 + 0.12 * clamp((H - r.top) / (H * 0.9), 0, 1)).toFixed(4)})`;
    }
    const max = document.documentElement.scrollHeight - H;
    const p = max > 0 ? clamp(scrollY / max, 0, 1) : 0;
    dockPh.style.insetInlineStart = (p * 100).toFixed(3) + '%';
    dockTc.textContent = fmtTC(p * 120 * 25);
    let k = 0;
    secFrac.forEach((f, i) => { if (f <= p + 0.002) k = i; });
    if (k !== lastSec) { $$('#dockClips span').forEach((s, i) => s.classList.toggle('on', i === k)); lastSec = k; }
  }

  /* ---------- one animation loop for everything that moves ---------- */
  const tc = $('#tc');
  let heroVis = true, mqVis = false, lastT = performance.now(), lastY = scrollY, vel = 0, dirM = 1, mqPos = 0, mq2Pos = 0, tcF = 0;
  function frame(now) {
    const dt = Math.min(50, now - lastT);
    lastT = now;
    const y = scrollY, dy = y - lastY;
    lastY = y;
    vel = vel * 0.85 + dy * 0.15;
    if (dy) { dirM = dy > 0 ? 1 : -1; needScroll = true; }
    if (needLayoutDock) { needLayoutDock = false; layoutDock(); mqHalf = mq.scrollWidth / 2; mq2Half = mq2.scrollWidth / 2; needScroll = true; }
    if (needScroll) { needScroll = false; scrollFx(); }
    if (!paused && motion) {
      if (mqVis && mqHalf) {
        const sp = (1.1 + Math.min(16, Math.abs(vel) * 0.5)) * dirM * dt / 16.7;
        mqPos = (((mqPos + sp) % mqHalf) + mqHalf) % mqHalf;
        mq.style.transform = `translate3d(${(-mqPos).toFixed(2)}px,0,0)`;
        if (mq2Half) {
          mq2Pos = (((mq2Pos + sp * 0.7) % mq2Half) + mq2Half) % mq2Half;
          mq2.style.transform = `translate3d(${(mq2Pos - mq2Half).toFixed(2)}px,0,0)`;
        }
      }
      if (heroVis) { tcF += dt / 40; tc.textContent = fmtTC(tcF); }
      if (procVis && !procDrag && now > procHold) { pp = (pp + dt / 16000) % 1; setPP(); }
    }
    if (fine) {
      if (heroVis) afStep();
      cx += (mx - cx) * 0.5; cy += (my - cy) * 0.5;
      cur.style.transform = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0)`;
      if (floatOn) {
        const ox = fx;
        fx += (mx - fx) * 0.14; fy += (my - fy) * 0.14;
        const rot = clamp((fx - ox) * 0.6, -10, 10);
        float.style.transform = `translate3d(${(fx - fW / 2).toFixed(1)}px,${(fy - fH / 2).toFixed(1)}px,0) rotate(${rot.toFixed(2)}deg)`;
      }
    }
    requestAnimationFrame(frame);
  }
  addEventListener('resize', () => { needLayoutDock = true; queueEyes(); });

  new IntersectionObserver(([e]) => {
    heroVis = e.isIntersecting;
    hdr.classList.toggle('solid', !heroVis);
    dock.classList.toggle('show', !heroVis);
  }, { rootMargin: '-68px 0px 0px 0px' }).observe(heroEl);
  new IntersectionObserver(([e]) => { mqVis = e.isIntersecting; }).observe($('.mq'));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { layout(); needLayoutDock = true; });

  render();
  requestAnimationFrame(frame);
}
