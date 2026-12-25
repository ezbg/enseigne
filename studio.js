/* Le studio : on compose la bannière directement sur l'image. K est la boîte à outils de app.js. */
(function (root) {
  'use strict';
  const NAMES = { faisceau: 'Faisceau', relief: 'Relief', trame: 'Trame', echo: 'Écho', degrade: 'Dégradé', nu: 'Uni', aurore: 'Aurore', grille: 'Horizon', orbites: 'Orbites', vagues: 'Vagues', blocs: 'Blocs', eclats: 'Éclats', pixels: 'Pixels', photo: 'Ta photo' };
  const FX = [['aucun', 'Aucun'], ['ombre', 'Ombre'], ['neon', 'Néon'], ['contour', 'Contour'], ['bloc', 'Relief'], ['fondu', 'Fondu']], FRAMES = [['aucun', 'Aucun'], ['filet', 'Filet'], ['coins', 'Coins'], ['barre', 'Barre'], ['socle', 'Socle']];
  const LOOKKEYS = ['motif', 'bg', 'bg2', 'accent', 'ink', 'font', 'fx', 'frame', 'upper', 'align', 'round', 'force', 'zoom', 'tsize', 'tx', 'ty'];
  const wear = (m, look) => { for (const k of LOOKKEYS) if (k in look) m[k] = look[k]; return m; };

  root.Studio = function (K) {
    const { el, btn, ib, seg, field, input, check, toast } = K;
    const range = (label, value, min, max, on, unit = '') => { const o = el('output', {}, value + unit), i = el('input', { type: 'range', min, max, value, oninput: e => { o.textContent = e.target.value + unit; on(+e.target.value); } }); const f = field(label, i); f.classList.add('slide'); f.querySelector('label').append(o); return f; };

    function open(get, color) {
      const W = 1200, H = () => Banner.height(get().size); let tab = 'fond', pick = 'text', queued = false, mix = [];
      const cv = el('canvas', { 'aria-label': 'Aperçu de la bannière', role: 'img' }), over = el('div', { class: 'over' }), gx = el('i', { class: 'gx', hidden: true }), gy = el('i', { class: 'gy', hidden: true }), art = el('div', { class: 'art' }, cv, over, gx, gy), side = el('div', { class: 'sbody' }), ideas = el('div', { class: 'ideas' });
      const uB = ib('undo', 'Annuler', () => { K.travel('u', 'r'); all(); }), rB = ib('redo', 'Rétablir', () => { K.travel('r', 'u'); all(); });
      const up = (fn, tag) => { K.edit(() => fn(get()), tag ? 'st' + tag : ''); paint(); };
      const set = (k, tag) => v => up(m => { m[k] = v; }, tag && k);
      const colors = () => K.colors(color());

      function paint() {
        if (queued) return; queued = true;
        requestAnimationFrame(() => {
          queued = false; if (!art.isConnected) return; let m; try { m = get(); m.title; } catch { return K.dlg.close(); } const d = K.draw(m, color()); cv.width = d.width; cv.height = d.height; cv.getContext('2d').drawImage(d, 0, 0); art.style.aspectRatio = `${d.width}/${d.height}`;
          const want = Object.keys(d.boxes); if (!want.includes(pick)) pick = 'text';
          for (const h of [...over.children]) if (!want.includes(h.dataset.k)) h.remove();
          for (const k of want) { let h = over.querySelector(`[data-k="${k}"]`); if (!h) { h = handle(k); over.append(h); } const [x, y, w, z] = d.boxes[k]; h.style.cssText = `left:${x / W * 100}%;top:${y / d.height * 100}%;width:${w / W * 100}%;height:${z / d.height * 100}%`; h.classList.toggle('on', k === pick); }
          const s = K.stack(); uB.disabled = !s.u.length; rB.disabled = !s.r.length;
        });
      }
      const label = k => k === 'text' ? 'Texte' : k === 'logo' ? 'Logo' : 'Élément ' + (+k.slice(1) + 1);
      const pos = k => { const m = get(); return k === 'text' ? [m.tx, m.ty] : k === 'logo' ? [m.lx, m.ly] : [m.stickers[+k.slice(1)].x, m.stickers[+k.slice(1)].y]; };
      const place = (k, x, y) => up(m => { if (k === 'text') { m.tx = Math.round(x); m.ty = Math.round(y); } else if (k === 'logo') { m.lx = Math.round(x); m.ly = Math.round(y); } else Object.assign(m.stickers[+k.slice(1)], { x: Math.round(x), y: Math.round(y) }); }, 'p' + k);
      const dim = k => { const m = get(); return k === 'text' ? m.tsize : k === 'logo' ? m.ls : m.stickers[+k.slice(1)].s; };
      const scale = (k, v) => up(m => { const c = (a, b) => Math.round(Math.max(a, Math.min(b, v))); if (k === 'text') m.tsize = c(40, 180); else if (k === 'logo') m.ls = c(50, 420); else m.stickers[+k.slice(1)].s = c(20, 700); }, 'z' + k);
      function choose(k) { pick = k; over.querySelectorAll('.hbox').forEach(h => h.classList.toggle('on', h.dataset.k === k)); const t = k === 'text' ? 'texte' : 'elements'; if (tab !== t) go(t); else if (t === 'elements') panel(); }
      function handle(k) {
        const grip = el('span', { class: 'grip' }), h = el('div', { class: 'hbox', 'data-k': k, tabindex: 0, role: 'button', 'aria-label': `${label(k)} : flèches pour déplacer, plus et moins pour la taille` }, grip);
        h.addEventListener('pointerdown', e => {
          e.preventDefault(); h.focus({ preventScroll: true }); const r = art.getBoundingClientRect(), f = W / r.width, [x0, y0] = pos(k), s0 = dim(k), b = [parseFloat(h.style.left) * 12, parseFloat(h.style.top) / 100 * H(), parseFloat(h.style.width) * 12, parseFloat(h.style.height) / 100 * H()], big = e.target === grip; let moved = false;
          h.setPointerCapture(e.pointerId);
          const mv = v => {
            let dx = (v.clientX - e.clientX) * f, dy = (v.clientY - e.clientY) * f; if (!moved && Math.hypot(dx, dy) < 5) return; moved = true;
            if (big) { const q = (b[2] + dx + b[3] + dy) / (b[2] + b[3]); return scale(k, s0 * Math.max(.1, q)); }
            // Aimants : milieu de l'image, en large et en haut.
            const cx = b[0] + b[2] / 2 + dx, cy = b[1] + b[3] / 2 + dy, sx = Math.abs(cx - W / 2) < 14 && !v.altKey, sy = Math.abs(cy - H() / 2) < 12 && !v.altKey; if (sx) dx += W / 2 - cx; if (sy) dy += H() / 2 - cy; gx.hidden = !sx; gy.hidden = !sy; place(k, x0 + dx, y0 + dy);
          };
          const end = () => { h.removeEventListener('pointermove', mv); gx.hidden = gy.hidden = true; if (!moved) choose(k); else if (k === pick) panel(); else choose(k); };
          h.addEventListener('pointermove', mv); h.addEventListener('pointerup', end, { once: true }); h.addEventListener('pointercancel', end, { once: true });
        });
        h.addEventListener('keydown', e => {
          const s = e.shiftKey ? 20 : 4, d = { ArrowLeft: [-s, 0], ArrowRight: [s, 0], ArrowUp: [0, -s], ArrowDown: [0, s] }[e.key], [x, y] = pos(k);
          if (d) { e.preventDefault(); place(k, x + d[0], y + d[1]); } else if (e.key === '+' || e.key === '-') { e.preventDefault(); scale(k, dim(k) * (e.key === '+' ? 1.06 : .94)); } else if (e.key === 'Enter') choose(k);
          else if ((e.key === 'Delete' || e.key === 'Backspace') && k !== 'text') { e.preventDefault(); drop(k); }
        });
        return h;
      }
      const drop = k => { up(m => { if (k === 'logo') m.logo = ''; else m.stickers.splice(+k.slice(1), 1); }); pick = 'text'; over.replaceChildren(); panel(); };

      // Une couleur : automatique, celles du serveur, ou libre.
      function tint(k, name) {
        const inp = el('input', { type: 'color', 'aria-label': name, oninput: e => { up(m => { m[k] = e.target.value; }, k); show(); } }), auto = btn('Auto', () => { up(m => { m[k] = null; }); show(); thumbs(); });
        const dots = colors().map(c => el('button', { type: 'button', class: 'dot', style: '--s:' + c, 'aria-label': `${name} : ${c}`, title: c, onclick: () => { up(m => { m[k] = c; }); show(); thumbs(); } }));
        const show = () => { const v = get()[k]; if (document.activeElement !== inp || !v) inp.value = v || K.tones(get(), color())[k]; auto.disabled = !v; dots.forEach((d, i) => d.setAttribute('aria-pressed', String(colors()[i] === v))); }; show(); inp.addEventListener('change', () => thumbs());
        return el('div', { class: 'tint' }, el('label', {}, inp, el('span', {}, name)), el('div', { class: 'dots' }, dots, auto));
      }
      let tiles = null;
      const thumbs = () => { if (tiles) tiles(); };
      function motifs() {
        const box = el('div', { class: 'motifs', role: 'group', 'aria-label': 'Motif du fond' });
        const photo = () => K.pickFile(async f => { try { await K.decode(f.ref); } catch { return toast('Cette image est illisible.'); } up(m => { m.motif = 'photo'; m.photo = f.ref; m.zoom = 100; }); panel(); });
        tiles = () => box.replaceChildren(...Banner.MOTIFS.map(k => {
          const b = el('button', { type: 'button', title: NAMES[k], 'aria-label': NAMES[k], 'aria-pressed': String(get().motif === k), onclick: () => { if (k === 'photo' && !get().photo) return photo(); up(m => { m.motif = k; }); panel(); } });
          if (k === 'photo' && !get().photo) { b.className = 'add'; b.innerHTML = K.pic('image') + 'Photo'; return b; }
          const c = K.draw({ ...get(), motif: k, size: 'm', align: 'left', round: 0, zoom: 100 }, color(), true), s = document.createElement('canvas'); s.width = 150; s.height = 94; s.getContext('2d').drawImage(c, ['photo', 'degrade', 'grille'].includes(k) ? 312 : 625, 0, 575, 360, 0, 0, 150, 94); b.append(s); return b;
        }));
        tiles(); return [box, get().motif === 'photo' && btn('Changer la photo', photo)];
      }
      const PANELS = {
        fond() {
          const m = get(), ph = m.motif === 'photo';
          return [el('div', { class: 'f' }, motifs()), ph ? range('Assombrir', m.dim, 0, 90, set('dim', 1), ' %') : el('div', { class: 'f' }, el('span', {}, 'Couleurs'), tint('bg', 'Fond'), m.motif !== 'nu' && m.motif !== 'degrade' && tint('accent', 'Motif'), tint('bg2', m.motif === 'degrade' ? 'Fin du dégradé' : 'Deuxième fond')),
            m.motif !== 'nu' && m.motif !== 'degrade' && range('Échelle', m.zoom, 40, 250, set('zoom', 1), ' %'), !ph && m.motif !== 'nu' && range('Intensité', m.force, 0, 100, set('force', 1), ' %'),
            !['photo', 'nu', 'degrade', 'grille'].includes(m.motif) && btn('Une autre variation', () => { up(x => { x.seed = (x.seed + 1) % 99999; }); thumbs(); })];
        },
        texte() {
          const m = get();
          return [field('Titre', input(m.title, v => { up(x => { x.title = v; }, 'title'); }, { maxlength: 80 })), field('Sous-titre', input(m.sub, v => { up(x => { x.sub = v; }, 'sub'); }, { maxlength: 120, placeholder: 'Facultatif' })),
            el('div', { class: 'f' }, el('span', {}, 'Lettres'), el('div', { class: 'fonts', role: 'group', 'aria-label': 'Police' }, Object.keys(Banner.FONTS).map(k => { K.need(k); return el('button', { type: 'button', 'aria-pressed': String(m.font === k), style: `font:${Banner.css(k, 17)}`, onclick: () => { up(x => { x.font = k; }); panel(); } }, Banner.FONTS[k][0]); }))),
            range('Taille', m.tsize, 40, 180, set('tsize', 1), ' %'), el('div', { class: 'f' }, el('span', {}, 'Effet'), seg('Effet', FX, m.fx, set('fx'))), tint('ink', 'Couleur du texte'),
            el('div', { class: 'f' }, el('span', {}, 'Alignement'), seg('Alignement', [['left', 'À gauche'], ['center', 'Au centre']], m.align, v => up(x => { x.align = v; x.tx = x.ty = 0; }))), check('Tout en majuscules', m.upper, set('upper')), (m.tx || m.ty) ? btn('Remettre à sa place', () => { up(x => { x.tx = x.ty = 0; }); panel(); }) : null];
        },
        elements() {
          const m = get(), brand = K.brandLogo(), s = /^s\d/.test(pick) && m.stickers[+pick.slice(1)], more = el('div', { class: 'drawer', hidden: true });
          const logo = ref => up(x => { x.logo = ref; x.lx = x.ly = 0; }), addSt = o => { up(x => { if (x.stickers.length < 12) x.stickers.push({ e: '', ref: '', x: 960, y: H() / 2, s: 150, r: 0, ...o }); }); pick = 's' + (get().stickers.length - 1); panel(); };
          const fromPc = cb => K.pickFile(async f => { try { await K.decode(f.ref); } catch { return toast('Cette image est illisible.'); } cb(f.ref); panel(); });
          return [el('div', { class: 'f' }, el('span', {}, 'Logo'), el('div', { class: 'chips' }, brand && !m.logo && btn('Mettre le logo du serveur', () => { logo(brand); panel(); }), btn(m.logo ? 'Changer le logo' : 'Choisir un logo', () => fromPc(logo)), m.logo && btn('Retirer', () => drop('logo'))),
            m.logo && [seg('Place du logo', [['gauche', 'Gauche'], ['droite', 'Droite'], ['haut', 'Au dessus']], m.lpos, v => up(x => { x.lpos = v; x.lx = x.ly = 0; })), seg('Forme du logo', [['rond', 'Rond'], ['carre', 'Arrondi'], ['libre', 'Libre']], m.lshape, set('lshape')), range('Taille du logo', m.ls, 50, 420, set('ls', 1)), check('Entourer le logo', m.lring, set('lring'))]),
            el('div', { class: 'f' }, el('span', {}, 'Emojis et images'), el('div', { class: 'chips' }, btn('Ajouter un emoji', () => { more.hidden = !more.hidden; if (!more.children.length) more.append(...K.emojiGrid(async e => { const c = K.C.parseEmoji(e); if (!c.id) return addSt({ e }); try { const f = await K.storeFile(await (await fetch(`https://cdn.discordapp.com/emojis/${c.id}.png?size=256`)).blob(), c.name + '.png'); await K.decode(f.ref); addSt({ ref: f.ref }); } catch { toast("Cet emoji n'a pas pu être chargé."); } })); }), btn('Ajouter une image', () => fromPc(ref => addSt({ ref })))), more),
            s ? el('div', { class: 'item' }, el('b', {}, label(pick) + (s.e ? ' ' + s.e : '')), range('Taille', s.s, 20, 700, v => scale(pick, v)), range('Rotation', s.r, -180, 180, v => up(x => { x.stickers[+pick.slice(1)].r = v; }, 'rot'), '°'), btn('Supprimer', () => drop(pick))) : el('p', { class: 'hint' }, 'Fais glisser un élément sur la bannière pour le placer. Le coin en bas à droite change sa taille.')];
        },
        finition() {
          const m = get();
          return [el('div', { class: 'f' }, el('span', {}, 'Hauteur'), seg('Hauteur', [['s', 'Fine'], ['m', 'Moyenne'], ['l', 'Grande']], m.size, set('size'))), el('div', { class: 'f' }, el('span', {}, 'Cadre'), seg('Cadre', FRAMES, m.frame, set('frame'))), range('Coins arrondis', m.round, 0, 120, set('round', 1)),
            btn('Appliquer ce style à tous mes messages', () => K.spread(Object.fromEntries(LOOKKEYS.filter(k => !['tx', 'ty'].includes(k)).map(k => [k, get()[k]])))), btn('Télécharger la bannière', () => K.draw(get(), color()).toBlob(b => K.download(b, 'banniere.png')))];
        },
      };
      const tabs = el('div', { class: 'seg full', role: 'group', 'aria-label': 'Réglages' }, [['fond', 'Fond'], ['texte', 'Texte'], ['elements', 'Éléments'], ['finition', 'Finition']].map(([k, t]) => el('button', { type: 'button', 'data-t': k, onclick: () => go(k) }, t)));
      const panel = () => { tiles = null; const y = side.scrollTop; side.replaceChildren(...PANELS[tab]().flat(5).filter(Boolean)); side.scrollTop = y; paint(); };
      function go(t) { tab = t; tabs.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.t === t))); side.scrollTop = 0; panel(); }
      function idea(L) { const c = K.draw(wear({ ...get(), tx: 0, ty: 0 }, L), color()), s = document.createElement('canvas'); s.width = 300; s.height = Math.round(300 * c.height / c.width); s.getContext('2d').drawImage(c, 0, 0, 300, s.height); return el('button', { type: 'button', title: L.name, 'aria-label': `Style ${L.name}`, onclick: () => { up(m => wear(m, L)); panel(); } }, s); }
      const strip = () => { const L = mix.length ? mix : Banner.looks(colors()); L.forEach(l => K.need(l.font)); ideas.replaceChildren(...L.map(idea)); };
      function shuffle() {
        const r = a => a[Math.floor(Math.random() * a.length)], base = Banner.looks(colors()), C2 = colors();
        mix = Array.from({ length: 12 }, () => { const a = r(base), b = r(base), swap = Math.random() < .3 && C2.length > 1; return { ...a, name: 'mélangé', font: b.font, fx: r(['aucun', 'aucun', 'ombre', b.fx]), frame: r(['aucun', 'aucun', 'coins', b.frame]), motif: r(Banner.MOTIFS.filter(m => !['photo', 'nu'].includes(m))), accent: swap ? r(C2) : a.accent, align: r(['left', 'left', 'center']), ink: null, zoom: r([80, 100, 100, 140]) }; });
        strip(); up(m => { wear(m, mix[0]); m.seed = Math.floor(Math.random() * 9999); }); panel();
      }
      const all = () => { over.replaceChildren(); panel(); strip(); };
      K.quiet(true);
      K.openDlg('Studio', el('div', { class: 'studio' }, el('div', { class: 'left' }, el('div', { class: 'easel' }, art), el('div', { class: 'row' }, el('div', { class: 'tools' }, uB, rB), btn('Mélanger', shuffle, 'go')), ideas), el('div', { class: 'sside' }, tabs, side)), null, 'studio-dlg');
      K.onFont = () => { paint(); thumbs(); strip(); };
      K.dlg.addEventListener('close', () => { K.onFont = null; K.quiet(false); K.renderAll(); }, { once: true });
      go('fond'); strip();
    }
    return { open, wear };
  };
})(self);
