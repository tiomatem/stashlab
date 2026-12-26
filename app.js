/* stashlab – Startseite. Keine Abhängigkeiten, keine Cookies. Einzige fremde Adresse: die Besucherzählung bei GoatCounter.
   Alle Bewegung ist von Hand gebaut und ruht, wenn das System „Bewegung reduzieren“ meldet. */
(() => {
'use strict';

/* Stand je Werk. 'ok' zeigt den Knopf zum Laden und braucht eine Adresse in "laden". */
const WERKE = {
  cursor: { stand: 'ok', laden: '' },      // eigene Knöpfe je Set, siehe cursorActs
  saver: { stand: 'ok', laden: 'saver/Kaffee-Pong-1.0.zip', kb: 41 },
  dice: { stand: 'ok', laden: 'wuerfelwerk/Wuerfelwerk-0.7.5.dmg', kb: 1208 },
  punkt: { stand: 'beta', laden: 'punktum/Punktum-0.6.2.zip', kb: 496 },
  morse: { stand: 'wip', laden: '' },
  dash: { stand: 'beta', laden: 'dashboard/zuhause-dots.zip', kb: 5383 }
};
const ORDER = ['cursor', 'saver', 'dice', 'punkt', 'morse', 'dash'];
/* Geräte-Icons vor der Plattformzeile. Eigene, neutrale Zeichen, keine Markenlogos. */
const GERAET = { cursor: ['pc'], saver: ['laptop'], dice: ['laptop'], punkt: ['laptop'], morse: ['laptop'], dash: ['handy', 'tablet'] };
const C = { cursor: '#a8e6b4', saver: '#f2d39b', dice: '#f2b8c6', punkt: '#f5e39a', morse: '#b9cdf5', dash: '#cdbff5' };
const SC = { ok: '#a8e6b4', beta: '#a8e6b4', soon: '#f2d39b', wip: '#cdbff5' };

const COPY = {
de: {
  langLabel: 'Sprache', navLabel: 'Werke', footLabel: 'Fußzeile', noteLabel: 'Über diese Seite', logoAlt: 'stashlab Logo', cue: 'Zu den Werken',
  status: { ok: 'Verfügbar', beta: 'Beta', soon: 'Bald', wip: 'In Arbeit' }, cta: 'Laden', more: 'Details', less: 'Weniger', install: 'Installation',
  notes: 'Ich bin Grafiker und kein Programmierer. Im Alltag fehlt mir immer wieder ein kleines Werkzeug, das es so nicht gibt. Inzwischen baue ich mir solche Dinge mit KI selbst. Was dabei entsteht, teile ich hier, kostenlos. Alles ist für meinen eigenen Bedarf entstanden, ohne Support und ohne Gewähr. Die Nutzung erfolgt auf eigene Gefahr.',
  contact: 'Kontakt', bug: 'Fehler melden', bugSubject: 'Fehler', bugBody: 'Was ist passiert?\n\n\nSystem und Version:\n', loads: ['Download', 'Downloads'], source: 'Quellcode', imprint: 'Impressum', privacy: 'Datenschutz',
  cursor: { platform: 'Windows 10 und 11', name: 'Cursor-Sets', line: '14 animierte Sets für Windows.', setsLabel: 'Set wählen', fits: 'Passt zu', all: 'Alle 14 Sets', gifAlt: 'Animation der Zeiger Normal, Link, Beschäftigt und Text', pngAlt: 'Alle 17 Zeiger des Sets auf hellem und dunklem Grund', steps: ['ZIP entpacken.', 'Rechtsklick auf „Installieren.inf“, dann „Installieren“.', 'In den Mauseinstellungen „Übernehmen“.'], facts: [['System', 'Windows 10 und 11'], ['Sets', '14'], ['Zeiger je Set', '17'], ['Lizenz', 'CC BY 4.0']] },
  saver: { platform: 'Mac', name: 'Kaffee Pong', line: 'Screensaver für den Mac.', alt: 'Kurzer Film: Zwei Schläger spielen einen Ball hin und her. Oben die Uhrzeit, in der Mitte der Spielstand, unten eine Kaffeetasse.', steps: ['ZIP entpacken, „Kaffee Pong.saver“ doppelklicken.', 'Installieren bestätigen. Blockiert der Mac: unter „Datenschutz & Sicherheit“ auf „Dennoch öffnen“.', 'In den Systemeinstellungen unter „Bildschirmschoner“ auswählen.'], facts: [['System', 'macOS 11 oder neuer'], ['Prozessor', 'Intel und Apple-Chip'], ['Version', '1.0'], ['Apple-Prüfung', 'nicht notarisiert']] },
  dice: { platform: 'Mac', name: 'Würfelwerk', line: 'Würfelleiste für den Mac. Für D&amp;D und andere Rollenspiele.', viewsLabel: 'Ansicht wählen', views: ['Eingeklappt', 'Offen'], designsLabel: 'Design wählen', viewAlt: 'Würfelwerk am rechten Bildschirmrand', designAlt: 'Würfelwerk im Design', steps: ['DMG öffnen.', '„Würfelwerk“ in „Programme“ ziehen.', 'Beim ersten Start unter „Datenschutz & Sicherheit“ auf „Dennoch öffnen“.'], facts: [['System', 'macOS 14 oder neuer, Apple-Chip'], ['Version', '0.7.5'], ['Apple-Prüfung', 'nicht notarisiert']] },
  punkt: { platform: 'Mac', name: 'Punktum', line: 'Wallpaper aus Punkten. Mit Uhr und Wetter.', alt: 'Mac-Bildschirm mit Punktfeld. Darauf eine Kachel mit Datum, Uhrzeit, Sekundenleiste, Akku, Wetter und Systemlast.', looksLabel: 'Vorlage', steps: ['ZIP entpacken, „Punktum“ in „Programme“ ziehen.', 'Doppelklick. Beim ersten Mal öffnet der Mac die App nicht.', 'Unter „Datenschutz & Sicherheit“ auf „Dennoch öffnen“.'], facts: [['System', 'macOS 14 oder neuer, Apple-Chip'], ['Version', '0.6.2, Vorabversion'], ['Apple-Prüfung', 'nicht notarisiert'], ['Wetter', 'Open-Meteo.com']] },
  morse: { platform: 'Mac', name: 'Morse', line: 'Mail-App, neu gedacht.', mailAlt: 'Beispielansicht von Morse: Postfächer, Mailliste und eine geöffnete Mail', listLabel: 'Mails', stepsTitle: 'Stand', steps: ['Design steht.', 'Bau läuft an.', 'Freie Fassung geplant.'], facts: [['System', 'macOS'], ['Download', 'noch keiner'], ['KI', 'optional']] },
  dash: { platform: 'Home Assistant · Handy und Tablet', name: 'Zuhause Dots', line: 'Dashboard für Home Assistant. Am Handy und an der Wand.', picsLabel: 'Bild wählen', pics: ['Überblick', 'Am Tablet', 'Am Handy'], shotsLabel: 'Ansicht wählen', shots: ['Grundriss', 'Start', 'Licht', 'Rollos', 'Küche', 'Energie', 'Szene'], shotAlt: 'Ansicht mit Beispieldaten', steps: ['„zuhause-dots-card.js“ nach „config/www“ kopieren.', 'Als Ressource eintragen (JavaScript-Modul).', 'Beispiel für Handy oder Tablet einfügen, eigene Geräte eintragen.'], facts: [['System', 'Home Assistant'], ['Geräte', 'Handy und Tablet'], ['Tablet', 'mit Grundriss in 3D'], ['Version', '0.10.0, Beta'], ['Oberfläche', 'Deutsch'], ['Lizenz', 'MIT']] }
},
en: {
  langLabel: 'Language', navLabel: 'Works', footLabel: 'Footer', noteLabel: 'About this site', logoAlt: 'stashlab logo', cue: 'To the works',
  status: { ok: 'Available', beta: 'Beta', soon: 'Soon', wip: 'In progress' }, cta: 'Download', more: 'Details', less: 'Less', install: 'Install',
  notes: 'I am a graphic designer, not a programmer. Every now and then I need a small tool that does not exist in that form. These days I build such things myself with AI. Whatever comes out of it I share here, free of charge. Everything was made for my own needs, without support and without warranty. Use it at your own risk.',
  contact: 'Contact', bug: 'Report a bug', bugSubject: 'Bug', bugBody: 'What happened?\n\n\nSystem and version:\n', loads: ['download', 'downloads'], source: 'Source code', imprint: 'Imprint', privacy: 'Privacy',
  cursor: { platform: 'Windows 10 and 11', name: 'Cursor sets', line: '14 animated sets for Windows.', setsLabel: 'Choose a set', fits: 'Fits', all: 'All 14 sets', gifAlt: 'Animation of the pointers Normal, Link, Busy and Text', pngAlt: 'All 17 pointers of the set on light and dark ground', steps: ['Unpack the ZIP.', 'Right-click “Installieren.inf”, then “Install”.', 'Click “Apply” in the mouse settings.'], facts: [['System', 'Windows 10 and 11'], ['Sets', '14'], ['Pointers per set', '17'], ['License', 'CC BY 4.0']] },
  saver: { platform: 'Mac', name: 'Kaffee Pong', line: 'Screensaver for the Mac.', alt: 'Short clip: two paddles play a ball back and forth. The time on top, the score in the middle, a coffee cup below.', steps: ['Unpack the ZIP, double-click “Kaffee Pong.saver”.', 'Confirm the installation. If the Mac blocks it: choose “Open Anyway” under “Privacy & Security”.', 'Select it in System Settings under “Screen Saver”.'], facts: [['System', 'macOS 11 or later'], ['Processor', 'Intel and Apple silicon'], ['Version', '1.0'], ['Apple check', 'not notarised']] },
  dice: { platform: 'Mac', name: 'Würfelwerk', line: 'Dice bar for the Mac. For D&amp;D and other tabletop RPGs.', viewsLabel: 'Choose a view', views: ['Collapsed', 'Open'], designsLabel: 'Choose a design', viewAlt: 'Würfelwerk at the right edge of the screen', designAlt: 'Würfelwerk in the design', steps: ['Open the DMG.', 'Drag “Würfelwerk” to “Applications”.', 'On first launch choose “Open Anyway” under “Privacy & Security”.'], facts: [['System', 'macOS 14 or later, Apple silicon'], ['Version', '0.7.5'], ['Apple check', 'not notarised']] },
  punkt: { platform: 'Mac', name: 'Punktum', line: 'Wallpaper made of dots. With clock and weather.', alt: 'Mac screen with a dot field. On it a tile with date, time, seconds bar, battery, weather and system load.', looksLabel: 'Preset', steps: ['Unpack the ZIP, drag “Punktum” to “Applications”.', 'Double-click. The first time, the Mac will not open the app.', 'Choose “Open Anyway” under “Privacy & Security”.'], facts: [['System', 'macOS 14 or later, Apple silicon'], ['Version', '0.6.2, preview'], ['Apple check', 'not notarised'], ['Weather', 'Open-Meteo.com'], ['Language', 'German']] },
  morse: { platform: 'Mac', name: 'Morse', line: 'A mail app, rethought.', mailAlt: 'Sample view of Morse: mailboxes, mail list and an open mail', listLabel: 'Mails', stepsTitle: 'Status', steps: ['Design settled.', 'Build starting.', 'Free version planned.'], facts: [['System', 'macOS'], ['Download', 'none yet'], ['AI', 'optional']] },
  dash: { platform: 'Home Assistant · phone and tablet', name: 'Zuhause Dots', line: 'Dashboard for Home Assistant. On the phone and on the wall.', picsLabel: 'Choose an image', pics: ['Overview', 'On the tablet', 'On the phone'], shotsLabel: 'Choose a view', shots: ['Floor plan', 'Home', 'Lights', 'Blinds', 'Kitchen', 'Energy', 'Scene'], shotAlt: 'view with sample data', steps: ['Copy “zuhause-dots-card.js” to “config/www”.', 'Add it as a resource (JavaScript module).', 'Paste the sample for phone or tablet, enter your own devices.'], facts: [['System', 'Home Assistant'], ['Devices', 'phone and tablet'], ['Tablet', 'with a 3D floor plan'], ['Version', '0.10.0, beta'], ['Interface', 'German'], ['License', 'MIT']] }
}
};

const CSETS = [
  {"id": "chroma", "name": "Chroma", "bg": "#f2f2f2", "kb": 2179, "de": "Gerundetes Dreieck, dessen Rot-, Grün- und Blaukanal bei Bewegung auffächern. In Ruhe nur ein feiner Farbsaum.", "en": "Rounded triangle whose red, green and blue channels fan out when it moves. At rest just a fine colour fringe.", "fit": "hell und dunkel"},
  {"id": "chroma-schwarz", "name": "Chroma Schwarz", "bg": "#f2f2f2", "kb": 1561, "de": "Wie Chroma, der Versatz läuft in Grautönen statt in Farbe.", "en": "Like Chroma, with the offset in greys instead of colour.", "fit": "hell und dunkel"},
  {"id": "chroma-schwarz-pur", "name": "Chroma Schwarz pur", "bg": "#f2f2f2", "kb": 1011, "de": "Die Chroma-Formen in Schwarz mit weißem Rand, ganz ohne Versatz.", "en": "The Chroma shapes in black with a white edge, no offset at all.", "fit": "hell und dunkel"},
  {"id": "dreieck-schwarz", "name": "Dreieck Schwarz", "bg": "#f2f2f2", "kb": 956, "de": "Schlichtes Dreieck, das sich ab und zu einmal um sich selbst dreht. Dunkel mit hellem Rand.", "en": "Plain triangle that spins once around itself now and then. Dark with a light edge.", "fit": "helles Windows"},
  {"id": "dreieck-weiss", "name": "Dreieck Weiss", "bg": "#1c1c20", "kb": 960, "de": "Dasselbe Dreieck hell mit dunklem Rand.", "en": "The same triangle, light with a dark edge.", "fit": "dunkles Windows"},
  {"id": "feinlinie-hell", "name": "Feinlinie Hell", "bg": "#f2f2f2", "kb": 1443, "de": "Feine Linien im Stil der Windows-11-Icons, blaue Akzente. Dunkle Linien.", "en": "Fine lines in the style of the Windows 11 icons, blue accents. Dark lines.", "fit": "helles Windows"},
  {"id": "feinlinie-dunkel", "name": "Feinlinie Dunkel", "bg": "#1c1c20", "kb": 1462, "de": "Feine Linien im Stil der Windows-11-Icons, hellblaue Akzente. Helle Linien.", "en": "Fine lines in the style of the Windows 11 icons, light blue accents. Light lines.", "fit": "dunkles Windows"},
  {"id": "kritzel", "name": "Kritzel", "bg": "#f2f2f2", "kb": 1757, "de": "Handgezeichnet in Terrakotta mit Zickzack-Schraffur. Die Linien bewegen sich ständig leicht wie im Trickfilm.", "en": "Hand-drawn in terracotta with zigzag hatching. The lines keep wobbling slightly, like in a cartoon.", "fit": "hell und dunkel"},
  {"id": "punktraster-signal", "name": "Punktraster Signal", "bg": "#f2f2f2", "kb": 821, "de": "Zeiger aus einem Punkteraster mit rotem Lauflicht, geglättet.", "en": "Pointers made of a dot grid with a red running light, smoothed.", "fit": "hell und dunkel"},
  {"id": "punktraster-1bit", "name": "Punktraster 1-Bit", "bg": "#1c1c20", "kb": 39, "de": "Das Punkteraster als echter 1-Bit-Cursor: invertiert den Hintergrund und ist bewusst pixelig.", "en": "The dot grid as a true 1-bit cursor: inverts the background and is deliberately pixelated.", "fit": "hell und dunkel"},
  {"id": "neon", "name": "Neon", "bg": "#1c1c20", "kb": 6177, "de": "Pinke und türkise Leuchtröhren mit Glühen, die ab und zu flackern.", "en": "Pink and turquoise neon tubes with a glow that flicker now and then.", "fit": "dunkles Windows"},
  {"id": "cyberpunk", "name": "Cyberpunk", "bg": "#1c1c20", "kb": 1571, "de": "Kantig, schwarz mit gelber Kante, HUD-Elemente und Glitch-Störungen.", "en": "Angular, black with a yellow edge, HUD elements and glitches.", "fit": "dunkles Windows"},
  {"id": "cyberpunk-2", "name": "Cyberpunk 2", "bg": "#1c1c20", "kb": 3440, "de": "Weinrot mit Punktraster, glühende Türkis-Kante und rote Akzente.", "en": "Wine red with a dot grid, glowing turquoise edge and red accents.", "fit": "dunkles Windows"},
  {"id": "terminal", "name": "Terminal", "bg": "#1c1c20", "kb": 5931, "de": "Grüner Phosphor aus Blockzeichen mit Scanlines, Eingabeprompt und ASCII-Spinner.", "en": "Green phosphor made of block characters with scanlines, input prompt and ASCII spinner.", "fit": "dunkles Windows"}
];
const CALL_KB = 31474;
const FIT_EN = { 'hell und dunkel': 'light and dark', 'helles Windows': 'light Windows', 'dunkles Windows': 'dark Windows' };
/* Zuhause Dots: drei Produktbilder, dann die einzelnen Ansichten. Art: pr = Produktbild, tb = Tablet, ph = Handy */
const PICS = [['ueberblick', 'pr'], ['tablet', 'pr'], ['handy', 'pr']];
const SHOTS = [['grundriss', 'tb'], ['start', 'ph'], ['licht', 'ph'], ['rollos', 'ph'], ['kueche', 'ph'], ['energie', 'ph'], ['szene', 'ph']];
const WVIEWS = ['mac-zu', 'mac-offen'];
/* Die 13 Designs der App, Namen wie in der App */
const WDESIGNS = [['notch', 'Notch'], ['gold', 'Gold'], ['glas', 'Glas'], ['glashell', 'Glas hell'], ['neon', 'Neon'], ['pop', 'Pop'], ['terminal', 'Terminal'], ['mitternacht', 'Mitternacht'], ['drachenglut', 'Drachenglut'], ['elfenwald', 'Elfenwald'], ['arkan', 'Arkan'], ['pergament', 'Pergament'], ['graphit', 'Graphit']];

const firstLang = () => {
  const m = /[?&]lang=(de|en)\b/.exec(location.search);
  if (m) return m[1];
  return (navigator.language || 'de').toLowerCase().startsWith('de') ? 'de' : 'en';
};
const S = { lang: firstLang(), open: null, cset: 'chroma', shot: 'ueberblick', wview: 'mac-offen', pkv: 'sand', mail: 0 };
const $ = (id) => document.getElementById(id);
const esc = (v) => String(v).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
const still = window.matchMedia('(prefers-reduced-motion: reduce)');
let T = COPY[S.lang];

/* ---------- Aufbau ---------- */

const stages = {
  cursor: (t) => `<div class="cur">
<div class="cs-view" id="cs-view"></div>
<div class="cs-info"><div class="cs-anim" id="cs-anim"></div><p class="cs-text" id="cs-text"></p></div>
<div class="pills" role="group" aria-label="${t.setsLabel}" id="cs-sets">${CSETS.map((c) => `<button class="pill" type="button" data-cset="${c.id}">${c.name}</button>`).join('')}</div>
</div>`,

  saver: (t) => `<div class="scr"><video id="pong" src="saver/pong-vorschau.mp4" poster="saver/pong-poster.png" width="1280" height="800" muted loop playsinline preload="metadata" aria-label="${esc(t.alt)}"${still.matches ? ' controls' : ' autoplay'}></video></div>`,

  dice: (t) => `<div class="shots ww">
<div class="ww-view"><img id="ww-img" alt="" loading="lazy"></div>
<div class="pills" role="group" aria-label="${t.viewsLabel}" id="ww-pick">${WVIEWS.map((v, i) => `<button class="pill" type="button" data-wview="${v}">${t.views[i]}</button>`).join('')}</div>
<div class="pills" role="group" aria-label="${t.designsLabel}" id="ww-designs">${WDESIGNS.map((d) => `<button class="pill" type="button" data-wview="${d[0]}">${d[1]}</button>`).join('')}</div>
</div>`,

  punkt: (t) => `<div class="shots pkw"><div class="pk" id="pk" role="img" aria-label="${esc(t.alt)}"><canvas id="pk-field"></canvas>
<div class="pk-bar" aria-hidden="true"><i class="a"></i><i></i><i></i><i></i><i></i><span></span><svg class="pk-sign" viewBox="0 0 18 18">${[3.6, 9, 14.4].map((y, r) => [3.6, 9, 14.4].map((x, c) => `<circle cx="${x}" cy="${y}" r="${r === 2 && c === 2 ? 2.4 : 1.7}" opacity="${r === 2 && c === 2 ? 1 : 0.42}"/>`).join('')).join('')}</svg><i class="bat"></i><i></i><i class="t"></i></div>
<div class="pk-tile" aria-hidden="true"><div class="pk-date"><i class="pk-pulse"></i><span id="pk-date"></span></div><b class="pk-time" id="pk-time"></b><canvas id="pk-sec"></canvas>
<div class="pk-vals"><div class="pk-val g"><span>Akku</span><b>84<small>%</small></b><div class="pk-row">${'<i class="on"></i>'.repeat(8)}<i></i><i></i></div></div>
<div class="pk-val b" id="pk-wetter"><span>Draußen</span><b><svg id="pk-icon" viewBox="0 0 11 11"></svg><span id="pk-grad"></span><small>°C</small></b><em id="pk-wort"></em></div>
<div class="pk-val l"><span>Systemlast</span><b><span id="pk-last"></span><small>%</small></b><em id="pk-lastw"></em></div></div></div>
<div class="pk-dock" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><s></s><i></i><i></i></div></div>
<div class="pills" role="group" aria-label="${t.looksLabel}" id="pk-pick">${Object.keys(PKV).map((k) => `<button class="pill" type="button" data-pkv="${k}">${PKV[k].name}</button>`).join('')}</div></div>`,

  morse: (t) => `<div class="shots mo"><div class="mc" role="group" aria-label="${esc(t.mailAlt)}">
<div class="mc-head" aria-hidden="true"><span class="mc-brand"><i></i>Mail</span><span class="mc-cmd"><svg viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.2"/><path d="m10.2 10.2 3.3 3.3"/></svg>Suchen, springen, befehlen, KI fragen<kbd>⌘K</kbd></span><span class="mc-new">Schreiben</span></div>
<div class="mc-body"><div class="mc-side" aria-hidden="true"><small>Eingänge</small>
<div class="mc-box on"><i class="all"></i>Alle Eingänge<b id="mc-zahl"></b></div>
${[['J', 'Jona', '#b9cdf5', '#2f4fa8', 1], ['M', 'Mika', '#cdbff5', '#5b3fb8', 1], ['I', 'Info', '#a8e6b4', '#1f7a3a', 0], ['B', 'Bestellungen', '#f2d39b', '#8a5a0b', 1], ['R', 'Rechnungen', '#f5e39a', '#7a6400', 3]].map((k) => `<div class="mc-box${k[4] ? '' : ' dim'}"><i style="--k:${k[2]};--kd:${k[3]}">${k[0]}</i>${k[1]}${k[4] ? `<b>${k[4]}</b>` : ''}</div>`).join('')}
<small>Kunden · 6</small>
${[['Bäckerei Sonnleitner', '#f2d39b'], ['Café Lindenhof', '#a8e6b4'], ['Hofladen Wiesengrund', '#a3a39e'], ['Hotel Kranichsee', '#b9cdf5'], ['Studio Fennek', '#a3a39e'], ['Weinbar Tilda', '#cdbff5']].map((k) => `<div class="mc-fold"><i style="--k:${k[1]}"></i>${k[0]}</div>`).join('')}
<small>Lieferanten · 13</small><small>Weitere · 10</small></div>
<div class="mc-list" id="mc-list" role="group" aria-label="${t.listLabel}"></div>
<div class="mc-read" id="mc-read" aria-live="polite"></div></div></div></div>`,

  dash: (t) => `<div class="shots ha">
<div class="ha-view"><img id="shot" alt="" loading="lazy"></div>
<div class="pills" role="group" aria-label="${t.picsLabel}" id="pic-pick">${PICS.map((k, i) => `<button class="pill" type="button" data-shot="${k[0]}">${t.pics[i]}</button>`).join('')}</div>
<div class="pills" role="group" aria-label="${t.shotsLabel}" id="shot-pick">${SHOTS.map((k, i) => `<button class="pill" type="button" data-shot="${k[0]}">${t.shots[i]}</button>`).join('')}</div>
</div>`
};

const no = (i) => String(i + 1).padStart(2, '0');
const seen = new Set();

/* Icons der Knöpfe: Feld 16 × 16, dünne Linie, runde Enden. Die Klasse „a“ bewegt sich beim Überfahren. */
const ICON_PFAD = {
  laden: '<path class="a" d="M8 2.5v8M4.5 7 8 10.5 11.5 7"/><path d="M3 13.5h10"/>',
  mehr: '<path d="M3 8h10"/><path class="a" d="M8 3v10"/>',
  fehler: '<path d="M2.5 3h11v8h-5l-3 2.5V11h-3z"/><path class="a" d="M8 5.2v2.7M8 9.3v.1"/>',
  pc: '<rect x="2" y="2.5" width="12" height="8.5" rx="1.5"/><path d="M8 11v2.8M5.5 13.8h5"/>',
  laptop: '<rect x="3.5" y="3.5" width="9" height="6.5" rx="1.2"/><path d="M1.5 12.5h13"/>',
  handy: '<rect x="4.8" y="1.5" width="6.4" height="13" rx="1.6"/><path d="M7.3 12.3h1.4"/>',
  tablet: '<rect x="2.5" y="2" width="11" height="12" rx="1.6"/><path d="M7.2 11.8h1.6"/>'
};
const ic = (name) => `<svg class="ic ic-${name}" viewBox="0 0 16 16" aria-hidden="true">${ICON_PFAD[name]}</svg>`;
const workHtml = (id, i) => {
  const t = T[id], w = WERKE[id], open = S.open === id, ok = (w.stand === 'ok' || w.stand === 'beta') && w.laden, hat = ok || id === 'cursor';
  const post = `mailto:a.simov@outlook.de?subject=${encodeURIComponent(T.bugSubject + ': ' + t.name)}&body=${encodeURIComponent(T.bugBody)}`;
  return `<section id="${id}" class="work${seen.has(id) ? ' in' : ''}" style="--c:${C[id]};--sc:${SC[w.stand]}">
<div class="w-info">
<div class="w-top"><span class="no"><b>${no(i)}</b> / ${no(ORDER.length - 1)}</span><span class="rule"></span><span class="stat">${T.status[w.stand]}</span></div>
<h2><i>${t.name}</i></h2>
<p class="w-line">${t.line}</p>
<p class="w-plat">${GERAET[id].map(ic).join('')}<span>${t.platform}</span></p>
<div class="acts"><span class="dl" id="dl-${id}">${ok ? `<a class="cta mag" href="${esc(w.laden)}" download data-werk="${id}">${ic('laden')}${T.cta}${w.kb ? ` <small>${mb(w.kb)}</small>` : ''}</a>` : ''}</span><button class="gh more mag" type="button" data-more="${id}" aria-expanded="${open}" aria-controls="det-${id}">${ic('mehr')}<span>${open ? T.less : T.more}</span></button>${hat ? `<a class="gh more mag" href="${esc(post)}" data-bug="${id}">${ic('fehler')}${T.bug}</a>` : ''}</div>
${hat ? `<p class="w-n" id="n-${id}" hidden></p>` : ''}
<div class="det" id="det-${id}"${open ? '' : ' hidden'}>
<div class="steps"><h3>${t.stepsTitle || T.install}</h3><ol>${t.steps.map((x, k) => `<li><i>${k + 1}</i><span>${x}</span></li>`).join('')}</ol></div>
<dl>${t.facts.map((f) => `<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join('')}</dl>
</div>
</div>
<div class="w-stage">${stages[id](t)}</div>
</section>`;
};

let works = [], io = null;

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
  $('notes').querySelector('p').textContent = T.notes;
  $('footnav').setAttribute('aria-label', T.footLabel);
  $('f-contact').textContent = T.contact;
  $('f-source').textContent = T.source;
  $('f-imprint').textContent = T.imprint;
  $('f-privacy').textContent = T.privacy;

  works = ORDER.map((id) => ({ id, el: $(id), stage: $(id).querySelector('.w-stage'), rail: $('rail').querySelector(`[data-rail="${id}"]`) }));
  mqHalf = 0;
  if (io) io.disconnect();
  io = new IntersectionObserver((list) => list.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); seen.add(e.target.id); io.unobserve(e.target); } }), { threshold: 0.18 });
  works.forEach((w) => { if (!seen.has(w.id)) io.observe(w.el); });

  paintCursor(); paintWW(); paintMail(); paintShot(); bindPunktum(); paintZahlen();
  onScroll();
  if (still.matches) { drawField(0); drawPunktum(0); }
}

/* ---------- Cursor-Sets: echte Vorschau und Download je Set ---------- */

const mb = (kb) => (kb < 100 ? kb + ' KB' : (kb / 1024).toFixed(kb < 1024 ? 2 : 1).replace('.', S.lang === 'de' ? ',' : '.') + ' MB');
function paintCursor() {
  const t = T.cursor, c = CSETS.find((x) => x.id === S.cset) || CSETS[0];
  /* Übersicht: obere Hälfte heller, untere dunkler Grund. Die Animation steht als eigene kleine Kachel daneben. */
  $('cs-view').innerHTML = `<img class="cs-png" src="cursor/vorschau/${c.id}.png" alt="${esc(c.name + ': ' + t.pngAlt)}" width="1008" height="528" loading="lazy">`;
  $('cs-anim').style.background = c.bg;
  $('cs-anim').innerHTML = `<img class="cs-gif" src="cursor/vorschau/${c.id}.gif" alt="${esc(c.name + ': ' + t.gifAlt)}" width="512" height="128" loading="lazy">`;
  $('cs-text').innerHTML = `<b>${c.name}</b> ${S.lang === 'de' ? c.de : c.en} <span>${t.fits}: ${S.lang === 'de' ? c.fit : FIT_EN[c.fit]}.</span>`;
  $('cs-sets').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cset === c.id)));
  $('dl-cursor').innerHTML = `<a class="cta mag" href="cursor/downloads/cursor-${c.id}.zip" download data-werk="cursor-${c.id}">${ic('laden')}${T.cta} · ${c.name} <small>${mb(c.kb)}</small></a><a class="gh more alt mag" href="cursor/downloads/cursor-alle.zip" download data-werk="cursor-alle">${ic('laden')}${t.all} <small>${mb(CALL_KB)}</small></a>`;
}

/* ---------- Würfelwerk: echte Bilder der Leiste ---------- */

function paintWW() {
  const img = $('ww-img'), v = WVIEWS.indexOf(S.wview), d = WDESIGNS.find((x) => x[0] === S.wview);
  if (v < 0 && !d) { S.wview = WVIEWS[0]; return paintWW(); }
  img.src = `wuerfelwerk/bilder/${S.wview}.webp`; img.alt = d ? `${T.dice.designAlt} ${d[1]}` : `${T.dice.viewAlt}: ${T.dice.views[v]}`;
  img.parentNode.classList.toggle('one', !!d);
  document.querySelectorAll('#ww-pick button, #ww-designs button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.wview === S.wview)));
}

/* ---------- Morse ---------- */

/* Morse: Beispielansicht im Stil des Entwurfs. Alle Namen, Adressen und Inhalte sind erfunden. */
const MK = { g: ['#a8e6b4', '#1f7a3a'], b: ['#b9cdf5', '#2f4fa8'], l: ['#cdbff5', '#5b3fb8'], s: ['#f2d39b', '#8a5a0b'], y: ['#f5e39a', '#7a6400'] };
const MAILS = [
  { ini: 'MV', k: 'g', von: 'Marlene Voss', adr: 'm.voss@cafe-lindenhof.example', betreff: 'Angebot Siebträger: zwei Rückfragen', zeit: '09:42', rolle: 'Kunde', wer: 'Café Lindenhof', stand: 'Angebot offen · 2 Siebträger', tag: 'Angebot',
    weg: ['Angebot gesendet', 'Rückfragen', 'Antwort offen'], anh: ['Aufstellplan.pdf', 'Strom.pdf'],
    text: ['Hallo Jona,', 'vielen Dank für das Angebot, das passt für uns grundsätzlich sehr gut. Schaffen Sie die Lieferung bis Ende Januar? Und ist die Einweisung für unser Team im Preis enthalten?', 'Viele Grüße, Marlene Voss'] },
  { ini: 'TR', k: 'b', von: 'Tobias Reuter', adr: 't.reuter@hotel-kranichsee.example', betreff: 'Wartungstermin im Januar', zeit: '09:10', rolle: 'Kunde', wer: 'Hotel Kranichsee', stand: 'Wartung · 2 Maschinen', tag: 'Termin',
    weg: ['Anfrage', 'Antwort offen'], anh: [],
    text: ['Hallo Jona,', 'unsere beiden Maschinen wären im Januar wieder fällig. Passt Ihnen die zweite Woche, am liebsten vormittags? Die Mühle an der Bar mahlt außerdem etwas ungleichmäßig.', 'Beste Grüße, Tobias Reuter'] },
  { ini: 'IS', k: 's', von: 'Ines Sonnleitner', adr: 'ines@baeckerei-sonnleitner.example', betreff: 'Nachbestellung Hausmischung, 12 kg', zeit: '08:51', pille: 'Bis Freitag', rolle: 'Kunde', wer: 'Bäckerei Sonnleitner', stand: 'Lieferung wöchentlich', tag: 'Bestellung',
    weg: ['Bestellung', 'Antwort offen'], anh: [],
    text: ['Guten Morgen,', 'wir brauchen wieder 12 kg Hausmischung, gern wie immer in 1-kg-Beuteln. Wenn es bis Freitag klappt, wäre das super, am Wochenende ist bei uns Markt.', 'Danke und liebe Grüße, Ines'] },
  { ini: 'RD', k: 'y', von: 'Rösterei Dreiklang', adr: 'buchhaltung@roesterei-dreiklang.example', betreff: 'Rechnung RE-4410, Abbuchung am 29.12.', zeit: '08:40', rolle: 'Lieferant', wer: 'Rösterei Dreiklang', stand: 'Abbuchung am 29.12.', tag: 'Rechnung',
    weg: ['Rechnung', 'Abbuchung offen'], anh: ['RE-4410.pdf'],
    text: ['Guten Tag,', 'anbei erhalten Sie die Rechnung RE-4410 zur Lieferung vom 18.12. Den Betrag buchen wir am 29.12. von Ihrem Konto ab.', 'Freundliche Grüße, Rösterei Dreiklang'] },
  { ini: 'PF', k: 'l', von: 'Paketdienst Flinkweg', adr: 'service@flinkweg.example', betreff: 'Sendung 4471 ist unterwegs', zeit: '08:30', rolle: 'Versand', wer: 'Paketdienst Flinkweg', stand: 'Sendung 4471 · unterwegs', tag: 'Sendung',
    weg: ['Abgeholt', 'Unterwegs', 'Zustellung morgen'], anh: [],
    text: ['Guten Tag,', 'Ihre Sendung 4471 ist unterwegs und wird voraussichtlich morgen zugestellt. Empfänger ist der Hofladen Wiesengrund.', 'Ihr Paketdienst Flinkweg'] },
  { ini: 'SA', k: 's', von: 'Steuerbüro Ahrens', adr: 'kanzlei@steuerbuero-ahrens.example', betreff: 'Belege November: zwei fehlen noch', zeit: 'Gestern', pille: 'Dringend', rolle: 'Büro', wer: 'Steuerbüro Ahrens', stand: 'Belege November', tag: 'Belege',
    weg: ['Nachfrage', 'Antwort offen'], anh: [],
    text: ['Hallo Jona,', 'für den November fehlen uns noch zwei Belege: die Tankquittung vom 14.11. und die Rechnung der Druckerei. Könnten Sie beide bis Montag nachreichen?', 'Viele Grüße, Steuerbüro Ahrens'] }
];
const mcGelesen = new Set([0, 4]);
function paintMail(wechsel) {
  const list = $('mc-list'), read = $('mc-read'); if (!list) return;
  const m = MAILS[S.mail] || MAILS[0], far = (k) => `--k:${MK[k][0]};--kd:${MK[k][1]}`;
  list.innerHTML = MAILS.map((x, i) => `<button class="mc-row${mcGelesen.has(i) ? '' : ' neu'}" type="button" data-mail="${i}" aria-pressed="${i === S.mail}"><span class="mc-av" style="${far(x.k)}">${x.ini}</span><span class="mc-tx"><b>${esc(x.von)}</b><span>${esc(x.betreff)}</span></span><span class="mc-me">${x.pille ? `<em>${x.pille}</em>` : ''}<time>${x.zeit}</time></span></button>`).join('');
  $('mc-zahl').textContent = MAILS.length - mcGelesen.size || '';
  read.innerHTML = `<div class="mc-kunde"><small>${m.rolle}</small><b>${esc(m.wer)}</b><span>${esc(m.stand)}</span></div>
<div class="mc-mail${wechsel ? ' sw' : ''}"><span class="mc-tag">${m.tag}</span><h3>${esc(m.betreff)}</h3>
<div class="mc-from"><span class="mc-av" style="${far(m.k)}">${m.ini}</span><b>${esc(m.von)}</b><span>${m.adr}</span><time>${m.zeit}</time></div>
<div class="mc-way">${m.weg.map((w, i) => `<span${i === m.weg.length - 1 ? ' class="o"' : ''}><i></i>${esc(w)}</span>`).join('')}</div>
<div class="mc-sheet">${m.text.map((x) => `<p>${esc(x)}</p>`).join('')}</div>
${m.anh.length ? `<div class="mc-att">${m.anh.map((a) => `<span><i>PDF</i>${a}</span>`).join('')}</div>` : ''}
<div class="mc-acts" aria-hidden="true"><span class="rep">Antworten</span><span>Mit Claude besprechen</span></div></div>`;
}

/* ---------- Dashboard: echte Ansichten mit Beispieldaten ---------- */

function paintShot() {
  const img = $('shot'); let p = PICS.findIndex((x) => x[0] === S.shot), k = SHOTS.findIndex((x) => x[0] === S.shot);
  if (p < 0 && k < 0) { S.shot = PICS[0][0]; p = 0; }
  const art = p >= 0 ? PICS[p][1] : SHOTS[k][1];
  img.className = art;
  img.src = p >= 0 ? `dashboard/bilder/${S.shot}.webp` : `dashboard/screenshots/${S.shot}.webp`;
  img.alt = p >= 0 ? `Zuhause Dots: ${T.dash.pics[p]}` : `${T.dash.shots[k]}: ${T.dash.shotAlt}`;
  document.querySelectorAll('#pic-pick button, #shot-pick button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.shot === S.shot)));
}

/* ---------- Besucherzählung mit GoatCounter ----------
   Ohne Cookies. Das Zählskript (count.js) liegt im Projekt und zählt die Seitenaufrufe selbst;
   hier kommen nur die Klicks auf „Laden" dazu. Eingebunden wird es in index.html. */

function zaehle(pfad, titel) {
  if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: pfad, title: titel, event: true });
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
      $('det-' + id).hidden = !on; btn.setAttribute('aria-expanded', String(on)); btn.querySelector('span').textContent = on ? T.less : T.more;
    });
    return;
  }
  if (d.cset) { S.cset = d.cset; paintCursor(); return; }
  if (d.shot) { S.shot = d.shot; paintShot(); return; }
  if (d.wview) { S.wview = d.wview; paintWW(); return; }
  if (d.pkv) { S.pkv = d.pkv; paintPunktum(); return; }
  if (d.mail) { S.mail = +d.mail; mcGelesen.add(S.mail); paintMail(true); return; }
});

document.addEventListener('click', (e) => {
  const a = e.target.closest('a[data-werk]'); if (!a) return;
  const werk = a.dataset.werk, gruppe = werk.split('-')[0];
  zaehle('download-' + werk, 'Download ' + werk);
  if (gruppe !== werk) zaehle('download-' + gruppe, 'Download ' + gruppe); // Summe je Werk, z. B. alle Cursor-Sets
});

/* Zahl der Downloads je Werk, aus der öffentlichen Zählung von GoatCounter. Fehlt die Antwort, steht nichts da. */
const ZAHL = {};
function paintZahlen() {
  ORDER.forEach((id) => {
    const el = $('n-' + id), n = ZAHL[id]; if (!el) return;
    el.hidden = !(n > 0); if (n > 0) el.textContent = n.toLocaleString(S.lang === 'de' ? 'de-DE' : 'en-GB') + ' ' + T.loads[n === 1 ? 0 : 1];
  });
}
function ladeZahlen() {
  if (!window.fetch) return;
  ORDER.forEach((id) => {
    if (!$('n-' + id)) return;
    /* GoatCounter lässt Browser die Antwort stundenlang aufheben. Der Zusatz holt alle zehn Minuten eine frische Zahl. */
    fetch('https://stashlab.goatcounter.com/counter/' + encodeURIComponent('download-' + id) + '.json?t=' + Math.floor(Date.now() / 600000))
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => { const n = j ? parseInt(String(j.count).replace(/\D/g, ''), 10) : 0; if (n > 0) { ZAHL[id] = n; paintZahlen(); } })
      .catch(() => {});
  });
}

/* ---------- Punktfeld im Kopf: gebaut wie das Wallpaper Punktum ----------
   Gleiches Raster, gleiche Formeln: Die Punkte wogen, weichen der Maus aus, leuchten in ihrer Nähe
   und federn zurück. Ein Klick schickt eine Welle durchs Feld. Unter der Werkliste treten sie zurück. */

const hero = $('top'), field = $('field');
const PF = { abstand: 12, radius: 1.2, deck: 0.2, wogen: 0.13, reichweite: 150, kraft: 0.6, feder: 0.02 + 0.45 * 0.14 };
const STUFEN = 14;
let heroOn = true;

/* Ein Feld auf einer Leinwand. host: Fläche für Maus und Klick. zone(): Rechteck, unter dem die Punkte zurücktreten. */
const zufall = (n) => { const v = Math.sin(n * 12.9898 + 4.1414) * 43758.5453; return v - Math.floor(v); };
function makeField(cv, host, zone, look) {
  let mouse = null, rings = [], mausAnteil = 0, mausOrt = { x: -9999, y: -9999 }, F = null;
  host.addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; const b = cv.getBoundingClientRect(); mouse = { x: e.clientX - b.left, y: e.clientY - b.top }; });
  host.addEventListener('pointerleave', () => { mouse = null; });
  host.addEventListener('pointerdown', (e) => { const b = cv.getBoundingClientRect(); ring(e.clientX - b.left, e.clientY - b.top); });
  function ring(x, y) { rings.push({ x, y, t: performance.now() }); if (rings.length > 5) rings.shift(); }
  function lay(w, h, P, key) {
    const a = P.abstand, cols = Math.floor(w / a) + 1, rows = Math.floor(h / a) + 1, n = cols * rows;
    const sx = (w - (cols - 1) * a) / 2 - (P.versetzt ? a / 4 : 0), sy0 = (h - (rows - 1) * a) / 2;
    F = { n, w, h, key, cols, hx: new Float32Array(n), hy: new Float32Array(n), x: new Float32Array(n), y: new Float32Array(n), vx: new Float32Array(n), vy: new Float32Array(n) };
    let i = 0;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { F.hx[i] = F.x[i] = sx + c * a + (P.versetzt && r % 2 ? a / 2 : 0); F.hy[i] = F.y[i] = sy0 + r * a; i++; }
    /* Regen: je Spalte Tempo, Dauer, Versatz und Vorlauf, wie im Wallpaper */
    F.regen = Array.from({ length: cols }, (_, c) => [26 + 26 * zufall(c * 1.7 + 3), 9 * (0.75 + 0.5 * zufall(c * 2.3 + 11)), zufall(c * 3.1 + 5), 8 * zufall(c * 0.7 + 1)]);
  }
  function draw(ms, dtMs) {
    const b = cv.getBoundingClientRect(); if (!b.width) return;
    const d = Math.min(2, window.devicePixelRatio || 1), W = Math.round(b.width * d), H = Math.round(b.height * d);
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    const P = look ? look() : PF, key = P.abstand + '|' + !!P.versetzt, farbe = P.farbe || '#f1f1f1';
    if (!F || F.w !== b.width || F.h !== b.height || F.key !== key) lay(b.width, b.height, P, key);
    const cx = cv.getContext('2d'); cx.setTransform(d, 0, 0, d, 0, 0); cx.clearRect(0, 0, b.width, b.height);
    cx.fillStyle = farbe;

    const ruhig = still.matches, t = ms / 1000, dt = Math.min(2.5, Math.max(0.05, (dtMs || 16.7) / 16.7)), now = performance.now();
    mausAnteil += ((mouse ? 1 : 0) - mausAnteil) * (1 - Math.pow(0.86, dt)); if (!mouse && mausAnteil < 0.01) mausAnteil = 0;
    if (mouse) mausOrt = mouse;
    const mx = mausOrt.x, my = mausOrt.y, anteil = ruhig ? 0 : mausAnteil;
    const R = P.reichweite, R2 = R * R, ausschlag = P.kraft * R * 0.5, bremse = Math.pow(0.82, dt), feder = P.feder;
    const art = ruhig ? 'klar' : (P.wetter || 'klar'), wirbel = P.modus === 'wirbel', cols = F.cols, regen = F.regen, himmel = [];
    rings = rings.filter((r) => Math.exp(-(now - r.t) / 1000 * 0.9) >= 0.04);
    const fr = ruhig ? [] : rings.map((r) => { const alter = (now - r.t) / 1000; return [r.x, r.y, alter * 520, Math.exp(-alter * 0.9)]; });

    let zx0 = 0, zy0 = 0, zx1 = -1, zy1 = -1;
    const z = zone ? zone() : null; if (z && z.width) { zx0 = z.left - b.left - 14; zy0 = z.top - b.top - 8; zx1 = z.right - b.left + 14; zy1 = z.bottom - b.top + 8; }

    const { n, hx, hy, x, y, vx, vy } = F, eimer = Array.from({ length: STUFEN + 1 }, () => []), wach = [];
    for (let i = 0; i < n; i++) {
      const ax = hx[i], ay = hy[i];
      let tx = ax, ty = ay, glanz = 0, welle = 0, px = ax, py = ay;
      if (anteil > 0.01) {
        const dx = ax - mx, dy = ay - my, d2 = dx * dx + dy * dy;
        if (d2 < R2) { const dd = Math.max(0.001, Math.sqrt(d2)), nah = 1 - dd / R, weg = ausschlag * nah * nah * anteil, ux = dx / dd, uy = dy / dd; if (wirbel) { tx += -uy * weg + ux * weg * 0.25; ty += ux * weg + uy * weg * 0.25; } else { tx += ux * weg; ty += uy * weg; } glanz = 0.8 * nah * anteil; }
      }
      const bewegt = tx !== ax || ty !== ay || vx[i] !== 0 || vy[i] !== 0 || x[i] !== ax || y[i] !== ay;
      if (bewegt || fr.length) {
        let X = x[i], Y = y[i], VX = vx[i], VY = vy[i];
        for (let k = 0; k < fr.length; k++) {
          const g = fr[k], dx = X - g[0], dy = Y - g[1], dd = Math.max(0.001, Math.sqrt(dx * dx + dy * dy)), ab = dd - g[2];
          if (ab > -90 && ab < 90) { const q = ab / 36, st = Math.exp(-q * q) * g[3]; VX += dx / dd * st * 1.3 * dt; VY += dy / dd * st * 1.3 * dt; if (st > welle) welle = st; }
        }
        VX = (VX + (tx - X) * feder * dt) * bremse; VY = (VY + (ty - Y) * feder * dt) * bremse; X += VX * dt; Y += VY * dt;
        if (Math.abs(VX) + Math.abs(VY) < 0.003 && Math.abs(X - ax) + Math.abs(Y - ay) < 0.03 && glanz < 0.004 && welle < 0.004) { X = ax; Y = ay; VX = 0; VY = 0; }
        x[i] = X; y[i] = Y; vx[i] = VX; vy[i] = VY; px = X; py = Y;
      }
      let deck = P.deck + (ruhig ? 0 : P.wogen * (Math.sin(t * 0.9 + ax / 60 + ay / 38) + Math.sin(t * 0.6 - ax / 88 + ay / 70)) * 0.5), hell = 0;
      if (art === 'nacht') {
        deck *= 0.7;
        const takt = t / 4 + zufall(i * 0.37 + 1), runde = Math.floor(takt);
        if (zufall(i * 1.13 + runde * 7.31) < 0.06) { const seit = (takt - runde) * 4 - 2 * zufall(i * 0.91 + runde * 3.17); if (seit > 0) hell = (0.45 + 0.45 * zufall(i * 2.71 + runde)) * Math.exp(-2.14 * seit); }
      } else if (art === 'wind') {
        const boe = Math.sin(ax * 0.006 - t * 1.6 + ay * 0.002); if (boe > 0) deck += 0.14 * boe * boe * boe;
        const lauf = ay * 0.013 + t * 1.1 + 1.7 * Math.sin(ax * 0.006 - t * 0.5); px += 6 * Math.sin(lauf); py += 2 * Math.cos(lauf * 0.7);
      } else if (art === 'regen') {
        const g = regen[i % cols], reihe = (i / cols) | 0, lokal = ((t / g[1] + g[2]) % 1) * g[1], kopf = lokal * g[0] - g[3];
        if (kopf >= reihe) hell = 0.62 * Math.exp(-7.67 * (kopf - reihe) / g[0]);
      }
      if (deck < 0) deck = 0;
      if (zx1 > zx0) {
        const ox = Math.max(zx0 - ax, ax - zx1, 0), oy = Math.max(zy0 - ay, ay - zy1, 0), weg = Math.sqrt(ox * ox + oy * oy);
        if (weg < 46) { const f = 0.28 + 0.72 * weg / 46; deck *= f; glanz *= f * f; }
      }
      if (hell > 0.05 && welle <= 0.04) himmel.push(px, py, hell);
      else if (glanz > 0.03 || welle > 0.04) wach.push(px, py, glanz, welle, deck);
      else eimer[Math.max(0, Math.min(STUFEN, Math.round(deck * STUFEN / 0.4)))].push(px, py);
    }
    const r0 = P.radius;
    for (let k = 1; k <= STUFEN; k++) {
      const e = eimer[k]; if (!e.length) continue;
      cx.globalAlpha = k * 0.4 / STUFEN; cx.beginPath();
      for (let j = 0; j < e.length; j += 2) { cx.moveTo(e[j] + r0, e[j + 1]); cx.arc(e[j], e[j + 1], r0, 0, 6.2832); }
      cx.fill();
    }
    for (let j = 0; j < wach.length; j += 5) {
      const g = wach[j + 2], w = wach[j + 3]; let a = wach[j + 4], r = r0;
      if (g > 0.03) { a = Math.min(1, a + g); r = r0 * (1 + 1.1 * g); }
      if (w > 0.04) { a = Math.max(a, 0.95 * w); r = Math.max(r, r0 * (1 + 1.25 * w)); }
      cx.fillStyle = P.welle && w * 1.4 > 0.5 ? P.welle : farbe;
      cx.globalAlpha = Math.max(0, Math.min(1, a)); cx.beginPath(); cx.arc(wach[j], wach[j + 1], r, 0, 6.2832); cx.fill();
    }
    if (himmel.length) {
      cx.fillStyle = P.wetterfarbe || farbe;
      for (let j = 0; j < himmel.length; j += 3) { const hl = himmel[j + 2]; cx.globalAlpha = hl; cx.beginPath(); cx.arc(himmel[j], himmel[j + 1], r0 * (1 + 0.7 * hl), 0, 6.2832); cx.fill(); }
    }
    cx.globalAlpha = 1;
  }
  return { draw, ring };
}
const heroField = makeField(field, hero, () => $('nav').getBoundingClientRect());
const drawField = (ms, dt) => heroField.draw(ms, dt);

/* Punktum: Vorschau wie am Mac. Feld, Kachel und Vorlagen folgen der App (Version 0.6.2);
   Abstand und Reichweite sind auf die kleine Fläche umgerechnet. Die Werte sind Beispiele, Uhr und Datum echt. */
const WELT = {
  pastell: { bg: '#050505', card: '#141414', ink: '#f1f1f1', mid: '#8b8b8b', off: '#333333', g: '#a8e6b4', b: '#b9cdf5', l: '#cdbff5', rosa: '#f2b8c6' },
  wald: { bg: '#07110a', card: '#102015', ink: '#eef7d6', mid: '#8ea28e', off: '#24402b', g: '#d4f25e', b: '#b8e0b0', l: '#c8b9bd', rosa: '#e6f3c4' }
};
const ICON = {
  klar: ['.....o.....', '.o.......o.', '...........', '....###....', '...#####...', 'o..#####..o', '...#####...', '....###....', '...........', '.o.......o.', '.....o.....'],
  nacht: ['...........', '.....###...', '....##.....', '...##......', '...##...o..', '...##......', '...###...#.', '....######.', '.....####..', '...........', '.o.........'],
  regen: ['....###....', '...#####...', '.#########.', '###########', '###########', '.#########.', '...........', '..o..o..o..', '...........', '.o..o..o...', '...........'],
  wind: ['...........', '...........', '.......##..', '.........#.', 'oooooooo#..', '...........', 'ooooooooooo', '...........', 'ooooo#.....', '......#....', '....##.....']
};
const PKV = {
  sand: { name: 'Sand', welt: 'pastell', ton: '#f2d39b', abstand: 12, radius: 1.2, versetzt: false, reichweite: 150, kraft: 0.6, rueck: 0.45, modus: 'ausweichen', wetter: 'klar', wort: 'klar', grad: '4' },
  wald: { name: 'Wald', welt: 'wald', ton: '#d4f25e', abstand: 13, radius: 1.2, versetzt: true, reichweite: 170, kraft: 0.55, rueck: 0.35, modus: 'ausweichen', wetter: 'nacht', wort: 'klare Nacht', grad: '−1' },
  regenabend: { name: 'Regenabend', welt: 'pastell', ton: '#b9cdf5', abstand: 12, radius: 1.2, versetzt: false, reichweite: 160, kraft: 0.55, rueck: 0.35, modus: 'ausweichen', wetter: 'regen', wort: 'Regen', grad: '6' },
  lebhaft: { name: 'Lebhaft', welt: 'pastell', ton: '#f2b8c6', abstand: 14, radius: 1.4, versetzt: true, reichweite: 220, kraft: 0.75, rueck: 0.8, modus: 'wirbel', wetter: 'wind', wort: 'windig', grad: '9' }
};
const PK_MASS = 0.72; // die Vorschau ist kleiner als ein Bildschirm
let pkField = null, pkLook = null, pkSek = -1, pkMin = -1, pkLast = -1;
function bindPunktum() { pkField = makeField($('pk-field'), $('pk'), null, () => pkLook); pkSek = pkMin = pkLast = -1; paintPunktum(); }
function paintPunktum() {
  const el = $('pk'); if (!el) return;
  const v = PKV[S.pkv] || PKV.sand, w = WELT[v.welt];
  pkLook = { abstand: v.abstand * PK_MASS, radius: Math.max(0.9, v.radius * 0.8), versetzt: v.versetzt, deck: 0.2, wogen: 0.13, reichweite: v.reichweite * 0.6, kraft: v.kraft, feder: 0.02 + v.rueck * 0.14,
    modus: v.modus, wetter: v.wetter, farbe: v.ton, wetterfarbe: v.wetter === 'nacht' ? w.ink : w.b, welle: v.ton === w.rosa ? w.b : w.rosa };
  const st = el.style;
  st.setProperty('--pk-bg', w.bg); st.setProperty('--pk-card', w.card); st.setProperty('--pk-ink', w.ink); st.setProperty('--pk-mid', w.mid); st.setProperty('--pk-off', w.off);
  st.setProperty('--pk-g', w.g); st.setProperty('--pk-b', w.b); st.setProperty('--pk-l', w.l); st.setProperty('--pk-ton', v.ton);
  $('pk-grad').textContent = v.grad; $('pk-wort').textContent = v.wort;
  $('pk-pick').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.pkv === S.pkv)));
  pkSek = -1; paintClock();
}
function paintClock() {
  const now = new Date(), sek = now.getSeconds(); if (sek === pkSek) return; pkSek = sek;
  if (now.getMinutes() !== pkMin) {
    pkMin = now.getMinutes();
    $('pk-time').textContent = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
    $('pk-date').textContent = now.toLocaleDateString('de-DE', { weekday: 'long' }) + ' · ' + now.toLocaleDateString('de-DE', { day: 'numeric', month: 'long' });
  }
  const v = PKV[S.pkv] || PKV.sand, t = now.getTime() / 1000;
  /* Systemlast: ruhige Beispielkurve */
  const last = Math.round(Math.max(3, 24 + 13 * Math.sin(t / 9) + 7 * Math.sin(t / 2.6)));
  if (last !== pkLast && sek % 2 === 0 || pkLast < 0) { pkLast = last; $('pk-last').textContent = last; $('pk-lastw').textContent = last < 20 ? 'ruhig' : last < 60 ? 'aktiv' : 'hoch'; }
  /* Wetter-Icon aus Punkten: die mit „o“ funkeln im Sekundentakt */
  const m = ICON[v.wetter] || ICON.klar; let svg = '';
  for (let r = 0; r < 11; r++) for (let c = 0; c < 11; c++) { const z = m[r][c]; if (z === '.') continue; svg += `<circle cx="${c + 0.5}" cy="${r + 0.5}" r=".37"${z === 'o' && (r + c % 3 + sek) % 3 === 0 ? ' opacity=".35"' : ''}/>`; }
  $('pk-icon').innerHTML = svg;
  /* Sekundenleiste: vier Reihen feiner Punkte, links gefüllt, drei Spalten Schweif */
  const cv = $('pk-sec'), b = cv.getBoundingClientRect(); if (!b.width) return;
  const d = Math.min(2, window.devicePixelRatio || 1), u = b.height / 16, W = Math.round(b.width * d), H = Math.round(b.height * d);
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  const cx = cv.getContext('2d'), cs = getComputedStyle($('pk')), ton = v.ton, aus = cs.getPropertyValue('--pk-off').trim() || '#333';
  cx.setTransform(d, 0, 0, d, 0, 0); cx.clearRect(0, 0, b.width, b.height);
  const cols = Math.floor(b.width / (4 * u)), voll = Math.round(sek / 59 * cols);
  for (let pass = 0; pass < 3; pass++) {
    cx.fillStyle = pass === 0 ? aus : ton; cx.globalAlpha = pass === 1 ? 0.5 : 1; cx.beginPath();
    for (let c = 0; c < cols; c++) {
      const art = c < voll ? 2 : c < voll + 3 ? 1 : 0; if (art !== pass) continue;
      const r = (art === 1 ? 0.7 : 0.95) * u;
      for (let z = 0; z < 4; z++) { const x = (2 + c * 4) * u, y = (2 + z * 4) * u; cx.moveTo(x + r, y); cx.arc(x, y, r, 0, 6.2832); }
    }
    cx.fill();
  }
  cx.globalAlpha = 1;
}
function drawPunktum(ms, dt) {
  const el = $('pk'); if (!el || !pkField) return;
  const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > window.innerHeight) return;
  paintClock(); pkField.draw(ms, dt);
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
    const snap = t.closest('.lang button');
    if (snap) { const r = snap.getBoundingClientRect(); tx = r.left + r.width / 2; ty = r.top + r.height / 2; cur.style.setProperty('--s', r.height + 'px'); }
    cur.classList.toggle('snap', !!snap);
    cur.classList.toggle('text', !!t.closest('input'));
    cur.classList.toggle('link', !snap && !t.closest('.idx') && !!t.closest('a,button,label'));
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

let raf = 0, last = 0;
function tick(t) {
  if (!document.hidden) {
    const dt = Math.min(100, t - (last || t)); last = t;
    if (!still.matches) {
      vel += ((sy - lastSy) - vel) * 0.2; if (Math.abs(sy - lastSy) > 0.5) mqDir = sy > lastSy ? 1 : -1; lastSy = sy;
      if (!mqHalf) mqHalf = mq.scrollWidth / 2;
      if (mqHalf) { mqX -= mqDir * (0.6 + Math.min(40, Math.abs(vel)) * 0.55) * (dt / 16.7); if (mqX <= -mqHalf) mqX += mqHalf; if (mqX > 0) mqX -= mqHalf; mq.style.transform = `translate3d(${mqX.toFixed(1)}px,0,0)`; }
      if (cur) { cx0 += (tx - cx0) * 0.24; cy0 += (ty - cy0) * 0.24; cur.style.transform = `translate3d(${cx0.toFixed(1)}px,${cy0.toFixed(1)}px,0)`; }
    }
    if (heroOn) drawField(still.matches ? 0 : t, dt);
    drawPunktum(still.matches ? 0 : t, dt);
  }
  if (!still.matches) raf = requestAnimationFrame(tick);
}
const restart = () => { cancelAnimationFrame(raf); last = 0; raf = requestAnimationFrame(tick); };
if (still.addEventListener) still.addEventListener('change', restart);
window.addEventListener('resize', () => { mqHalf = 0; onScroll(); if (still.matches) drawField(0); });

document.querySelectorAll('.hero .ch').forEach((el, i) => el.style.setProperty('--i', i));
document.querySelectorAll('.hero .mark span').forEach((el, i) => el.style.setProperty('--i', i));
build();
ladeZahlen();
restart();
const ready = () => {
  if (document.documentElement.classList.contains('ready')) return;
  document.documentElement.classList.add('ready');
  if (!still.matches) setTimeout(() => { const b = hero.getBoundingClientRect(), k = $('mark').getBoundingClientRect(); heroField.ring(k.left + k.width / 2 - b.left, k.top + k.height / 2 - b.top); }, 500);
};
if (document.fonts && document.fonts.ready) document.fonts.ready.then(ready);
setTimeout(ready, 900);
})();
