/* stashlab – Startseite. Keine Abhängigkeiten, kein Speicher im Browser, keine fremden Adressen.
   Alle Bewegung ist von Hand gebaut und ruht, wenn das System „Bewegung reduzieren“ meldet. */
(() => {
'use strict';

/* Stand je Werk. 'ok' zeigt den Knopf zum Laden und braucht eine Adresse in "laden". */
const WERKE = {
  cursor: { stand: 'soon', laden: '' },
  saver: { stand: 'soon', laden: '' },
  dice: { stand: 'soon', laden: '' },
  morse: { stand: 'wip', laden: '' },
  dash: { stand: 'soon', laden: '' }
};
const ORDER = ['cursor', 'saver', 'dice', 'morse', 'dash'];
const C = { cursor: '#a8e6b4', saver: '#f2d39b', dice: '#f2b8c6', morse: '#b9cdf5', dash: '#cdbff5' };
const SC = { ok: '#a8e6b4', soon: '#f2d39b', wip: '#cdbff5' };

const COPY = {
de: {
  langLabel: 'Sprache', navLabel: 'Werke', footLabel: 'Fußzeile', noteLabel: 'Hinweise', logoAlt: 'stashlab Logo', cue: 'Zu den Werken',
  status: { ok: 'Verfügbar', soon: 'Bald', wip: 'In Arbeit' }, cta: 'Laden', more: 'Details', less: 'Weniger', install: 'Installation',
  notes: ['Mit KI gebaut.', 'Kostenlos.', 'Ohne Support.', 'Auf eigene Gefahr.'],
  noTrack: 'Kein Tracking. Keine Cookies.', contact: 'Kontakt', source: 'Quellcode', imprint: 'Impressum', privacy: 'Datenschutz',
  cursor: { platform: 'Windows · Mac folgt', name: 'Cursor-Sets', line: 'Mauszeiger aus Punkten.', hint: 'Maus hierher.', hintTouch: 'Finger hierher.', zText: 'Text', zLink: 'Link', zBusy: 'Warten', setsLabel: 'Set wählen', sets: ['Punkt', 'Punktraster', 'Chroma'], steps: ['ZIP entpacken.', 'Installationsdatei ausführen.', 'Schema in den Mauseinstellungen wählen.'], facts: [['System', 'Windows 10 und 11']] },
  saver: { platform: 'Mac', name: 'Bildschirmschoner', line: 'Spielt von selbst. Mit Uhr.', alt: 'Zwei Schläger spielen einen Ball hin und her, in der Mitte steht die Uhrzeit', steps: ['Datei öffnen.', 'In den Systemeinstellungen auswählen.', 'Farbthema wählen.'], facts: [['System', 'macOS']] },
  dice: { platform: 'Mac', name: 'Würfelwerk', line: 'Würfel für den Mac.', d: 'W', roll: 'Würfeln', again: 'Nochmal', diceLabel: 'Würfel wählen', hist: 'Verlauf', steps: ['DMG öffnen.', 'In „Programme“ ziehen.', 'Maus an den rechten Bildschirmrand.'], facts: [['System', 'macOS']] },
  morse: { platform: 'Mac', name: 'Morse', line: 'Mail für den Mac.', inLabel: 'Text', codeAlt: 'Der Text als Morsezeichen', stepsTitle: 'Stand', steps: ['Design steht.', 'Bau läuft an.', 'Freie Fassung geplant.'], facts: [['System', 'macOS'], ['Download', 'noch keiner'], ['KI', 'optional']] },
  dash: { platform: 'Home Assistant · Handy', name: 'Handy-Dashboard', line: 'Dashboard für Home Assistant.', home: 'Zuhause', demo: 'Beispielgeräte', scLabel: 'Szenen', scenes: ['Morgen', 'Gemütlich', 'Schlafen'], rows: ['Licht', 'Rollo'], steps: ['Karte in Home Assistant ablegen.', 'Als Ressource einbinden.', 'Eigene Geräte eintragen.'], facts: [['System', 'Home Assistant'], ['Gerät', 'Android, Hochformat']] }
},
en: {
  langLabel: 'Language', navLabel: 'Works', footLabel: 'Footer', noteLabel: 'Notes', logoAlt: 'stashlab logo', cue: 'To the works',
  status: { ok: 'Available', soon: 'Soon', wip: 'In progress' }, cta: 'Download', more: 'Details', less: 'Less', install: 'Install',
  notes: ['Built with AI.', 'Free.', 'No support.', 'At your own risk.'],
  noTrack: 'No tracking. No cookies.', contact: 'Contact', source: 'Source code', imprint: 'Imprint', privacy: 'Privacy',
  cursor: { platform: 'Windows · Mac to follow', name: 'Cursor sets', line: 'Pointers made of dots.', hint: 'Mouse here.', hintTouch: 'Finger here.', zText: 'Text', zLink: 'Link', zBusy: 'Wait', setsLabel: 'Choose a set', sets: ['Dot', 'Dot matrix', 'Chroma'], steps: ['Unpack the ZIP.', 'Run the install file.', 'Pick the scheme in mouse settings.'], facts: [['System', 'Windows 10 and 11']] },
  saver: { platform: 'Mac', name: 'Screensaver', line: 'Plays itself. With a clock.', alt: 'Two paddles play a ball back and forth, the time sits in the middle', steps: ['Open the file.', 'Select it in System Settings.', 'Pick a colour theme.'], facts: [['System', 'macOS']] },
  dice: { platform: 'Mac', name: 'Würfelwerk', line: 'Dice for the Mac.', d: 'd', roll: 'Roll', again: 'Again', diceLabel: 'Choose a die', hist: 'History', steps: ['Open the DMG.', 'Drag to “Applications”.', 'Mouse to the right screen edge.'], facts: [['System', 'macOS']] },
  morse: { platform: 'Mac', name: 'Morse', line: 'Mail for the Mac.', inLabel: 'Text', codeAlt: 'The text in Morse code', stepsTitle: 'Status', steps: ['Design settled.', 'Build starting.', 'Free version planned.'], facts: [['System', 'macOS'], ['Download', 'none yet'], ['AI', 'optional']] },
  dash: { platform: 'Home Assistant · phone', name: 'Phone dashboard', line: 'Dashboard for Home Assistant.', home: 'Home', demo: 'Sample devices', scLabel: 'Scenes', scenes: ['Morning', 'Cosy', 'Sleep'], rows: ['Light', 'Blind'], steps: ['Drop the card into Home Assistant.', 'Add it as a resource.', 'Enter your own devices.'], facts: [['System', 'Home Assistant'], ['Device', 'Android, portrait']] }
}
};

const MORSE = { a: '.-', b: '-...', c: '-.-.', d: '-..', e: '.', f: '..-.', g: '--.', h: '....', i: '..', j: '.---', k: '-.-', l: '.-..', m: '--', n: '-.', o: '---', p: '.--.', q: '--.-', r: '.-.', s: '...', t: '-', u: '..-', v: '...-', w: '.--', x: '-..-', y: '-.--', z: '--..', 'ä': '.-.-', 'ö': '---.', 'ü': '..--', 0: '-----', 1: '.----', 2: '..---', 3: '...--', 4: '....-', 5: '.....', 6: '-....', 7: '--...', 8: '---..', 9: '----.' };
const ARROW = '1111011100111101011100011';
const SETS = ['punkt', 'raster', 'chroma'];
const DICE = [4, 6, 8, 10, 12, 20];
const PRESETS = [[3, 10], [4, 5], [0, 0]];

const firstLang = () => {
  const m = /[?&]lang=(de|en)\b/.exec(location.search);
  if (m) return m[1];
  return (navigator.language || 'de').toLowerCase().startsWith('de') ? 'de' : 'en';
};
const S = { lang: firstLang(), open: null, set: 'punkt', role: 'normal', die: 20, val: 17, hist: [], rolled: false, text: 'morse', lamp: 4, blind: 5, scene: 1 };
const $ = (id) => document.getElementById(id);
const esc = (v) => String(v).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
const still = window.matchMedia('(prefers-reduced-motion: reduce)');
const TOUCH = window.matchMedia('(hover: none)').matches;
let T = COPY[S.lang];

/* ---------- Aufbau ---------- */

const stages = {
  cursor: (t) => `<div class="cur">
<div class="stage" id="cur-stage">
<span class="hint">${TOUCH ? t.hintTouch : t.hint}</span>
<div class="zones"><p data-role="text">${t.zText}</p><span class="z-link" data-role="link">${t.zLink}</span><span class="z-busy" data-role="busy">${t.zBusy}</span></div>
<div id="cur-f" aria-hidden="true" data-set="${S.set}" data-role="${S.role}">
<div class="f-dot"></div><div class="f-orb"></div>
<div class="f-grid">${ARROW.split('').map((v, i) => `<span${v === '1' ? ' class="on"' : ''} style="animation-delay:${i * 40}ms"></span>`).join('')}</div>
<div class="f-chr"><span></span><span></span><span></span></div>
</div>
</div>
<div class="pills" role="group" aria-label="${t.setsLabel}" id="cur-sets">${SETS.map((k, i) => `<button class="pill" type="button" data-set="${k}" aria-pressed="${S.set === k}">${t.sets[i]}</button>`).join('')}</div>
</div>`,

  saver: (t) => `<div class="scr"><canvas id="pong" role="img" aria-label="${esc(t.alt)}"></canvas></div>`,

  dice: (t) => `<div class="box dice">
<div class="row"><div class="big" id="d-val" aria-live="polite"></div><button class="cta mag" type="button" id="d-roll"></button></div>
<div class="dots" id="d-dots" aria-hidden="true"></div>
<div class="pills" role="group" aria-label="${t.diceLabel}" id="d-pick">${DICE.map((n) => `<button class="pill" type="button" data-die="${n}">${t.d}${n}</button>`).join('')}</div>
<div class="hist" id="d-hist"></div>
</div>`,

  morse: (t) => `<div class="box morse">
<div class="sig" aria-hidden="true"><i></i><b></b></div>
<div class="code" id="m-code" role="img" aria-label="${esc(t.codeAlt)}"></div>
<div class="field"><label for="m-in">${t.inLabel}</label><input id="m-in" type="text" maxlength="20" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(S.text)}"></div>
</div>`,

  dash: (t) => `<div class="dash" id="dash-box">
<div class="dtop"><span class="home">${t.home}</span><span class="demo">${t.demo}</span></div>
<div class="scenes" role="group" aria-label="${t.scLabel}">${t.scenes.map((n, i) => `<button class="pill" type="button" data-scene="${i}">${n}</button>`).join('')}</div>
${[['lamp', '#f5e39a'], ['blind', '#cdbff5']].map(([key, col], r) => `<div class="drow" style="--rc:${col}">
<div class="lab"><span>${t.rows[r]}</span><b data-val="${key}"></b></div>
<div class="dotrow" role="group" aria-label="${t.rows[r]}">${Array.from({ length: 10 }, (_, i) => `<button type="button" data-row="${key}" data-i="${i + 1}" aria-label="${t.rows[r]} ${(i + 1) * 10} %"><span style="transition-delay:${i * 25}ms"></span></button>`).join('')}</div>
</div>`).join('')}
</div>`
};

const no = (i) => String(i + 1).padStart(2, '0');
const seen = new Set();

const workHtml = (id, i) => {
  const t = T[id], w = WERKE[id], open = S.open === id, ok = w.stand === 'ok' && w.laden;
  return `<section id="${id}" class="work${seen.has(id) ? ' in' : ''}" style="--c:${C[id]};--sc:${SC[w.stand]}">
<div class="w-info">
<div class="w-top"><span class="no"><b>${no(i)}</b> / ${no(ORDER.length - 1)}</span><span class="rule"></span><span class="stat">${T.status[w.stand]}</span></div>
<h2><i>${t.name}</i></h2>
<p class="w-line">${t.line}</p>
<p class="w-plat">${t.platform}</p>
<div class="acts">${ok ? `<a class="cta mag" href="${esc(w.laden)}">${T.cta}</a>` : ''}<button class="gh more mag" type="button" data-more="${id}" aria-expanded="${open}" aria-controls="det-${id}">${open ? T.less : T.more}</button></div>
<div class="det" id="det-${id}"${open ? '' : ' hidden'}>
<div class="steps"><h3>${t.stepsTitle || T.install}</h3><ol>${t.steps.map((x, k) => `<li><i>${k + 1}</i><span>${x}</span></li>`).join('')}</ol></div>
<dl>${t.facts.map((f) => `<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join('')}</dl>
</div>
</div>
<div class="w-stage">${stages[id](t)}</div>
</section>`;
};

let works = [], noteWords = [], io = null;

function build() {
  T = COPY[S.lang];
  document.documentElement.lang = S.lang;
  $('lang').setAttribute('aria-label', T.langLabel);
  $('lang').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === S.lang)));
  $('mark').setAttribute('aria-label', T.logoAlt);
  $('cue').setAttribute('aria-label', T.cue);
  $('nav').setAttribute('aria-label', T.navLabel);
  $('nav').innerHTML = ORDER.map((id, i) => `<a href="#${id}"><i>${no(i)}</i><span>${T[id].name}</span></a>`).join('');
  const band = ORDER.map((id) => `<span>${T[id].name}</span>`).join('');
  $('mq').innerHTML = band + band + band + band;
  $('tiles').innerHTML = ORDER.map(workHtml).join('');
  $('rail').setAttribute('aria-label', T.navLabel);
  $('rail').innerHTML = ORDER.map((id) => `<a href="#${id}" data-rail="${id}" aria-label="${esc(T[id].name)}"><span>${T[id].name}</span></a>`).join('');
  $('notes').setAttribute('aria-label', T.noteLabel);
  $('notes').querySelector('p').innerHTML = T.notes.join(' ').split(' ').map((x) => `<span class="w">${x}</span>`).join(' ');
  $('notrack').textContent = T.noTrack;
  $('footnav').setAttribute('aria-label', T.footLabel);
  $('f-contact').textContent = T.contact;
  $('f-source').textContent = T.source;
  $('f-imprint').textContent = T.imprint;
  $('f-privacy').textContent = T.privacy;

  works = ORDER.map((id) => ({ id, el: $(id), stage: $(id).querySelector('.w-stage'), rail: $('rail').querySelector(`[data-rail="${id}"]`) }));
  noteWords = Array.from($('notes').querySelectorAll('.w'));
  mqHalf = 0;
  if (io) io.disconnect();
  io = new IntersectionObserver((list) => list.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); seen.add(e.target.id); io.unobserve(e.target); } }), { threshold: 0.18 });
  works.forEach((w) => { if (!seen.has(w.id)) io.observe(w.el); });

  bindCursor(); paintDice(false); paintMorse(); paintDash();
  $('m-in').addEventListener('input', (e) => { S.text = e.target.value.slice(0, 20); paintMorse(); });
  park(false); onScroll();
  if (still.matches) { drawField(0); drawPong(); }
}

/* ---------- Cursor ---------- */

function park(smooth) {
  const f = $('cur-f'), st = $('cur-stage'); if (!f || !st) return;
  const b = st.getBoundingClientRect(); if (!b.width) return;
  f.style.transition = smooth ? 'left .6s cubic-bezier(.3,1.3,.4,1), top .6s cubic-bezier(.3,1.3,.4,1)' : 'none';
  f.style.left = (b.width * 0.5) + 'px'; f.style.top = (b.height * 0.4) + 'px';
}
function setRole(r) { S.role = r; const f = $('cur-f'); if (f) f.dataset.role = r; }
function bindCursor() {
  const st = $('cur-stage'), f = $('cur-f');
  st.addEventListener('pointermove', (e) => {
    const b = st.getBoundingClientRect();
    f.style.transition = 'none'; f.style.left = (e.clientX - b.left) + 'px'; f.style.top = (e.clientY - b.top) + 'px';
    const z = e.target.closest('[data-role]');
    const r = z && st.contains(z) && z !== f ? z.dataset.role : 'normal';
    if (r !== S.role) setRole(r);
  });
  const out = () => { park(true); setRole('normal'); };
  st.addEventListener('pointerleave', out);
  st.addEventListener('pointercancel', out);
}

/* ---------- Würfel ---------- */

function roll(n) {
  S.die = n; S.val = 1 + Math.floor(Math.random() * n); S.rolled = true;
  S.hist = [{ n, v: S.val }].concat(S.hist).slice(0, 4);
  paintDice(true);
}
function paintDice(pop) {
  const t = T.dice, v = $('d-val');
  v.textContent = S.val;
  if (pop) { v.classList.remove('pop'); void v.offsetWidth; v.classList.add('pop'); }
  $('d-roll').textContent = S.rolled ? t.again : t.roll;
  const dots = $('d-dots');
  if (dots.children.length !== S.die) dots.innerHTML = Array.from({ length: S.die }, (_, i) => `<span style="transition-delay:${i * 15}ms"></span>`).join('');
  Array.from(dots.children).forEach((d, i) => d.classList.toggle('on', i < S.val));
  $('d-pick').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.die === S.die)));
  $('d-hist').innerHTML = `<span>${t.hist}</span>` + S.hist.map((h) => `<b>${t.d}${h.n} · ${h.v}</b>`).join('');
}

/* ---------- Morse ---------- */

function paintMorse() {
  $('m-code').innerHTML = S.text.toLowerCase().split('').map((ch) => {
    const m = MORSE[ch];
    if (!m) return ch === ' ' ? '<span class="gap"></span>' : '';
    return '<span>' + m.split('').map((x) => (x === '.' ? '<i></i>' : '<i class="dah"></i>')).join('') + '</span>';
  }).join('');
}

/* ---------- Dashboard ---------- */

function paintDash() {
  const box = $('dash-box');
  box.querySelectorAll('[data-scene]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.scene === S.scene)));
  ['lamp', 'blind'].forEach((key) => {
    box.querySelector(`[data-val="${key}"]`).textContent = (S[key] * 10) + ' %';
    box.querySelectorAll(`[data-row="${key}"]`).forEach((b) => b.classList.toggle('on', +b.dataset.i <= S[key]));
  });
}

/* ---------- Klicks ---------- */

document.addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset;
  if (d.lang) { if (d.lang !== S.lang) { S.lang = d.lang; build(); } return; }
  if (d.more) {
    const was = S.open; S.open = was === d.more ? null : d.more;
    [was, S.open].forEach((id) => {
      if (!id) return;
      const on = S.open === id, btn = document.querySelector(`[data-more="${id}"]`);
      $('det-' + id).hidden = !on; btn.setAttribute('aria-expanded', String(on)); btn.textContent = on ? T.less : T.more;
    });
    return;
  }
  if (d.set) { S.set = d.set; $('cur-f').dataset.set = d.set; $('cur-sets').querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.set === d.set))); return; }
  if (d.die) { roll(+d.die); return; }
  if (b.id === 'd-roll') { roll(S.die); return; }
  if (d.scene) { S.scene = +d.scene; S.lamp = PRESETS[S.scene][0]; S.blind = PRESETS[S.scene][1]; paintDash(); return; }
  if (d.row) { const i = +d.i; S[d.row] = S[d.row] === i ? i - 1 : i; S.scene = null; paintDash(); }
});

/* ---------- Punktfeld im Kopf: Wellen, Maus, Klick ---------- */

const hero = $('top'), field = $('field');
let mouse = null, rings = [], heroOn = true;
hero.addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; const b = hero.getBoundingClientRect(); mouse = { x: e.clientX - b.left, y: e.clientY - b.top }; });
hero.addEventListener('pointerleave', () => { mouse = null; });
hero.addEventListener('pointerdown', (e) => { const b = hero.getBoundingClientRect(); rings.push({ x: e.clientX - b.left, y: e.clientY - b.top, t: performance.now() }); if (rings.length > 4) rings.shift(); });

function drawField(t) {
  const b = field.getBoundingClientRect(); if (!b.width) return;
  const d = Math.min(2, window.devicePixelRatio || 1), W = Math.round(b.width * d), H = Math.round(b.height * d);
  if (field.width !== W || field.height !== H) { field.width = W; field.height = H; }
  const cx = field.getContext('2d'); cx.setTransform(d, 0, 0, d, 0, 0); cx.clearRect(0, 0, b.width, b.height);
  cx.fillStyle = '#f1f1f1';
  const sp = b.width < 700 ? 15 : 18, m = mouse, now = performance.now();
  rings = rings.filter((r) => now - r.t < 2200);
  for (let y = sp / 2; y < b.height; y += sp) for (let x = sp / 2; x < b.width; x += sp) {
    let a = 0.17 + 0.12 * (Math.sin(t / 1100 + x / 34 + y / 22) + Math.sin(t / 1700 - x / 50 + y / 40)) / 2, r = 1.15;
    a *= 0.3 + 0.7 * Math.min(1, (x / b.width) * 1.4) * Math.min(1, 1.5 - y / b.height);
    if (m) { const dd = Math.hypot(x - m.x, y - m.y), w = Math.exp(-dd * dd / 14000); if (w > 0.04) { a = Math.max(a, w * 0.95); r += w * 2.1; } }
    for (let k = 0; k < rings.length; k++) {
      const g = rings[k], age = (now - g.t) / 1000, dd = Math.hypot(x - g.x, y - g.y) - age * 520, w = Math.exp(-dd * dd / 1800) * Math.max(0, 1 - age / 2.2);
      if (w > 0.04) { a = Math.max(a, w); r += w * 1.8; }
    }
    cx.globalAlpha = Math.max(0, Math.min(1, a)); cx.beginPath(); cx.arc(x, y, r, 0, 6.283); cx.fill();
  }
  cx.globalAlpha = 1;
}

/* ---------- Bildschirmschoner ---------- */

const P = { x: 48, y: 27, vx: 0.9, vy: 0.45, l: 22, r: 22 };
const DIGITS = ['111101101101111', '010110010010111', '111001111100111', '111001111001111', '101101111001001', '111100111001111', '111100111101111', '111001001001001', '111101111101111', '111101111001111'];

function stepPong() {
  const p = P; p.x += p.vx; p.y += p.vy;
  if (p.y < 0) { p.y = 0; p.vy = Math.abs(p.vy); }
  if (p.y > 52) { p.y = 52; p.vy = -Math.abs(p.vy); }
  const follow = (py) => Math.max(0, Math.min(44, py + Math.max(-0.85, Math.min(0.85, (p.y - 4) - py))));
  if (p.vx < 0) p.l = follow(p.l); else p.r = follow(p.r);
  const hit = (py) => p.y + 2 > py && p.y < py + 10;
  const spin = (py) => Math.max(-1.3, Math.min(1.3, p.vy + (p.y + 1 - (py + 5)) * 0.07));
  if (p.vx < 0 && p.x <= 4 && p.x > 2 && hit(p.l)) { p.vx = Math.abs(p.vx); p.vy = spin(p.l); }
  if (p.vx > 0 && p.x >= 90 && p.x < 92 && hit(p.r)) { p.vx = -Math.abs(p.vx); p.vy = spin(p.r); }
  if (p.x < -6 || p.x > 102) { p.x = 48; p.y = 27; p.vx = (Math.random() < 0.5 ? -1 : 1) * 0.9; p.vy = (Math.random() - 0.5) * 1.2; }
}
function drawPong() {
  const cv = $('pong'); if (!cv) return; const b = cv.getBoundingClientRect(); if (!b.width) return;
  const d = window.devicePixelRatio || 1, W = Math.round(b.width * d), H = Math.round(b.width * d * 54 / 96);
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  const cx = cv.getContext('2d'), c = W / 96, g = Math.max(1, c * 0.16), p = P;
  cx.clearRect(0, 0, W, H);
  const cell = (x, y, col, n) => { const k = n || 1; cx.fillStyle = col; cx.fillRect(x * c + g / 2, y * c + g / 2, k * c - g, k * c - g); };
  const now = new Date(), txt = String(now.getHours()).padStart(2, '0') + String(now.getMinutes()).padStart(2, '0');
  let ox = 31; const oy = 22;
  for (let i = 0; i < 4; i++) {
    const f = DIGITS[+txt[i]];
    for (let k = 0; k < 15; k++) if (f[k] === '1') cell(ox + (k % 3) * 2, oy + Math.floor(k / 3) * 2, '#3d3d3d', 2);
    ox += 8;
    if (i === 1) { cell(ox, oy + 2, '#3d3d3d', 2); cell(ox, oy + 6, '#3d3d3d', 2); ox += 4; }
  }
  const l = Math.round(p.l), r = Math.round(p.r);
  for (let i = 0; i < 10; i++) { cell(2, l + i, '#f1f1f1'); cell(3, l + i, '#f1f1f1'); cell(92, r + i, '#f1f1f1'); cell(93, r + i, '#f1f1f1'); }
  cell(Math.round(p.x), Math.round(p.y), '#f1f1f1', 2);
}

/* ---------- Bewegung beim Scrollen ---------- */

const lockup = document.querySelector('.lockup'), topbar = $('topbar'), rail = $('rail'), endword = $('endword'), mq = $('mq');
let sy = 0, vel = 0, lastSy = 0, mqX = 0, mqHalf = 0, mqDir = 1;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function onScroll() {
  sy = window.scrollY;
  const vh = window.innerHeight, hh = hero.offsetHeight;
  heroOn = sy < hh;
  topbar.classList.toggle('show', sy > hh * 0.6);
  let act = null;
  works.forEach((w) => { const r = w.el.getBoundingClientRect(); if (r.top < vh * 0.5 && r.bottom > vh * 0.5) act = w.id; });
  works.forEach((w) => w.rail.classList.toggle('on', w.id === act));
  rail.classList.toggle('show', sy > hh * 0.8 && $('notes').getBoundingClientRect().top > vh * 0.6);
  const nr = $('notes').getBoundingClientRect(), p = clamp((vh * 0.82 - nr.top) / (nr.height * 0.9), 0, 1), lit = still.matches ? noteWords.length : Math.round(p * noteWords.length);
  noteWords.forEach((w, i) => w.classList.toggle('on', i < lit));
  if (still.matches) return;
  if (heroOn) { lockup.style.translate = `0 ${(sy * 0.22).toFixed(1)}px`; field.style.opacity = String(clamp(1 - sy / (hh * 0.8), 0, 1)); }
  works.forEach((w) => { const r = w.el.getBoundingClientRect(); if (r.bottom > -200 && r.top < vh + 200) w.stage.style.setProperty('--py', (clamp((r.top + r.height / 2 - vh / 2) / vh, -1, 1) * 36).toFixed(1) + 'px'); });
  const er = endword.getBoundingClientRect(); if (er.top < vh + 300) endword.style.setProperty('--ey', (clamp((er.top - vh * 0.55) / vh, 0, 1) * 120).toFixed(1) + 'px');
}
window.addEventListener('scroll', onScroll, { passive: true });

/* ---------- Eigener Mauszeiger, Sog, Lichtfleck (nur mit Maus) ---------- */

const FINE = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
let cur = null, cx0 = -100, cy0 = -100, tx = -100, ty = -100, pulled = null;
if (FINE && !still.matches) {
  cur = document.createElement('div'); cur.id = 'cur'; cur.setAttribute('aria-hidden', 'true'); document.body.appendChild(cur);
  document.documentElement.classList.add('has-cur');
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    tx = e.clientX; ty = e.clientY;
    if (!cur.classList.contains('on')) { cx0 = tx; cy0 = ty; cur.classList.add('on'); }
    const t = e.target.nodeType === 1 ? e.target : null; if (!t) return;
    cur.classList.toggle('hide', !!t.closest('#cur-stage'));
    cur.classList.toggle('text', !!t.closest('input'));
    cur.classList.toggle('link', !!t.closest('a,button,label'));
    const st = t.closest('.w-stage');
    if (st) { const r = st.getBoundingClientRect(); st.style.setProperty('--mx', (e.clientX - r.left) + 'px'); st.style.setProperty('--my', (e.clientY - r.top) + 'px'); }
    const mg = t.closest('.mag');
    if (pulled && pulled !== mg) { pulled.style.translate = ''; pulled = null; }
    if (mg) { const r = mg.getBoundingClientRect(); mg.style.translate = `${((e.clientX - r.left - r.width / 2) * 0.28).toFixed(1)}px ${((e.clientY - r.top - r.height / 2) * 0.4).toFixed(1)}px`; pulled = mg; }
  }, { passive: true });
  window.addEventListener('pointerdown', () => cur.classList.add('down'));
  window.addEventListener('pointerup', () => cur.classList.remove('down'));
  document.documentElement.addEventListener('pointerleave', () => cur.classList.remove('on'));
}

/* ---------- Takt ---------- */

let raf = 0, last = 0, acc = 0;
function tick(t) {
  if (!document.hidden) {
    const dt = Math.min(100, t - (last || t)); last = t;
    if (!still.matches) {
      acc += dt; while (acc >= 33) { stepPong(); acc -= 33; }
      vel += ((sy - lastSy) - vel) * 0.2; if (Math.abs(sy - lastSy) > 0.5) mqDir = sy > lastSy ? 1 : -1; lastSy = sy;
      if (!mqHalf) mqHalf = mq.scrollWidth / 2;
      if (mqHalf) { mqX -= mqDir * (0.6 + Math.min(40, Math.abs(vel)) * 0.55) * (dt / 16.7); if (mqX <= -mqHalf) mqX += mqHalf; if (mqX > 0) mqX -= mqHalf; mq.style.transform = `translate3d(${mqX.toFixed(1)}px,0,0)`; }
      if (cur) { cx0 += (tx - cx0) * 0.24; cy0 += (ty - cy0) * 0.24; cur.style.transform = `translate3d(${cx0.toFixed(1)}px,${cy0.toFixed(1)}px,0)`; }
    }
    if (heroOn) drawField(still.matches ? 0 : t);
    drawPong();
  }
  if (!still.matches) raf = requestAnimationFrame(tick);
}
const restart = () => { cancelAnimationFrame(raf); last = 0; raf = requestAnimationFrame(tick); };
if (still.addEventListener) still.addEventListener('change', restart);
window.addEventListener('resize', () => { mqHalf = 0; park(false); onScroll(); if (still.matches) { drawField(0); drawPong(); } });

document.querySelectorAll('.hero .ch').forEach((el, i) => el.style.setProperty('--i', i));
document.querySelectorAll('.hero .mark span').forEach((el, i) => el.style.setProperty('--i', i));
build();
restart();
const ready = () => {
  if (document.documentElement.classList.contains('ready')) return;
  document.documentElement.classList.add('ready'); park(false);
  if (!still.matches) setTimeout(() => { const b = hero.getBoundingClientRect(), k = $('mark').getBoundingClientRect(); rings.push({ x: k.left + k.width / 2 - b.left, y: k.top + k.height / 2 - b.top, t: performance.now() }); }, 500);
};
if (document.fonts && document.fonts.ready) document.fonts.ready.then(ready);
setTimeout(ready, 900);
})();
