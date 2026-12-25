/* Dessine les bannières sur un canvas, dans la couleur de la carte. Même texte, même dessin. */
(function (root) {
  'use strict';
  const W = 1200, H = 360, PAD = 72;
  function lch(hexa) {
    if (!hexa) return { h: 260, c: 0, l: .6 };
    const [r, g, b] = [1, 3, 5].map(i => { const v = parseInt(hexa.slice(i, i + 2), 16) / 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; });
    const L = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459 * b), M = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), S = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b);
    const A = 1.9779984951 * L - 2.428592205 * M + .4505937099 * S, B = .0259040371 * L + .7827717662 * M - .808675766 * S;
    const c = Math.hypot(A, B);
    return { l: .2104542553 * L + .793617785 * M - .0040720468 * S, c: c < .012 ? 0 : c, h: c < .012 ? 260 : (Math.atan2(B, A) * 180 / Math.PI + 360) % 360 };
  }
  const rng = s => { let a = 2166136261; for (const c of s) a = Math.imul(a ^ c.charCodeAt(0), 16777619); return () => { a = Math.imul(a ^ a >>> 15, a | 1); a ^= a + Math.imul(a ^ a >>> 7, a | 61); return ((a ^ a >>> 14) >>> 0) / 4294967296; }; };

  function draw(spec, color, bare) {
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const x = cv.getContext('2d'), { h, c, l } = lch(color), R = rng(spec.title + spec.motif);
    const k = (li, ch, al = 1, dh = 0) => `oklch(${li} ${Math.min(ch, c ? Math.max(c, .1) : 0)} ${h + dh} / ${al})`;
    const title = spec.title.replace(/\[\[|\]\]/g, '').trim(), sub = spec.sub.replace(/\[\[|\]\]/g, '').trim();
    const flat = spec.motif === 'nu' || spec.motif === 'trame';
    const L = Math.min(.86, Math.max(.62, l)), ink = flat ? k(.17, .05) : '#fff';
    x.fillStyle = flat ? k(L, .3) : k(.24, .09); x.fillRect(0, 0, W, H);

    if (spec.motif === 'faisceau') {
      const g = x.createRadialGradient(1010, 420, 20, 1010, 420, 900); g.addColorStop(0, k(.62, .22)); g.addColorStop(.55, k(.36, .14)); g.addColorStop(1, k(.2, .07)); x.fillStyle = g; x.fillRect(0, 0, W, H);
      x.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 17; i++) {
        const a = Math.PI + .12 + i * .165 + R() * .07, w = .025 + R() * .07, far = 1500, ox = 1010, oy = 430;
        const f = x.createLinearGradient(ox, oy, ox + Math.cos(a) * 1000, oy + Math.sin(a) * 1000); f.addColorStop(0, k(.75, .2, .75)); f.addColorStop(1, k(.6, .2, 0));
        x.fillStyle = f; x.beginPath(); x.moveTo(ox, oy); x.lineTo(ox + Math.cos(a - w) * far, oy + Math.sin(a - w) * far); x.lineTo(ox + Math.cos(a + w) * far, oy + Math.sin(a + w) * far); x.fill();
      }
      x.globalCompositeOperation = 'source-over';
      const d = x.createLinearGradient(0, 0, W, 0); d.addColorStop(0, k(.2, .08, .9)); d.addColorStop(.45, k(.2, .08, .62)); d.addColorStop(.8, k(.2, .08, 0)); x.fillStyle = d; x.fillRect(0, 0, W, H);
    }
    if (spec.motif === 'relief') {
      const p = Array.from({ length: 6 }, () => [R() * W, R() * H, 120 + R() * 260, R() * 2 - .7]); p.push([1010, 170, 300, 1.7]);
      const f = (a, b) => p.reduce((s, [u, v, r, m]) => s + m * Math.exp(-((a - u) ** 2 + (b - v) ** 2) / (r * r)), 0), S = 8;
      const rows = []; for (let j = 0; j <= H / S; j++) { rows.push([]); for (let i = 0; i <= W / S; i++) rows[j].push(f(i * S, j * S)); }
      for (let t = -1.2, q = 0; t < 2.6; t += .115, q++) {
        x.strokeStyle = k(q % 4 ? .52 : .78, .2, q % 4 ? .7 : 1); x.lineWidth = q % 4 ? 2 : 3.5; x.beginPath();
        for (let j = 0; j < H / S; j++) for (let i = 0; i < W / S; i++) {
          const [a, b, d, e] = [rows[j][i], rows[j][i + 1], rows[j + 1][i + 1], rows[j + 1][i]], P = [], mid = (u, v) => (t - u) / (v - u);
          if (a < t !== b < t) P.push([i + mid(a, b), j]); if (b < t !== d < t) P.push([i + 1, j + mid(b, d)]);
          if (e < t !== d < t) P.push([i + mid(e, d), j + 1]); if (a < t !== e < t) P.push([i, j + mid(a, e)]);
          for (let z = 0; z + 1 < P.length; z += 2) { x.moveTo(P[z][0] * S, P[z][1] * S); x.lineTo(P[z + 1][0] * S, P[z + 1][1] * S); }
        }
        x.stroke();
      }
      const g = x.createLinearGradient(0, 0, W, 0); g.addColorStop(0, k(.24, .09, .96)); g.addColorStop(.5, k(.24, .09, .82)); g.addColorStop(.85, k(.24, .09, 0)); x.fillStyle = g; x.fillRect(0, 0, W, H);
    }
    if (spec.motif === 'trame') {
      x.fillStyle = k(.3, .12); const S = 24, ph = R() * 6;
      for (let j = -1; j * S < H + S; j++) for (let i = 0; i * S < W + S; i++) {
        const u = i * S + (j % 2 ? S / 2 : 0), v = j * S, r = S * .74 * Math.max(0, Math.min(1, (u - 560) / 640 + .22 * Math.sin(v / 58 + ph) * Math.min(1, u / 900)));
        if (r > 1.2) { x.beginPath(); x.arc(u, v, r, 0, 7); x.fill(); }
      }
    }
    // Titre : le plus grand possible, sur une ou deux lignes.
    const font = s => `800 expanded ${s}px Archivo, "Arial Black", sans-serif`, max = W - PAD * 2 - (spec.motif === 'trame' ? 300 : spec.motif === 'nu' || spec.motif === 'echo' ? 0 : 120);
    const words = (title || ' ').split(/\s+/);
    const wrap = s => { x.font = font(s); const out = ['']; for (const w of words) { const t = (out[out.length - 1] + ' ' + w).trim(); if (x.measureText(t).width <= max || !out[out.length - 1]) out[out.length - 1] = t; else out.push(w); } return out; };
    let size = 150, lines; for (; size > 26; size -= 4) { lines = wrap(size); if (lines.length <= (size > 104 ? 1 : 2) && lines.every(t => x.measureText(t).width <= max) && (lines.length < 2 || size <= (sub ? 84 : 104))) break; }
    lines = wrap(size).slice(0, 3);
    const lh = size * .98, subs = sub ? 34 : 0, total = lines.length * lh + (sub ? subs + size * .2 + 12 : 0);
    let y = (H - total) / 2 + size * .84;
    x.textBaseline = 'alphabetic'; x.lineJoin = 'round';
    if (spec.motif === 'echo') {
      const t = lines.join(' '), s = Math.max(size, 96); x.font = font(s * 1.1); x.lineWidth = 2.5;
      const w = x.measureText(t + '  ').width || 100, step = s * 1.02;
      for (let r = -3; r < 6; r++) { x.strokeStyle = k(.64, .2, .85 - Math.abs(r - 1) * .07); const o = -((r + 5) * w * .37 + R() * 90) % w - w * .2; for (let u = o; u < W; u += w) x.strokeText(t, u, y - lh * .02 + (r - 1) * step + step * .5); }
      const g = x.createLinearGradient(0, 0, W, 0); g.addColorStop(0, k(.24, .1, .97)); g.addColorStop(.5, k(.24, .1, .8)); g.addColorStop(.85, k(.24, .1, .05)); x.fillStyle = g; x.fillRect(0, 0, W, H);
    }
    if (bare) return cv;
    x.font = font(size); x.fillStyle = ink; lines.forEach((t, i) => x.fillText(t, PAD - size * .04, y + i * lh));
    if (sub) { let s = subs; do x.font = `500 ${s}px Archivo, Arial, sans-serif`; while (x.measureText(sub).width > max + (spec.motif === 'trame' ? 0 : 100) && --s > 16); x.fillStyle = flat ? k(.22, .06) : k(.9, .07); x.fillText(sub, PAD, y + (lines.length - 1) * lh + size * .2 + 12 + subs * .9); }
    return cv;
  }
  root.Banner = { draw, lch };
})(self);
