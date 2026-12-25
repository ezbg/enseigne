/* Dessine les images d'Enseigne sur un canvas : bannières et murs de boutiques. Mêmes réglages, même dessin. */
(function (root) {
  'use strict';
  const W = 1200, PAD = 72, HEIGHT = { s: 240, m: 360, l: 520 };
  const FONTS = {
    large: ['Larges', '800 expanded', 'Archivo'], normal: ['Nettes', '800', 'Archivo'], serre: ['Serrées', '800 extra-condensed', 'Archivo'], rond: ['Futur', '800', 'Unbounded'], affiche: ['Affiche', '400', 'Bebas Neue'],
    enseigne: ['Vitrine', '400', 'Bungee'], bulle: ['Bulle', '400', 'Lilita One'], tech: ['Tech', '800', 'Orbitron'], feutre: ['Feutre', '400', 'Permanent Marker'], pixel: ['Pixel', '400', 'Press Start 2P'], chic: ['Chic', '800', 'Playfair Display'],
  };
  const css = (f, s) => { const [, w, n] = FONTS[f] || FONTS.large; return `${w} ${s}px "${n}", Archivo, "Arial Black", sans-serif`; };

  function lch(hexa) {
    if (!hexa) return { h: 260, c: 0, l: .6 };
    const [r, g, b] = [1, 3, 5].map(i => { const v = parseInt(hexa.slice(i, i + 2), 16) / 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; });
    const L = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459 * b), M = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), S = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b);
    const A = 1.9779984951 * L - 2.428592205 * M + .4505937099 * S, B = .0259040371 * L + .7827717662 * M - .808675766 * S, c = Math.hypot(A, B);
    return { l: .2104542553 * L + .793617785 * M - .0040720468 * S, c: c < .012 ? 0 : c, h: c < .012 ? 260 : (Math.atan2(B, A) * 180 / Math.PI + 360) % 360 };
  }
  const hash = s => { let a = 2166136261; for (const c of String(s)) a = Math.imul(a ^ c.charCodeAt(0), 16777619); return a >>> 0; };
  const rng = s => { let a = hash(s); return () => { a = Math.imul(a ^ a >>> 15, a | 1); a ^= a + Math.imul(a ^ a >>> 7, a | 61); return ((a ^ a >>> 14) >>> 0) / 4294967296; }; };
  const alpha = (h, a) => h + Math.round(Math.max(0, Math.min(1, a)) * 255).toString(16).padStart(2, '0');
  let px; const toHex = v => { px = px || document.createElement('canvas').getContext('2d', { willReadFrequently: true }); px.clearRect(0, 0, 1, 1); px.fillStyle = v; px.fillRect(0, 0, 1, 1); return '#' + [...px.getImageData(0, 0, 1, 1).data].slice(0, 3).map(d => d.toString(16).padStart(2, '0')).join(''); };
  const from = (l, c, h) => toHex(`oklch(${l} ${c} ${h})`);

  /* Fonds. Chacun reçoit t : { x, H, R, mark, back, z (échelle), mid, own, light, title, font } */
  const DRAW = {
    faisceau({ x, H, R, mark, z, mid, own }) {
      const ox = mid ? W / 2 : 1010, oy = H + 70, g = x.createRadialGradient(ox, oy - 10, 20, ox, oy - 10, 900);
      g.addColorStop(0, mark(.62, .22, .85)); g.addColorStop(1, mark(.2, .07, 0)); x.fillStyle = g; x.fillRect(0, 0, W, H);
      x.globalCompositeOperation = own ? 'source-over' : 'lighter';
      const n = Math.round(17 / z), st = Math.PI * .9 / n;
      for (let i = 0; i < n; i++) {
        const a = Math.PI + .12 + i * st + R() * .07, w = (.025 + R() * .07) * z, far = 1500, f = x.createLinearGradient(ox, oy, ox + Math.cos(a) * 1000, oy + Math.sin(a) * 1000);
        f.addColorStop(0, mark(.75, .2, .75)); f.addColorStop(1, mark(.6, .2, own ? .12 : 0));
        x.fillStyle = f; x.beginPath(); x.moveTo(ox, oy); x.lineTo(ox + Math.cos(a - w) * far, oy + Math.sin(a - w) * far); x.lineTo(ox + Math.cos(a + w) * far, oy + Math.sin(a + w) * far); x.fill();
      }
      x.globalCompositeOperation = 'source-over'; return [.9, .62, .8];
    },
    relief({ x, H, R, mark, z, mid }) {
      const p = Array.from({ length: 6 }, () => [R() * W, R() * H, (120 + R() * 260) * z, R() * 2 - .7]); p.push([1010, H / 2 - 10, 300 * z, 1.7]); if (mid) p.push([190, H / 2 - 10, 300 * z, 1.7]);
      const f = (u, v) => p.reduce((s, [a, d, r, m]) => s + m * Math.exp(-((u - a) ** 2 + (v - d) ** 2) / (r * r)), 0), S = 8, rows = [];
      for (let j = 0; j <= H / S; j++) { rows.push([]); for (let i = 0; i <= W / S; i++) rows[j].push(f(i * S, j * S)); }
      for (let t = -1.2, q = 0; t < 3; t += .115, q++) {
        x.strokeStyle = mark(q % 4 ? .52 : .78, .2, q % 4 ? .7 : 1); x.lineWidth = q % 4 ? 2 : 3.5; x.beginPath();
        for (let j = 0; j < H / S; j++) for (let i = 0; i < W / S; i++) {
          const [a, e, d, o] = [rows[j][i], rows[j][i + 1], rows[j + 1][i + 1], rows[j + 1][i]], P = [], at = (u, v) => (t - u) / (v - u);
          if (a < t !== e < t) P.push([i + at(a, e), j]); if (e < t !== d < t) P.push([i + 1, j + at(e, d)]);
          if (o < t !== d < t) P.push([i + at(o, d), j + 1]); if (a < t !== o < t) P.push([i, j + at(a, o)]);
          for (let k = 0; k + 1 < P.length; k += 2) { x.moveTo(P[k][0] * S, P[k][1] * S); x.lineTo(P[k + 1][0] * S, P[k + 1][1] * S); }
        }
        x.stroke();
      }
      return [.96, .82, .85];
    },
    trame({ x, H, R, mark, z, mid }) {
      x.fillStyle = mark(.3, .12); const S = 24 * z, ph = R() * 6;
      for (let j = -1; j * S < H + S; j++) for (let i = 0; i * S < W + S; i++) {
        const u = i * S + (j % 2 ? S / 2 : 0), v = j * S, far = mid ? Math.abs(u - W / 2) + 380 : u, r = S * .74 * Math.max(0, Math.min(1, (far - 560) / 640 + .22 * Math.sin(v / 58 + ph) * Math.min(1, far / 900)));
        if (r > 1.2) { x.beginPath(); x.arc(u, v, r, 0, 7); x.fill(); }
      }
    },
    echo({ x, H, R, mark, z, title, font }) {
      const s = 112 * z, t = title || 'Titre'; x.font = css(font, s); x.lineWidth = 2.5; x.lineJoin = 'round'; x.textBaseline = 'alphabetic'; x.textAlign = 'left';
      const w = x.measureText(t + '  ').width || 100, step = s * .98, n = Math.ceil(H / step) + 1;
      for (let r = 0; r < n; r++) { x.strokeStyle = mark(.64, .2, .8); const o = -((r + 5) * w * .37 + R() * 90) % w - w * .2; for (let u = o; u < W; u += w) x.strokeText(t, u, (r + .72) * step); }
      return [.97, .8, .85];
    },
    degrade({ x, H, mark, back, end }) { const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, back(1)); g.addColorStop(1, end || mark(.6, .2)); x.fillStyle = g; x.fillRect(0, 0, W, H); },
    nu() {},
    aurore({ x, H, R, mark, z, end }) {
      const blob = (u, v, r, c0, c1) => { const g = x.createRadialGradient(u, v, 0, u, v, r); g.addColorStop(0, c0); g.addColorStop(1, c1); x.fillStyle = g; x.fillRect(0, 0, W, H); };
      const two = a => end && end[0] === '#' ? alpha(end, a) : mark(.7, .2, a);
      for (let i = 0; i < 6; i++) { const c = i % 2 ? two : a => mark(.62, .22, a); blob(W * (.25 + R() * .85), H * (R() * 1.3 - .15), (260 + R() * 330) * z, c(.85), c(0)); }
      return [.5, .28, .7];
    },
    grille({ x, H, mark, z }) {
      const hz = H * .46, g = x.createLinearGradient(0, hz - 90, 0, hz + 30); g.addColorStop(0, mark(.6, .2, 0)); g.addColorStop(1, mark(.7, .2, .55)); x.fillStyle = g; x.fillRect(0, hz - 90, W, 90);
      x.strokeStyle = mark(.72, .2, .9); x.lineWidth = 2; x.beginPath();
      for (let i = -30; i <= 30; i++) { x.moveTo(W / 2 + i * 34 * z, hz); x.lineTo(W / 2 + i * 260 * z, H); }
      for (let i = 0; i < 14; i++) { const v = hz + (H - hz) * (i / 13) ** (1.8); x.moveTo(0, v); x.lineTo(W, v); } x.stroke();
      return [.72, .5, .9];
    },
    orbites({ x, H, R, mark, z, mid }) {
      const cx = mid ? W / 2 : 960, cy = H / 2;
      for (let i = 1; i < 13; i++) {
        const r = i * 44 * z, a = R() * 7, len = 1.2 + R() * 3.6; x.lineWidth = i % 3 ? 2 : 7; x.strokeStyle = mark(.7, .2, i % 3 ? .4 : .95); x.beginPath(); x.arc(cx, cy, r, a, a + len); x.stroke();
        x.fillStyle = mark(.8, .18, 1); x.beginPath(); x.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, i % 3 ? 4 : 9, 0, 7); x.fill();
      }
      return [.9, .6, .75];
    },
    vagues({ x, H, R, mark, z }) {
      const p = R() * 6;
      for (let k = 0; k < 5; k++) { x.fillStyle = mark(.45 + k * .07, .2, .32 + k * .1); x.beginPath(); x.moveTo(0, H); for (let u = 0; u <= W; u += 12) x.lineTo(u, H * (.34 + k * .15) - u * .06 + Math.sin(u / (150 * z) + p + k * 1.3) * 34 * z + Math.sin(u / (63 * z) + k) * 9); x.lineTo(W, H); x.fill(); }
    },
    blocs({ x, H, R, mark, z }) {
      const S = 60 * z;
      for (let i = Math.floor(W * .5 / S); i * S < W; i++) for (let j = 0; j * S < H; j++) { const q = (i * S - W * .5) / (W * .5); if (R() < q * .95) { x.fillStyle = mark(.4 + R() * .4, .2, .25 + R() * .75); const k = R(); if (k < .5) x.fillRect(i * S, j * S, S, S); else { x.beginPath(); const [a, b] = [i * S, j * S]; if (k < .75) { x.moveTo(a, b); x.lineTo(a + S, b); x.lineTo(a, b + S); } else x.arc(a, b + S, S, -Math.PI / 2, 0), x.lineTo(a, b + S); x.fill(); } } }
    },
    eclats({ x, H, R, mark, z }) {
      for (let i = 0; i < 46 / z; i++) { const q = Math.sqrt(R()), u = W * (.3 + q * .75), v = R() * H, r = (18 + R() * 110 * q) * z, a = R() * 7; x.fillStyle = mark(.35 + R() * .5, .2, .18 + R() * .6); x.beginPath(); for (const d of [0, 2.1 + R(), 4.1 + R()]) x.lineTo(u + Math.cos(a + d) * r, v + Math.sin(a + d) * r); x.fill(); }
      return [.85, .5, .7];
    },
    pixels({ x, H, R, mark, z }) {
      const S = 20 * z; for (let i = 0; i * S < W; i++) for (let j = 0; j * S < H; j++) { const q = Math.max(0, (i * S / W - .35) / .65); if (R() < q * q * 1.1) { x.fillStyle = mark(.4 + R() * .45, .2, .35 + R() * .65); x.fillRect(i * S, j * S, S - 2, S - 2); } }
    },
  };

  /* spec : bannière du modèle. color : couleur de la carte. bare : fond seul, pour les vignettes. img : ref => image décodée. */
  function draw(spec, color, bare, img = () => null) {
    const s0 = { zoom: 100, force: 100, tsize: 100, tx: 0, ty: 0, lx: 0, ly: 0, ls: 150, stickers: [], fx: 'aucun', frame: 'aucun', round: 0, ...spec }, H = HEIGHT[spec.size] || 360;
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d'), photo = spec.motif === 'photo' && img(spec.photo);
    const motif = DRAW[spec.motif] ? spec.motif : 'nu', { h, c, l } = lch(color), mid = spec.align === 'center', clean = t => t.replace(/\[\[|\]\]/g, '').trim();
    let title = clean(spec.title), sub = clean(spec.sub); if (spec.upper) title = title.toUpperCase();
    const k = (li, ch, al = 1, dh = 0) => `oklch(${li} ${Math.min(ch, c ? Math.max(c, .1) : 0)} ${h + dh} / ${al})`;
    const flat = ['nu', 'trame', 'degrade', 'blocs', 'pixels'].includes(motif), L = Math.min(.86, Math.max(.62, l));
    // Une couleur choisie est respectée telle quelle ; sinon tout est dérivé de la carte.
    const b = spec.bg && lch(spec.bg), own = !!(spec.bg || spec.accent), light = b ? b.l > .62 : flat;
    const back = a => spec.bg ? alpha(spec.bg, a) : flat ? k(L, .3, a) : k(.24, .09, a);
    const mark = (li, ch, a = 1) => {
      if (spec.accent) { const m = lch(spec.accent), d = (li - .62) * .35; return `oklch(${Math.max(.05, Math.min(.98, m.l + d))} ${m.c} ${m.h} / ${a})`; }
      if (b) return `oklch(${light ? Math.max(.12, b.l - .34 - (li - .6) * .2) : Math.min(.95, b.l + .34 + (li - .6) * .3)} ${b.c && Math.max(b.c, .08)} ${b.h} / ${a})`;
      return flat ? k(Math.max(.2, li - .25), ch, a) : k(li, ch, a);
    };
    const end = spec.bg2 || (motif === 'degrade' ? spec.accent || (b ? b.c > .03 ? `oklch(${b.l} ${b.c} ${b.h + 65})` : null : k(L, .3, 1, 65)) : null);
    const base = () => { x.fillStyle = back(1); if (spec.bg2 && motif !== 'degrade') { const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, back(1)); g.addColorStop(1, spec.bg2); x.fillStyle = g; } x.fillRect(0, 0, W, H); };
    base();
    if (photo) {
      const r = Math.max(W / photo.width, H / photo.height) * s0.zoom / 100, w = photo.width * r, hh = photo.height * r;
      x.drawImage(photo, (W - w) / 2, (H - hh) / 2, w, hh); x.fillStyle = `rgba(0,0,0,${spec.dim / 100})`; x.fillRect(0, 0, W, H);
    } else {
      const v = DRAW[motif]({ x, H, R: rng(motif + (s0.seed || 0)), mark, back, z: s0.zoom / 100, mid, own, light, title, font: spec.font, end });
      // Voile de lisibilité derrière le texte, sauf dans les vignettes.
      if (v) { const [a, m, e] = v, g = x.createLinearGradient(0, 0, W, 0); (mid ? [[0, 0], [.22, m * .8], [.5, a], [.78, m * .8], [1, 0]] : [[0, a], [.48, m], [e, 0]]).forEach(([p, q]) => g.addColorStop(p, back(bare ? q * .3 : q))); x.fillStyle = g; x.fillRect(0, 0, W, H); }
      if (s0.force < 100) { x.globalAlpha = 1 - s0.force / 100; base(); x.globalAlpha = 1; }
    }
    const dark = !photo && light, ink = spec.ink || (dark ? (b ? `oklch(.17 ${Math.min(b.c, .05)} ${b.h})` : k(.17, .05)) : '#fff'), glow = spec.accent || (b ? mark(.72, .2) : k(.78, .2));
    cv.tones = { bg: back(1), bg2: spec.bg2 || end || back(1), accent: mark(.62, .2), ink }; cv.boxes = {};
    if (bare) return cv;

    // Logo : à gauche, à droite ou au dessus du texte.
    const logo = spec.logo && img(spec.logo), ls = logo ? s0.ls : 0, side = logo && spec.lpos !== 'haut';
    let x0 = PAD, x1 = W - PAD; if (side) spec.lpos === 'droite' ? x1 -= ls + 40 : x0 += ls + 40;
    if (!logo && !mid) x1 -= motif === 'trame' ? 300 : ['faisceau', 'relief', 'orbites'].includes(motif) ? 100 : 0;
    if (!mid) for (const s of s0.stickers) if (s.x > 760 && s.s > 90) x1 = Math.min(x1, Math.max(x0 + 380, s.x - s.s / 2 - 24));
    const max = x1 - x0, words = (title || ' ').split(/\s+/), subs = sub ? 34 : 0, topH = logo && !side ? ls + 18 : 0, tall = (n, s) => n * s * .98 + (sub ? subs + s * .2 + 12 : 0), top = spec.size === 'l' ? 210 : 150;
    const wrap = s => { x.font = css(spec.font, s); const out = ['']; for (const w of words) { const t = (out[out.length - 1] + ' ' + w).trim(); if (x.measureText(t).width <= max || !out[out.length - 1]) out[out.length - 1] = t; else out.push(w); } return out; };
    let size = top, lines; for (; size > 26; size -= 4) { lines = wrap(size); if (lines.length <= (size > top * .7 ? 1 : 2) && lines.every(t => x.measureText(t).width <= max) && tall(lines.length, size) <= H - 56 - topH) break; }
    lines = wrap(size).slice(0, 3); size *= s0.tsize / 100; x.font = css(spec.font, size);
    const lh = size * .98, hTot = tall(lines.length, size) + topH, y0 = (H - hTot) / 2, X = (mid ? (x0 + x1) / 2 : x0) + s0.tx, y = y0 + topH + size * .84 + s0.ty;
    x.textBaseline = 'alphabetic'; x.lineJoin = 'round'; x.textAlign = mid ? 'center' : 'left';
    if (logo) {
      const lx = (side ? spec.lpos === 'droite' ? W - PAD - ls / 2 : PAD + ls / 2 : mid ? W / 2 : PAD + ls / 2) + s0.lx, ly = (side ? H / 2 : y0 + ls / 2) + s0.ly, r = Math.min(ls / logo.width, ls / logo.height), fill = Math.max(ls / logo.width, ls / logo.height);
      x.save(); if (spec.lshape !== 'libre') { x.beginPath(); x.roundRect(lx - ls / 2, ly - ls / 2, ls, ls, spec.lshape === 'carre' ? ls * .22 : ls / 2); x.clip(); }
      const q = spec.lshape === 'libre' ? r : fill; x.drawImage(logo, lx - logo.width * q / 2, ly - logo.height * q / 2, logo.width * q, logo.height * q); x.restore();
      if (spec.lring && spec.lshape !== 'libre') { x.strokeStyle = glow; x.lineWidth = 7; x.beginPath(); x.roundRect(lx - ls / 2 - 9, ly - ls / 2 - 9, ls + 18, ls + 18, spec.lshape === 'carre' ? ls * .22 + 9 : ls); x.stroke(); }
      cv.boxes.logo = [lx - ls / 2, ly - ls / 2, ls, ls];
    }
    const ax = mid ? X : X - size * .04, each = fn => lines.forEach((t, i) => fn(t, ax, y + i * lh)), fx = s0.fx;
    x.fillStyle = ink; x.strokeStyle = ink; x.save();
    if (fx === 'ombre') { x.shadowColor = 'rgba(0,0,0,.6)'; x.shadowBlur = 26; x.shadowOffsetY = 9; each((t, u, v) => x.fillText(t, u, v)); }
    else if (fx === 'neon') { x.shadowColor = glow; for (const bl of [70, 34, 12]) { x.shadowBlur = bl; x.lineWidth = 3; x.strokeStyle = glow; each((t, u, v) => { x.strokeText(t, u, v); }); } x.shadowBlur = 8; each((t, u, v) => x.fillText(t, u, v)); }
    else if (fx === 'contour') { x.lineWidth = Math.max(3, size * .035); each((t, u, v) => x.strokeText(t, u, v)); }
    else if (fx === 'bloc') { const d = Math.max(5, Math.round(size * .085)); x.fillStyle = glow; for (let i = d; i > 0; i--) each((t, u, v) => x.fillText(t, u + i, v + i)); x.fillStyle = ink; each((t, u, v) => x.fillText(t, u, v)); }
    else if (fx === 'fondu') { const g = x.createLinearGradient(0, y - size * .75, 0, y + (lines.length - 1) * lh); g.addColorStop(.1, ink); g.addColorStop(1, glow); x.fillStyle = g; each((t, u, v) => x.fillText(t, u, v)); }
    else each((t, u, v) => x.fillText(t, u, v));
    x.restore();
    const wide = Math.max(60, ...lines.map(t => x.measureText(t).width));
    let wsub = 0;
    if (sub) { let s = subs * Math.min(1.25, Math.max(.8, s0.tsize / 100)); do x.font = `500 ${s}px Archivo, Arial, sans-serif`; while (x.measureText(sub).width > max + (motif === 'trame' ? 0 : 60) && --s > 16); wsub = x.measureText(sub).width; x.globalAlpha = .88; x.fillStyle = ink; x.fillText(sub, X, y + (lines.length - 1) * lh + size * .2 + 12 + subs * .9); x.globalAlpha = 1; }
    const bw = Math.max(wide, wsub); cv.boxes.text = [mid ? X - bw / 2 : X, y - size * .8, bw, hTot - topH];
    s0.stickers.forEach((s, i) => {
      const im = s.ref && img(s.ref), z = s.s; x.save(); x.translate(s.x, s.y); x.rotate(s.r * Math.PI / 180);
      if (im) { const r = z / Math.max(im.width, im.height); x.drawImage(im, -im.width * r / 2, -im.height * r / 2, im.width * r, im.height * r); } else if (s.e) { x.font = `${z * .82}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; x.fillText(s.e, 0, z * .05); }
      x.restore(); cv.boxes['s' + i] = [s.x - z / 2, s.y - z / 2, z, z];
    });
    if (s0.frame !== 'aucun') {
      x.strokeStyle = x.fillStyle = glow; x.lineWidth = 4; const o = 20, r = Math.max(0, s0.round - 14), q = 54;
      if (s0.frame === 'filet') { x.beginPath(); x.roundRect(o, o, W - o * 2, H - o * 2, r); x.stroke(); }
      if (s0.frame === 'barre') x.fillRect(0, 0, 18, H);
      if (s0.frame === 'socle') x.fillRect(0, H - 14, W, 14);
      if (s0.frame === 'coins') { x.lineWidth = 7; x.beginPath(); for (const [u, v, a, d] of [[o, o, 1, 1], [W - o, o, -1, 1], [o, H - o, 1, -1], [W - o, H - o, -1, -1]]) { x.moveTo(u + q * a, v); x.lineTo(u, v); x.lineTo(u, v + q * d); } x.stroke(); }
    }
    if (s0.round) { x.globalCompositeOperation = 'destination-in'; x.beginPath(); x.roundRect(0, 0, W, H, s0.round); x.fill(); x.globalCompositeOperation = 'source-over'; }
    return cv;
  }

  /* Badge carré : un emoji sur un halo, pour illustrer une étape à côté d'un texte. */
  function badge(spec, color) {
    const S = 340, cv = document.createElement('canvas'); cv.width = cv.height = S; const x = cv.getContext('2d'), c = lch(spec.bg || color || '#8a8b93'), q = Math.min(c.c, .2), l = Math.max(.5, Math.min(.78, c.l)), col = (li, ch, a = 1, dh = 0) => `oklch(${li} ${ch} ${c.h + dh} / ${a})`;
    let g = x.createLinearGradient(0, 0, S, S); g.addColorStop(0, col(l + .06, q)); g.addColorStop(1, col(l - .24, q * .95, 1, !c.c ? 0 : c.h > 55 && c.h < 125 ? -34 : 32)); x.fillStyle = g; x.fillRect(0, 0, S, S);
    x.lineWidth = 3; for (let i = 1; i < 7; i++) { x.strokeStyle = col(.97, q * .3, .3 - i * .038); x.beginPath(); x.arc(S * .5, S * .5, 62 + i * 34, 0, 7); x.stroke(); }
    g = x.createRadialGradient(S / 2, S * .46, 10, S / 2, S * .46, 150); g.addColorStop(0, col(.98, q * .25, .5)); g.addColorStop(1, col(.98, q * .25, 0)); x.fillStyle = g; x.fillRect(0, 0, S, S);
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; x.shadowColor = 'rgba(0,0,0,.38)'; x.shadowBlur = 24; x.shadowOffsetY = 10;
    if (spec.e) { x.font = '172px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif'; x.fillText(spec.e, S / 2, S * .53); }
    if (spec.n && !spec.e) { x.font = css('large', 190); x.fillText(spec.n, S / 2, S * .54); }
    x.shadowColor = 'transparent';
    if (spec.n && spec.e) { x.fillStyle = '#fff'; x.beginPath(); x.roundRect(20, 20, 84, 84, 42); x.fill(); x.fillStyle = col(.3, q * .7); x.font = css('large', 50); x.fillText(spec.n, 62, 66); }
    return cv;
  }

  /* Mur de boutiques : une tuile par boutique, dessinée depuis la liste. */
  /* Un logo se pose bien si on sait ce qu'il est : ses marges sont coupées, et sa plaque dépend de lui.
     Fond plein : la plaque prend sa couleur. Transparent et clair : posé direct sur le sombre. Transparent et foncé : plaque blanche. */
  const studied = new WeakMap();
  function study(im) {
    if (studied.has(im)) return studied.get(im);
    const k = Math.min(1, 700 / Math.max(im.width, im.height)), w = Math.max(1, Math.round(im.width * k)), h = Math.max(1, Math.round(im.height * k)), cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    const g = cv.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, w, h); const d = g.getImageData(0, 0, w, h).data;
    const px = (x, y) => { const o = (y * w + x) * 4; return [d[o], d[o + 1], d[o + 2], d[o + 3]]; }, far = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]);
    const C4 = [px(0, 0), px(w - 1, 0), px(0, h - 1), px(w - 1, h - 1)], solid = C4.every(c => c[3] > 240 && far(c, C4[0]) < 40), clear = C4.filter(c => c[3] < 30).length > 1;
    let x0 = w, y0 = h, x1 = -1, y1 = -1, sum = 0, n = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = px(x, y); if (c[3] < 40 || solid && far(c, C4[0]) < 36) continue; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; sum += (c[0] * .3 + c[1] * .59 + c[2] * .11) / 255; n++; }
    if (x1 < 0) { x0 = y0 = 0; x1 = w - 1; y1 = h - 1; }
    const hx = c => '#' + c.slice(0, 3).map(v => v.toString(16).padStart(2, '0')).join('');
    const r = { cv, x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1, bg: solid ? hx(C4[0]) : null, clear, light: n ? sum / n > .72 : false, photo: !solid && !clear }; studied.set(im, r); return r;
  }
  function mark(g, im, u, v, w, h, q, pad, dark) {
    const s = study(im), bare = s.clear && s.light && dark, fill = s.bg || (s.clear && s.light ? '#17181c' : '#ffffff');
    if (!bare) { g.fillStyle = fill; g.beginPath(); g.roundRect(u, v, w, h, q); g.fill(); }
    const m = bare ? 0 : s.photo ? 0 : Math.min(w, h) * pad, k = Math.min((w - m) / s.w, (h - m) / s.h), a = s.w * k, b = s.h * k;
    g.save(); g.beginPath(); g.roundRect(u, v, w, h, q); g.clip(); g.imageSmoothingQuality = 'high';
    if (k > 1 || im.width > s.cv.width) { const z = im.width / s.cv.width; g.drawImage(im, s.x * z, s.y * z, s.w * z, s.h * z, u + (w - a) / 2, v + (h - b) / 2, a, b); } else g.drawImage(s.cv, s.x, s.y, s.w, s.h, u + (w - a) / 2, v + (h - b) / 2, a, b);
    g.restore();
  }
  const EMOJI = '"Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';
  /* La vitrine : la première boutique en grand, les autres autour, le logo d'abord. */
  function windows(spec, color, image) {
    const all = spec.rows.filter(r => r.st !== 'head'), L = all.slice(0, all.length > 17 ? 16 : 17), more = all.length - L.length, n = L.length + !!more, cols = n < 4 ? 2 : n < 5 ? 3 : 4, G = 16, P = 24, tw = (W - P * 2 - G * (cols - 1)) / cols;
    const cells = [], full = new Set(); const put = (o, a, b) => { for (let r = 0; ; r++) for (let c = 0; c + a <= cols; c++) { let ok = true; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) if (full.has((r + j) * cols + c + i)) ok = false; if (!ok) continue; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) full.add((r + j) * cols + c + i); cells.push({ ...o, c, r, a, b }); return; } };
    L.forEach((r, i) => i ? put({ s: r }, 1, 1) : put({ s: r, big: true }, 2, cols === 2 ? 1 : 2)); if (more) put({ more }, 1, 1);
    const rowsN = Math.max(...cells.map(c => c.r + c.b)), end = cells[cells.length - 1]; if (!end.big) while (end.c + end.a < cols && !full.has(end.r * cols + end.c + end.a)) end.a++;
    const th = Math.min([0, 0, 380, 270, 244][cols], Math.floor((880 - P * 2 - (rowsN - 1) * G) / rowsN)); // Discord coupe une image plus haute
    const cv = document.createElement('canvas'); cv.width = W; cv.height = P * 2 + rowsN * th + (rowsN - 1) * G; const x = cv.getContext('2d'), acc = spec.accent || color || '#8a8b93', A = lch(acc), bg = spec.bg || from(.17, Math.min(A.c * .35, .05), A.h), B = lch(bg), dark = B.l < .62, ink = spec.ink || (dark ? '#ffffff' : from(.18, Math.min(B.c, .04), B.h)), top = dark ? from(B.l + .13, Math.min(B.c * 1.3 + .015, .09), B.h) : from(Math.min(1, B.l + .05), B.c, B.h), low = dark ? from(B.l + .035, B.c, B.h) : from(B.l - .05, B.c, B.h);
    x.fillStyle = bg; x.fillRect(0, 0, W, cv.height);
    const fit = (t, f, s, w) => { do x.font = f(s); while (x.measureText(t).width > w && --s > 13); };
    for (const { s: r, big, more: m, c, r: rr, a: sx, b: sy } of cells) {
      const u = P + c * (tw + G), v = P + rr * (th + G), w = tw * sx + G * (sx - 1), h = th * sy + G * (sy - 1), q = big ? 34 : 26, off = r && r.st === 'pause';
      x.globalAlpha = off ? .5 : 1; let g = x.createLinearGradient(u, v, u + w * .3, v + h); g.addColorStop(0, top); g.addColorStop(1, low); x.fillStyle = g; x.beginPath(); x.roundRect(u, v, w, h, q); x.fill();
      x.save(); x.clip(); g = x.createRadialGradient(u + w * .85, v, 0, u + w * .85, v, w * .8); g.addColorStop(0, acc + '4d'); g.addColorStop(1, acc + '00'); x.fillStyle = g; x.fillRect(u, v, w, h); x.restore();
      g = x.createLinearGradient(u, v, u + w, v + h); g.addColorStop(0, acc); g.addColorStop(.45, acc + '30'); g.addColorStop(1, acc + '70'); x.strokeStyle = g; x.lineWidth = big ? 4 : 2.5; x.beginPath(); x.roundRect(u, v, w, h, q); x.stroke();
      x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = ink;
      if (m) { x.font = css(spec.font, 54); x.fillText(`+ ${m}`, u + w / 2, v + h / 2); continue; }
      const deal = r.deal.trim() || (off ? 'En pause' : ''), pad = big ? 24 : 12, foot = big ? (deal ? 134 : 88) : deal ? 84 : 54, bw = w - pad * 2, bh = h - pad - foot, im = r.pic && image(r.pic), name = r.name.trim() || '?';
      if (im) { const s = study(im), lone = s.clear && s.light && dark, ww = sx > 1 && !big ? Math.min(bw, bh * 2.4) : bw; mark(x, im, u + (w - ww) / 2 + (lone ? ww * .1 : 0), v + pad + (lone ? bh * .1 : 0), ww * (lone ? .8 : 1), bh * (lone ? .8 : 1), big ? 26 : 18, .3, dark); }
      else if (r.icon) { x.font = `${big ? 210 : 100}px ${EMOJI}`; x.fillText(r.icon, u + w / 2, v + pad + bh / 2 + 6); }
      const ny = im || r.icon ? v + h - foot + (big ? 42 : 26) : v + h / 2 - (deal ? 20 : 0); x.fillStyle = ink; fit(name, s => css(spec.font, s), big ? 58 : 36, w - pad * 2); x.fillText(name, u + w / 2, ny);
      if (deal) { fit(deal, s => `700 ${s}px Archivo, Arial, sans-serif`, big ? 42 : 29, w - pad * 2); x.fillStyle = off ? ink : dark && A.l < .6 ? from(.74, Math.max(A.c, .08), A.h) : acc; x.fillText(deal, u + w / 2, ny + (big ? 54 : 37)); }
      if (r.st === 'new') { x.font = '700 20px Archivo, Arial, sans-serif'; const lw = x.measureText('Nouveau').width + 24; x.fillStyle = acc; x.beginPath(); x.roundRect(u + 10, v + 10, lw, 34, 10); x.fill(); x.fillStyle = A.l > .62 ? '#101114' : '#ffffff'; x.fillText('Nouveau', u + 10 + lw / 2, v + 28); }
    }
    x.globalAlpha = 1; return cv;
  }
  function wall(spec, color, image = () => null) {
    if (spec.layout === 'vitrine') return windows(spec, color, image);
    // Les titres de la liste deviennent des rayons ; au delà de 24 boutiques, une tuile « + N » résume le reste.
    const total = spec.rows.filter(r => r.st !== 'head').length, cap = total > 24 ? 23 : 24, cols = total <= 4 ? 2 : total <= 9 && total !== 8 ? 3 : 4, G = 16, P = 28, HD = 62, plain = spec.rows.every(r => r.st === 'head' || r.st === 'ok' && !r.deal.trim()), tall = plain && spec.rows.some(r => r.icon || r.pic), th = tall ? 196 : plain ? 104 : cols === 2 ? 170 : 148, ny = plain ? .52 : .34, tw = (W - P * 2 - G * (cols - 1)) / cols;
    // Des rayons presque vides font des trous : sous 2,5 boutiques par titre, l'ordre et les icônes suffisent.
    const aisles = spec.rows.filter(r => r.st === 'head').length * 2.5 <= total; const cells = []; let cx = 0, cy = P, used = 0; const line = () => { if (cx) { cx = 0; cy += th + G; } };
    const put = o => { cells.push({ ...o, u: P + cx * (tw + G), v: cy }); if (++cx === cols) line(); };
    spec.rows.forEach((r, i) => { if (used >= cap) return; if (r.st === 'head') { const nx = spec.rows[i + 1]; if (aisles && nx && nx.st !== 'head' && r.name.trim()) { line(); cells.push({ head: r.name.trim(), u: P, v: cy }); cy += HD; } } else { used++; put({ r }); } });
    if (total > cap) put({ more: total - cap }); line();
    const plate = (g, im, u, v, w, h, q) => mark(g, im, u, v, w, h, q, .3);
    const cv = document.createElement('canvas'); cv.width = W; cv.height = Math.max(th, cy - G + P); const x = cv.getContext('2d'), a = spec.accent || color || '#8a8b93', A = lch(a);
    const bg = spec.bg || from(.21, Math.min(A.c * .3, .05), A.h), B = lch(bg), lt = B.l > .62, ink = spec.ink || (lt ? from(.18, Math.min(B.c, .04), B.h) : '#ffffff'), tile = lt ? from(Math.max(0, B.l - .06), B.c, B.h) : from(B.l + .075, B.c, B.h);
    x.fillStyle = bg; x.fillRect(0, 0, W, cv.height);
    const fit = (t, f, s, w) => { do x.font = f(s); while (x.measureText(t).width > w && --s > 13); };
    cells.forEach(({ r, head, more, u, v }) => {
      if (head) { x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillStyle = ink; fit(head, s => css(spec.font, s), 32, W - P * 2); x.fillText(head, u + 4, v + 26); return; }
      if (more) { x.fillStyle = a; x.beginPath(); x.roundRect(u, v, tw, th, 20); x.fill(); x.fillStyle = A.l > .62 ? '#101114' : '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = css(spec.font, 40); x.fillText(`+ ${more}`, u + tw / 2, v + th / 2); return; }
      if (tall) { // sans réduction à afficher, le pictogramme prend toute la place
        x.fillStyle = tile; x.beginPath(); x.roundRect(u, v, tw, th, 24); x.fill(); x.textAlign = 'center'; x.textBaseline = 'middle';
        const n = r.name.trim() || '?', im = r.pic && image(r.pic); if (im) plate(x, im, u + tw / 2 - 80, v + 18, 160, 104, 18); else if (r.icon) { x.font = '84px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif'; x.fillStyle = '#fff'; x.fillText(r.icon, u + tw / 2, v + 74); }
        x.fillStyle = ink; fit(n, s => css(spec.font, s), 36, tw - 32); x.fillText(n, u + tw / 2, v + (im || r.icon ? 156 : th / 2)); return;
      }
      const off = r.st === 'pause', name = r.name.trim() || '?', deal = r.deal.trim() || (off ? 'En pause' : ''), im = r.pic && image(r.pic), ic = im ? 66 : r.icon ? 54 : 0;
      x.globalAlpha = off ? .5 : 1; x.fillStyle = tile; x.beginPath(); x.roundRect(u, v, tw, th, 20); x.fill();
      if (r.st === 'new') { x.strokeStyle = a; x.lineWidth = 4; x.stroke(); }
      x.textAlign = 'left'; x.textBaseline = 'middle';
      if (im) plate(x, im, u + 16, v + th * ny - 28, 56, 56, 12); else if (ic) { x.font = '36px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif'; x.fillStyle = '#fff'; x.fillText(r.icon, u + 20, v + th * ny); }
      x.fillStyle = ink; fit(name, s => css(spec.font, s), cols === 2 ? 46 : plain ? 38 : 34, tw - 40 - ic); x.fillText(name, u + 20 + ic, v + th * ny);
      if (deal) { fit(deal, s => `700 ${s}px Archivo, Arial, sans-serif`, cols === 2 ? 32 : 26, tw - 72); const w = x.measureText(deal).width + 32, hh = cols === 2 ? 52 : 44; x.fillStyle = off ? ink : a; x.beginPath(); x.roundRect(u + 18, v + th - hh - 18, w, hh, hh / 2); x.fill(); x.fillStyle = off ? tile : A.l > .62 ? '#101114' : '#ffffff'; x.fillText(deal, u + 34, v + th - 18 - hh / 2 + 2); }
      if (r.st === 'new') { x.font = '700 18px Archivo, Arial'; x.fillStyle = ink; x.textAlign = 'right'; x.fillText('Nouveau', u + tw - 20, v + th - 40); }
      x.globalAlpha = 1;
    });
    return cv;
  }

  function tones(spec, color, img) { const t = draw(spec, color, true, img).tones; return Object.fromEntries(Object.entries(t).map(([n, v]) => [n, toHex(v)])); }

  /* Couleurs principales d'une image, de la plus marquante à la moins marquante. */
  function palette(image) {
    const S = 64, cv = document.createElement('canvas'); cv.width = cv.height = S; const x = cv.getContext('2d', { willReadFrequently: true }); x.drawImage(image, 0, 0, S, S);
    const d = x.getImageData(0, 0, S, S).data, bins = new Map(); let gray = 0, light = 0, tot = 0;
    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3] < 128) continue; tot++;
      const p = lch('#' + [d[i], d[i + 1], d[i + 2]].map(v => v.toString(16).padStart(2, '0')).join('')); if (p.c < .045 || p.l < .15 || p.l > .97) { gray++; light += p.l; continue; }
      const k = Math.round(p.h / 24) % 15, b = bins.get(k) || { w: 0, l: 0, c: 0, s: 0, q: 0 }, w = p.c * (1 - Math.abs(p.l - .62) * .8); b.w += w; b.l += p.l * w; b.c += p.c * w; b.s += Math.sin(p.h * Math.PI / 180) * w; b.q += Math.cos(p.h * Math.PI / 180) * w; bins.set(k, b);
    }
    const best = [...bins.values()].filter(b => b.w > tot * .0012).sort((a, b) => b.w - a.w).map(b => ({ l: b.l / b.w, c: b.c / b.w, h: (Math.atan2(b.s, b.q) * 180 / Math.PI + 360) % 360 })), out = [];
    for (const p of best) if (out.every(o => Math.min(Math.abs(o.h - p.h), 360 - Math.abs(o.h - p.h)) > 26)) out.push(p);
    const col = out.slice(0, 4).map(p => from(Math.max(.5, Math.min(.86, p.l)), Math.max(p.c, .09), p.h));
    return col.length ? col : [light / Math.max(1, gray) > .5 ? '#e8eaed' : '#8a8f98'];
  }

  /* Directions artistiques prêtes, construites depuis une ou deux couleurs. */
  function looks(colors) {
    const c1 = colors[0] || '#5865f2', A = lch(c1), c2 = colors[1] || (A.c ? from(Math.min(.82, A.l + .08), Math.max(A.c, .12), A.h + 48) : '#5b8cff'), dk = from(.17, Math.min(A.c * .35, .05), A.h), pale = from(.96, Math.min(A.c * .1, .015), A.h), B0 = { bg2: null, ink: null, fx: 'aucun', frame: 'aucun', upper: false, align: 'left', round: 28, force: 100, zoom: 100, tsize: 100, tx: 0, ty: 0 };
    return [
      { name: 'Aurore', motif: 'aurore', bg: dk, bg2: c2, accent: c1, font: 'large' },
      { name: 'Horizon', motif: 'grille', bg: dk, accent: c1, bg2: null, font: 'rond', fx: 'ombre', align: 'center' },
      { name: 'Affiche', motif: 'nu', bg: c1, accent: dk, font: 'affiche', upper: true, tsize: 115, frame: 'socle' },
      { name: 'Néon', motif: 'orbites', bg: dk, accent: c1, font: 'enseigne', fx: 'neon', ink: '#ffffff' },
      { name: 'Pixel', motif: 'pixels', bg: dk, accent: c1, font: 'pixel', tsize: 85, round: 0 },
      { name: 'Prestige', motif: 'relief', bg: dk, accent: c1, font: 'chic', align: 'center', frame: 'filet' },
      { name: 'Studio', motif: 'blocs', bg: pale, accent: c1, font: 'normal', ink: dk },
      { name: 'Vague', motif: 'vagues', bg: dk, accent: c1, bg2: null, font: 'bulle', fx: 'ombre', ink: '#ffffff' },
      { name: 'Éclats', motif: 'eclats', bg: dk, accent: c2, font: 'tech', upper: true },
      { name: 'Rue', motif: 'faisceau', bg: c1, accent: c2, font: 'feutre', ink: null },
      { name: 'Bande dessinée', motif: 'trame', bg: c2, accent: c1, font: 'bulle', fx: 'bloc', ink: '#ffffff' },
      { name: 'Net', motif: 'degrade', bg: c1, bg2: c2, accent: null, font: 'normal', frame: 'aucun' },
    ].map(l => ({ ...B0, ...l, card: c1 }));
  }
  root.Banner = { draw, wall, badge, tones, palette, looks, lch, hash, from, FONTS, css, MOTIFS: [...Object.keys(DRAW), 'photo'], height: s => HEIGHT[s] || 360 };
})(self);
