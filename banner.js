/* Dessine les bannières sur un canvas, dans la couleur de la carte. Même texte, même dessin. */
(function (root) {
  'use strict';
  const W = 1200, PAD = 72, HEIGHT = { s: 240, m: 360, l: 520 }, STRETCH = { large: 'expanded', normal: 'normal', serre: 'extra-condensed' };
  function lch(hexa) {
    if (!hexa) return { h: 260, c: 0, l: .6 };
    const [r, g, b] = [1, 3, 5].map(i => { const v = parseInt(hexa.slice(i, i + 2), 16) / 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; });
    const L = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459 * b), M = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), S = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b);
    const A = 1.9779984951 * L - 2.428592205 * M + .4505937099 * S, B = .0259040371 * L + .7827717662 * M - .808675766 * S;
    const c = Math.hypot(A, B);
    return { l: .2104542553 * L + .793617785 * M - .0040720468 * S, c: c < .012 ? 0 : c, h: c < .012 ? 260 : (Math.atan2(B, A) * 180 / Math.PI + 360) % 360 };
  }
  const rng = s => { let a = 2166136261; for (const c of s) a = Math.imul(a ^ c.charCodeAt(0), 16777619); return () => { a = Math.imul(a ^ a >>> 15, a | 1); a ^= a + Math.imul(a ^ a >>> 7, a | 61); return ((a ^ a >>> 14) >>> 0) / 4294967296; }; };

  const alpha = (h, a) => h + Math.round(a * 255).toString(16).padStart(2, '0');

  /* spec : bannière du modèle. color : couleur de la carte. bare : sans texte, pour les vignettes. photo : image de fond décodée. */
  function draw(spec, color, bare, photo) {
    const H = HEIGHT[spec.size] || 360, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const x = cv.getContext('2d'), { h, c, l } = lch(color), R = rng(spec.title + spec.motif), motif = spec.motif === 'photo' && !photo ? 'nu' : spec.motif;
    const k = (li, ch, al = 1, dh = 0) => `oklch(${li} ${Math.min(ch, c ? Math.max(c, .1) : 0)} ${h + dh} / ${al})`;
    const clean = t => t.replace(/\[\[|\]\]/g, '').trim(), title = clean(spec.title), sub = clean(spec.sub), mid = spec.align === 'center';
    const flat = ['nu', 'trame', 'degrade'].includes(motif), L = Math.min(.86, Math.max(.62, l));
    // Une couleur choisie est respectée telle quelle ; sinon tout est dérivé de la carte.
    const b = spec.bg && lch(spec.bg), own = spec.bg || spec.accent, light = b ? b.l > .62 : flat;
    const back = a => spec.bg ? alpha(spec.bg, a) : flat ? k(L, .3, a) : k(.24, .09, a);
    const mark = (li, ch, a = 1) => spec.accent ? alpha(spec.accent, a) : b ? `oklch(${light ? Math.max(.12, b.l - .34) : Math.min(.95, b.l + .34)} ${b.c && Math.max(b.c, .08)} ${b.h} / ${a})` : k(li, ch, a);
    const veil = (a, m, end) => { const g = x.createLinearGradient(0, 0, W, 0); (mid ? [[0, 0], [.22, m * .8], [.5, a], [.78, m * .8], [1, 0]] : [[0, a], [.48, m], [end, 0]]).forEach(([p, v]) => g.addColorStop(p, back(v))); x.fillStyle = g; x.fillRect(0, 0, W, H); };
    x.fillStyle = back(1); x.fillRect(0, 0, W, H);

    if (motif === 'photo') {
      const r = Math.max(W / photo.width, H / photo.height), w = photo.width * r, hh = photo.height * r;
      x.drawImage(photo, (W - w) / 2, (H - hh) / 2, w, hh); x.fillStyle = `rgba(0,0,0,${spec.dim / 100})`; x.fillRect(0, 0, W, H);
    }
    if (motif === 'degrade') {
      const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, back(1)); g.addColorStop(1, spec.accent || (b ? b.c > .03 ? `oklch(${b.l} ${b.c} ${b.h + 65})` : mark(.6, .2) : k(L, .3, 1, 65))); x.fillStyle = g; x.fillRect(0, 0, W, H);
    }
    if (motif === 'faisceau') {
      const ox = mid ? W / 2 : 1010, oy = H + 70, g = x.createRadialGradient(ox, oy - 10, 20, ox, oy - 10, 900);
      if (own) { g.addColorStop(0, mark(.62, .22, .8)); g.addColorStop(1, mark(.2, .07, 0)); } else { g.addColorStop(0, k(.62, .22)); g.addColorStop(.55, k(.36, .14)); g.addColorStop(1, k(.2, .07)); }
      x.fillStyle = g; x.fillRect(0, 0, W, H);
      x.globalCompositeOperation = own ? 'source-over' : 'lighter';
      for (let i = 0; i < 17; i++) {
        const a = Math.PI + .12 + i * .165 + R() * .07, w = .025 + R() * .07, far = 1500, f = x.createLinearGradient(ox, oy, ox + Math.cos(a) * 1000, oy + Math.sin(a) * 1000);
        f.addColorStop(0, mark(.75, .2, .75)); f.addColorStop(1, mark(.6, .2, own ? .12 : 0));
        x.fillStyle = f; x.beginPath(); x.moveTo(ox, oy); x.lineTo(ox + Math.cos(a - w) * far, oy + Math.sin(a - w) * far); x.lineTo(ox + Math.cos(a + w) * far, oy + Math.sin(a + w) * far); x.fill();
      }
      x.globalCompositeOperation = 'source-over'; veil(.9, .62, .8);
    }
    if (motif === 'relief') {
      const p = Array.from({ length: 6 }, () => [R() * W, R() * H, 120 + R() * 260, R() * 2 - .7]); p.push([1010, H / 2 - 10, 300, 1.7]); if (mid) p.push([190, H / 2 - 10, 300, 1.7]);
      const f = (u, v) => p.reduce((s, [a, d, r, m]) => s + m * Math.exp(-((u - a) ** 2 + (v - d) ** 2) / (r * r)), 0), S = 8;
      const rows = []; for (let j = 0; j <= H / S; j++) { rows.push([]); for (let i = 0; i <= W / S; i++) rows[j].push(f(i * S, j * S)); }
      for (let t = -1.2, q = 0; t < 3; t += .115, q++) {
        x.strokeStyle = mark(q % 4 ? .52 : .78, .2, q % 4 ? .7 : 1); x.lineWidth = q % 4 ? 2 : 3.5; x.beginPath();
        for (let j = 0; j < H / S; j++) for (let i = 0; i < W / S; i++) {
          const [a, e, d, o] = [rows[j][i], rows[j][i + 1], rows[j + 1][i + 1], rows[j + 1][i]], P = [], at = (u, v) => (t - u) / (v - u);
          if (a < t !== e < t) P.push([i + at(a, e), j]); if (e < t !== d < t) P.push([i + 1, j + at(e, d)]);
          if (o < t !== d < t) P.push([i + at(o, d), j + 1]); if (a < t !== o < t) P.push([i, j + at(a, o)]);
          for (let z = 0; z + 1 < P.length; z += 2) { x.moveTo(P[z][0] * S, P[z][1] * S); x.lineTo(P[z + 1][0] * S, P[z + 1][1] * S); }
        }
        x.stroke();
      }
      veil(.96, .82, .85);
    }
    if (motif === 'trame') {
      x.fillStyle = mark(.3, .12); const S = 24, ph = R() * 6;
      for (let j = -1; j * S < H + S; j++) for (let i = 0; i * S < W + S; i++) {
        const u = i * S + (j % 2 ? S / 2 : 0), v = j * S, far = mid ? Math.abs(u - W / 2) + 380 : u;
        const r = S * .74 * Math.max(0, Math.min(1, (far - 560) / 640 + .22 * Math.sin(v / 58 + ph) * Math.min(1, far / 900)));
        if (r > 1.2) { x.beginPath(); x.arc(u, v, r, 0, 7); x.fill(); }
      }
    }
    // Titre : le plus grand possible, sur une ou deux lignes.
    const font = s => `800 ${STRETCH[spec.font] || 'expanded'} ${s}px Archivo, "Arial Black", sans-serif`, max = W - PAD * 2 - (motif === 'trame' ? 300 : ['faisceau', 'relief'].includes(motif) && !mid ? 120 : 0);
    const words = (title || ' ').split(/\s+/), subs = sub ? 34 : 0, tall = (n, s) => n * s * .98 + (sub ? subs + s * .2 + 12 : 0), top = spec.size === 'l' ? 210 : 150;
    const wrap = s => { x.font = font(s); const out = ['']; for (const w of words) { const t = (out[out.length - 1] + ' ' + w).trim(); if (x.measureText(t).width <= max || !out[out.length - 1]) out[out.length - 1] = t; else out.push(w); } return out; };
    let size = top, lines; for (; size > 26; size -= 4) { lines = wrap(size); if (lines.length <= (size > top * .7 ? 1 : 2) && lines.every(t => x.measureText(t).width <= max) && tall(lines.length, size) <= H - 56) break; }
    lines = wrap(size).slice(0, 3);
    const lh = size * .98, y = (H - tall(lines.length, size)) / 2 + size * .84;
    x.textBaseline = 'alphabetic'; x.lineJoin = 'round';
    if (motif === 'echo') {
      const t = lines.join(' '), s = Math.max(size, 96); x.font = font(s * 1.1); x.lineWidth = 2.5;
      const w = x.measureText(t + '  ').width || 100, step = s * 1.02;
      for (let r = -3; r < 7; r++) { x.strokeStyle = mark(.64, .2, .85 - Math.abs(r - 1) * .07); const o = -((r + 5) * w * .37 + R() * 90) % w - w * .2; for (let u = o; u < W; u += w) x.strokeText(t, u, y - lh * .02 + (r - 1) * step + step * .5); }
      veil(.97, .8, .85);
    }
    const dark = motif !== 'photo' && light, ink = spec.ink || (dark ? (b ? `oklch(.17 ${Math.min(b.c, .05)} ${b.h})` : k(.17, .05)) : '#fff');
    cv.tones = { bg: back(1), accent: motif === 'degrade' && !spec.accent && !b ? k(L, .3, 1, 65) : mark(flat ? .3 : .62, .2), ink };
    if (bare) return cv;
    const X = mid ? W / 2 : PAD; x.textAlign = mid ? 'center' : 'left';
    x.font = font(size); x.fillStyle = ink; lines.forEach((t, i) => x.fillText(t, mid ? X : X - size * .04, y + i * lh));
    if (sub) { let s = subs; do x.font = `500 ${s}px Archivo, Arial, sans-serif`; while (x.measureText(sub).width > max + (motif === 'trame' ? 0 : 60) && --s > 16); x.globalAlpha = spec.ink || own ? .86 : 1; if (!spec.ink && !own && motif !== 'photo') x.fillStyle = dark ? k(.22, .06) : k(.9, .07); x.fillText(sub, X, y + (lines.length - 1) * lh + size * .2 + 12 + subs * .9); x.globalAlpha = 1; }
    return cv;
  }
  // Couleurs réellement utilisées, en hexadécimal, pour les montrer dans les réglages.
  function tones(spec, color, photo) {
    const t = draw(spec, color, true, photo).tones, x = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    return Object.fromEntries(Object.entries(t).map(([n, v]) => { x.fillStyle = v; x.fillRect(0, 0, 1, 1); return [n, '#' + [...x.getImageData(0, 0, 1, 1).data].slice(0, 3).map(d => d.toString(16).padStart(2, '0')).join('')]; }));
  }
  root.Banner = { draw, tones, lch, height: s => HEIGHT[s] || 360 };
})(self);
