/* Moteur d'Enseigne : modèle, limites Discord, markdown, import, export. Aucun accès au DOM. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make();
  else root.Core = make();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const LIM = { text: 4000, comps: 40, gallery: 10, buttons: 5, label: 80, url: 512, alt: 1024, name: 80, file: 20 * 1024 * 1024 };
  const V2 = 32768, SILENT = 4096;
  const MOTIFS = ['faisceau', 'relief', 'trame', 'echo', 'degrade', 'nu', 'aurore', 'grille', 'orbites', 'vagues', 'blocs', 'eclats', 'pixels', 'photo'];
  const FONTS = ['large', 'normal', 'serre', 'rond', 'affiche', 'enseigne', 'bulle', 'tech', 'feutre', 'pixel', 'chic'];
  // Couleurs à null : automatiques, tirées de la carte. Les décalages sont en pixels sur une image de 1200 de large.
  const LOOK = { bg: null, bg2: null, accent: null, ink: null, align: 'left', font: 'large', size: 'm', photo: '', dim: 45, seed: 0, zoom: 100, force: 100, tsize: 100, tx: 0, ty: 0, upper: false, fx: 'aucun', frame: 'aucun', round: 0, logo: '', lpos: 'gauche', lshape: 'rond', lring: false, ls: 150, lx: 0, ly: 0 };
  const seedOf = t => { let a = 7; for (const c of t) a = (a * 31 + c.charCodeAt(0)) % 9973; return a; };
  let n = 0;
  const uid = () => Date.now().toString(36) + (n++).toString(36) + Math.random().toString(36).slice(2, 6);

  /* ---------- modèle ---------- */
  const str = (v, max = 20000) => (typeof v === 'string' ? v : v == null || typeof v === 'object' ? '' : String(v)).slice(0, max);
  const hex = v => /^#[0-9a-f]{6}$/i.test(v || '') ? v.toLowerCase() : null;
  const banner = (title, sub = '', motif = 'faisceau') => ({ kind: 'banner', title, sub, motif, ...LOOK, seed: seedOf(title), stickers: [], alt: '', spoiler: false });
  const badge = (e = '⭐', n = '') => ({ kind: 'badge', e, n, bg: null, alt: '', spoiler: false });
  const link = (url = '') => ({ kind: 'url', url, alt: '', spoiler: false });

  const make = {
    card: (color, items) => ({ id: uid(), type: 'card', color: color || null, spoiler: false, items: items || [make.text('')] }),
    text: md => ({ id: uid(), type: 'text', md: md || '' }),
    section: (md, side, x) => ({ id: uid(), type: 'section', md: md || '', side: side || 'image', image: side === 'button' ? link() : x || link(), button: side === 'button' ? x : make.button() }),
    gallery: items => ({ id: uid(), type: 'gallery', items: items || [link()] }),
    sep: (line = true, big = false) => ({ id: uid(), type: 'sep', line, big }),
    buttons: items => ({ id: uid(), type: 'buttons', items: items || [make.button()] }),
    button: (label = '', url = '', emoji = '') => ({ label, url, emoji }),
    list: rows => ({ id: uid(), type: 'list', rows: rows || [], view: 'texte', style: 'pastilles', look: {} }),
    message: (name, blocks) => ({ id: uid(), name: name || 'Nouveau message', channel: '', dest: '', who: { name: '', avatar: '' }, silent: false, ping: false, sent: [], updated: Date.now(), blocks: blocks || [make.card('#5865f2')] }),
  };

  const num = (v, a, b, d) => typeof v === 'number' && isFinite(v) ? Math.min(b, Math.max(a, Math.round(v))) : d, one = (v, l, d) => l.includes(v) ? v : d;
  const cleanLook = m => ({ bg: hex(m.bg), bg2: hex(m.bg2), accent: hex(m.accent), ink: hex(m.ink), align: one(m.align, ['left', 'center'], 'left'), font: one(m.font, FONTS, 'large'), size: one(m.size, ['s', 'm', 'l'], 'm'), dim: num(m.dim, 0, 90, 45), seed: num(m.seed, 0, 99999, 0), zoom: num(m.zoom, 40, 250, 100), force: num(m.force, 0, 100, 100), tsize: num(m.tsize, 40, 180, 100), tx: num(m.tx, -900, 900, 0), ty: num(m.ty, -400, 400, 0), upper: !!m.upper, fx: one(m.fx, ['aucun', 'ombre', 'neon', 'contour', 'bloc', 'fondu'], 'aucun'), frame: one(m.frame, ['aucun', 'filet', 'coins', 'barre', 'socle'], 'aucun'), round: num(m.round, 0, 120, 0), logo: str(m.logo, 60), lpos: one(m.lpos, ['gauche', 'droite', 'haut'], 'gauche'), lshape: one(m.lshape, ['rond', 'carre', 'libre'], 'rond'), lring: !!m.lring, ls: num(m.ls, 50, 420, 150), lx: num(m.lx, -1100, 1100, 0), ly: num(m.ly, -400, 400, 0) });
  const cleanMedia = m => {
    m = m && typeof m === 'object' ? m : {};
    const base = { alt: str(m.alt, LIM.alt), spoiler: !!m.spoiler };
    if (m.kind === 'banner') return { kind: 'banner', title: str(m.title, 80), sub: str(m.sub, 120), motif: MOTIFS.includes(m.motif) ? m.motif : 'faisceau', ...cleanLook(m), photo: str(m.photo, 60), stickers: arr(m.stickers).slice(0, 12).map(x => ({ e: str(x && x.e, 16), ref: str(x && x.ref, 60), x: num(x && x.x, -200, 1400, 600), y: num(x && x.y, -200, 720, 180), s: num(x && x.s, 20, 700, 120), r: num(x && x.r, -180, 180, 0) })).filter(x => x.e || x.ref), ...base };
    if (m.kind === 'badge') return { kind: 'badge', e: str(m.e, 16), n: str(m.n, 3), bg: hex(m.bg), ...base };
    if (m.kind === 'file') return { kind: 'file', ref: str(m.ref, 60), name: str(m.name, 120) || 'image.png', ...base };
    return { kind: 'url', url: str(m.url, 4000), ...base };
  };
  const cleanButton = b => ({ label: str(b && b.label, 200), url: str(b && b.url, 2000), emoji: str(b && b.emoji, 80) });
  const arr = v => Array.isArray(v) ? v : [];
  const ID = /^[a-z0-9]{6,40}$/;
  // Les identifiants survivent au nettoyage : c'est ce qui permet de travailler à plusieurs sur les mêmes blocs.
  function cleanBlock(b, inCard, seen = new Set()) {
    if (!b || typeof b !== 'object') return null;
    const id = typeof b.id === 'string' && ID.test(b.id) && !seen.has(b.id) ? b.id : uid(); seen.add(id);
    switch (b.type) {
      case 'card': return inCard ? null : { id, type: 'card', color: hex(b.color), spoiler: !!b.spoiler, items: arr(b.items).map(x => cleanBlock(x, true, seen)).filter(Boolean) };
      case 'text': return { id, type: 'text', md: str(b.md) };
      case 'section': return { id, type: 'section', md: str(b.md), side: b.side === 'button' ? 'button' : 'image', image: cleanMedia(b.image), button: cleanButton(b.button) };
      case 'gallery': return { id, type: 'gallery', items: arr(b.items).slice(0, LIM.gallery).map(cleanMedia) };
      case 'list': return { id, type: 'list', rows: arr(b.rows).slice(0, 200).map(r => ({ st: STATES.includes(r && r.st) ? r.st : 'ok', name: str(r && r.name, 100), deal: str(r && r.deal, 200), icon: str(r && r.icon, 16), ...(r && r.pic ? { pic: str(r.pic, 40) } : {}) })), view: one(b.view, ['texte', 'image'], 'texte'), style: one(b.style, ['pastilles', 'emojis', 'simple'], 'pastilles'), look: b.look && typeof b.look === 'object' ? { bg: hex(b.look.bg), accent: hex(b.look.accent), ink: hex(b.look.ink), font: one(b.look.font, FONTS, 'normal'), ...(b.look.layout === 'vitrine' ? { layout: 'vitrine' } : {}) } : {} };
      case 'sep': return { id, type: 'sep', line: b.line !== false, big: !!b.big };
      case 'buttons': return { id, type: 'buttons', items: arr(b.items).slice(0, LIM.buttons).map(cleanButton) };
    }
    return null;
  }
  /* Tout ce qui vient d'une sauvegarde, d'un lien ou d'un fichier passe ici. */
  function cleanMessage(m) {
    if (!m || typeof m !== 'object' || !Array.isArray(m.blocks)) return null;
    const who = m.who && typeof m.who === 'object' ? m.who : {};
    return {
      id: str(m.id, 40) || uid(), name: str(m.name, 80) || 'Sans nom', channel: str(m.channel, 100), dest: str(m.dest, 60),
      who: { name: str(who.name, 120), avatar: str(who.avatar, 2000) }, silent: !!m.silent, ping: !!m.ping,
      sent: arr(m.sent).filter(s => s && /^\d{15,22}$/.test(s.id) && s.dest).map(s => ({ id: s.id, dest: str(s.dest, 60), channel: str(s.channel, 24), guild: str(s.guild, 24), at: +s.at || 0, ...(s.legacy ? { legacy: true } : {}) })),
      updated: +m.updated || Date.now(), ...(m.raw ? { raw: true } : {}), ...(m.pub && +m.pub.at ? { pub: { at: +m.pub.at, by: str(m.pub.by, 24) } } : {}), blocks: m.blocks.map((seen => b => cleanBlock(b, false, seen))(new Set())).filter(Boolean),
    };
  }

  /* ---------- liste de boutiques ---------- */
  const STATES = ['ok', 'new', 'pause', 'head'], SHOPS = 'tes boutiques';
  const listMd = b => b.rows.length ? b.rows.map(r => {
    const n = r.name.trim(), d = r.deal.trim();
    if (r.st === 'head') return `### ${n}`;
    if (r.st === 'pause') return `${b.style === 'simple' ? '- ' : ''}🟠 ${n}・${d || 'en pause'}`;
    const mark = r.st === 'new' ? '🆕' : b.style === 'emojis' ? r.icon || '🛍️' : b.style === 'simple' ? '-' : '🟢';
    return `${mark} **${n}**${d ? '・' + d : ''}`;
  }).join('\n') : `[[${SHOPS}]]`;
  // Une ligne par boutique, écrite comme on veut : « Amazon 30 % », « Zara : 50% », « Mode : » pour un titre.
  function parseList(text) {
    return str(text).split('\n').map(l => l.trim().replace(/^[-*•]\s+/, '')).filter(Boolean).slice(0, 200).map(l => {
      let st = 'ok'; const m = /^(🟢|🆕|🟠|🔴|#{1,3}\s)\s*/u.exec(l); if (m) { l = l.slice(m[0].length); st = m[1] === '🟢' ? 'ok' : m[1] === '🆕' ? 'new' : m[1][0] === '#' ? 'head' : 'pause'; }
      l = l.replace(/\*\*|~~/g, '').trim();
      if (st === 'head' || /^[^:]+:$/.test(l)) return { st: 'head', name: l.replace(/\s*:$/, ''), deal: '' };
      const cut = /^(.+?)(?:\s*[:|;\t・=]\s*|\s+[-–—]\s+)(.+)$/.exec(l) || /^(.+?)\s+([-−]?\s?\d+(?:[.,]\d+)?\s*(?:%|€|euros?).*)$/i.exec(l) || /^(.+?)\s+\(?((?:en pause|bient[ôo]t|indisponible|en rupture|ferm[ée]e?).*?)\)?$/i.exec(l);
      const name = (cut ? cut[1] : l).trim(), deal = cut ? cut[2].trim() : '';
      if (st === 'ok' && /pause|indispo|rupture|ferm[ée]|bient[ôo]t/i.test(deal)) st = 'pause';
      return { st, name, deal };
    });
  }
  const listText = b => b.rows.map(r => r.st === 'head' ? `${r.name} :` : `${r.st === 'new' ? '🆕 ' : r.st === 'pause' ? '🟠 ' : ''}${r.name}${r.deal ? ' : ' + r.deal : ''}`).join('\n');
  const mdOf = b => b.type === 'list' ? listMd(b) : b.md;

  /* ---------- parcours ---------- */
  function* walk(msg) { for (const b of msg.blocks) { yield { b, list: msg.blocks, card: null }; if (b.type === 'card') for (const c of b.items) yield { b: c, list: b.items, card: b }; } }
  const find = (msg, id) => { for (const x of walk(msg)) if (x.b.id === id) return x; return null; };
  function* medias(msg) { for (const { b, card } of walk(msg)) { if (b.type === 'gallery') for (const m of b.items) yield { m, b, card }; if (b.type === 'section' && b.side === 'image') yield { m: b.image, b, card }; } }

  /* ---------- cases à compléter ---------- */
  function* fields(msg) {
    for (const { b } of walk(msg)) {
      const btns = b.type === 'buttons' ? b.items : b.type === 'section' && b.side === 'button' ? [b.button] : [];
      if (b.md != null) yield { o: b, k: 'md' };
      if (b.type === 'list') for (const r of b.rows) { yield { o: r, k: 'name' }; yield { o: r, k: 'deal' }; }
      for (const x of btns) { yield { o: x, k: 'label' }; yield { o: x, k: 'url', url: true }; }
      for (const m of b.type === 'gallery' ? b.items : b.type === 'section' && b.side === 'image' ? [b.image] : []) if (m.kind === 'banner') { yield { o: m, k: 'title', plain: true }; yield { o: m, k: 'sub', plain: true }; }
      if (b.type === 'list' && !b.rows.length) yield { list: b };
    }
  }
  const holes = msg => [...new Set([...fields(msg)].flatMap(f => f.list ? [SHOPS] : [...f.o[f.k].matchAll(HOLE)].map(m => m[1])))];
  function parseChannel(v) {
    const s = str(v).trim(), l = /^https:\/\/(?:(?:canary|ptb)\.)?discord(?:app)?\.com\/channels\/(\d{15,22})\/(\d{15,22})\/?/.exec(s), i = /^(?:<#)?(\d{15,22})>?$/.exec(s);
    return l ? { guild: l[1], id: l[2] } : i ? { guild: '', id: i[1] } : null;
  }
  /* Remplit les cases. Un salon devient une mention dans un texte et un lien dans un bouton. Sans réponse valable, la case reste. */
  function fill(msg, answers, guild = '') {
    let n = 0;
    for (const f of fields(msg)) {
      if (f.list) { const rows = parseList(answers[SHOPS]); if (rows.length) { f.list.rows = rows; n++; } continue; }
      f.o[f.k] = f.o[f.k].replace(HOLE, (all, label) => {
        const v = str(answers[label]).trim(); if (!v) return all;
        const ch = parseChannel(v); let out = v;
        if (f.url) out = ch ? (ch.guild || guild) ? `https://discord.com/channels/${ch.guild || guild}/${ch.id}` : all : okUrl(v, true) ? v : all;
        else if (ch) out = f.plain ? all : `<#${ch.id}>`;
        if (out !== all) n++; return out;
      });
    }
    return n;
  }

  // Un bouton veut une adresse complète : <#123> ou 123 devient le lien du salon dès que le serveur est connu.
  const bareChannel = u => !/^https?:/i.test(str(u).trim()) && parseChannel(u);
  function fixUrls(msg, guild) { let n = 0; if (guild) for (const f of fields(msg)) if (f.url) { const c = bareChannel(f.o.url); if (c) { f.o.url = `https://discord.com/channels/${guild}/${c.id}`; n++; } } return n; }

  // Chaque image gardée dans le navigateur : fichier envoyé tel quel, ou photo de fond d'une bannière.
  function* refs(msg) {
    for (const { b } of walk(msg)) if (b.type === 'list') for (const r of b.rows) if (r.pic) yield { m: r, k: 'pic', ref: r.pic, img: true };
    for (const { m } of medias(msg)) {
      if (m.kind === 'file') yield { m, k: 'ref', ref: m.ref };
      if (m.kind === 'banner') { for (const k of ['photo', 'logo']) if (m[k]) yield { m, k, ref: m[k], img: true }; for (const s of m.stickers || []) if (s.ref) yield { m: s, k: 'ref', ref: s.ref, img: true }; }
    }
  }

  /* ---------- vers Discord ---------- */
  function parseEmoji(e) {
    const m = /^<(a?):(\w{2,32}):(\d{15,22})>$/.exec((e || '').trim());
    if (m) return { name: m[2], id: m[3], ...(m[1] ? { animated: true } : {}) };
    return e && e.trim() ? { name: e.trim() } : null;
  }
  const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w.-]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase().slice(0, 50);

  // Dans une petite ligne, Discord prend « -# * note » pour une puce. L'aperçu montre l'astérisque : on l'envoie donc protégé, hors blocs de code.
  const sent = t => t.split(/(```[^]*?```)/).map((p, i) => i % 2 ? p : p.replace(/^(\s*-#\s+)([-*])(?=\s)/gm, '$1\\$2')).join('');
  function toPayload(msg) {
    const files = [], paths = {}, used = new Set();
    const media = (m, color) => {
      if (m.kind === 'url') return m.url.trim();
      let name = m.kind === 'badge' ? 'badge.png' : m.kind === 'banner' ? `banniere-${slug(m.title) || 'image'}.png` : slug(m.name) || 'image.png';
      for (let i = 2, base = name; used.has(name); i++) name = base.replace(/(\.\w+)?$/, `-${i}$1`);
      used.add(name);
      files.push({ name, media: m, color });
      return 'attachment://' + name;
    };
    const extras = m => ({ ...(m.alt.trim() ? { description: m.alt.trim() } : {}), ...(m.spoiler ? { spoiler: true } : {}) });
    const button = b => {
      const o = { type: 2, style: 5, url: b.url.trim() }, e = parseEmoji(b.emoji);
      if (b.label.trim()) o.label = b.label.trim();
      if (e) o.emoji = e;
      return o;
    };
    const conv = (b, color) => {
      switch (b.type) {
        case 'list': if (b.view === 'image' && b.rows.some(r => r.st !== 'head')) { let name = 'boutiques.png'; for (let i = 2; used.has(name); i++) name = `boutiques-${i}.png`; used.add(name); files.push({ name, media: { kind: 'wall', rows: b.rows, font: 'normal', ...b.look }, color }); return { type: 12, items: [{ media: { url: 'attachment://' + name }, description: listText(b).replace(/\n/g, ', ').slice(0, LIM.alt) }] }; }
        // sinon la liste part en texte
        case 'text': return { type: 10, content: sent(mdOf(b)) };
        case 'section': return { type: 9, components: [{ type: 10, content: sent(b.md) }], accessory: b.side === 'button' ? button(b.button) : { type: 11, media: { url: media(b.image, color) }, ...extras(b.image) } };
        case 'gallery': return { type: 12, items: b.items.map(m => ({ media: { url: media(m, color) }, ...extras(m) })) };
        case 'sep': return { type: 14, divider: b.line, spacing: b.big ? 2 : 1 };
        case 'buttons': return { type: 1, components: b.items.map(button) };
        case 'card': {
          const o = { type: 17, components: b.items.map(c => conv(c, b.color)) };
          if (b.color) o.accent_color = parseInt(b.color.slice(1), 16);
          if (b.spoiler) o.spoiler = true;
          return o;
        }
      }
    };
    msg.blocks.forEach((b, i) => { paths[i] = b.id; (b.items && b.type === 'card' ? b.items : []).forEach((c, j) => paths[i + '.' + j] = c.id); });
    const payload = { flags: V2 | (msg.silent ? SILENT : 0), components: msg.blocks.map(b => conv(b, null)), allowed_mentions: { parse: msg.ping ? ['users', 'roles', 'everyone'] : [] } };
    if (files.length) payload.attachments = files.map((f, id) => ({ id, filename: f.name }));
    return { payload, files, paths };
  }
  const identity = msg => ({ ...(msg.who.name.trim() ? { username: msg.who.name.trim() } : {}), ...(msg.who.avatar.trim() ? { avatar_url: msg.who.avatar.trim() } : {}) });

  function count(msg) {
    let text = 0, comps = 0;
    for (const { b } of walk(msg)) {
      comps++;
      if (b.type === 'text' || b.type === 'list' && b.view !== 'image') text += mdOf(b).length;
      if (b.type === 'section') { text += b.md.length; comps += 2; }
      if (b.type === 'buttons') comps += b.items.length;
    }
    return { text, comps };
  }

  /* ---------- contrôle avant envoi ---------- */
  const okUrl = (u, extra) => { try { const x = new URL(u.trim()); return /^https?:$/.test(x.protocol) && x.hostname.includes('.') || !!extra && x.protocol === 'discord:'; } catch { return false; } };
  const HOLE = /\[\[([^\[\]\n]{1,80})\]\]/g;
  const SHORT = /(?<![<\w:]|<a)(:[a-z0-9_+-]{2,32}:)(?![\w>])/g;
  const noCode = s => s.replace(/```[^]*?```|`[^`\n]*`|https?:\/\/\S+/g, ' ');

  function validate(msg, opt = {}) {
    const out = [], add = (level, text, id) => out.push({ level, text, id });
    const c = count(msg);
    if (!msg.blocks.length) add('stop', 'Le message est vide. Ajoute une carte ou un texte.');
    if (c.text > LIM.text) add('stop', `${c.text - LIM.text} caractères en trop : Discord s'arrête à ${LIM.text} par message. Clique ici pour le couper en plusieurs messages.`); 
    if (c.comps > LIM.comps) add('stop', `${c.comps - LIM.comps} éléments en trop : Discord s'arrête à ${LIM.comps} par message. Clique ici pour le couper en plusieurs messages.`);
    const name = msg.who.name.trim();
    if (!opt.bot) {
      if (name.length > LIM.name) add('stop', `Le nom affiché dépasse ${LIM.name} caractères.`);
      if (/discord|clyde/i.test(name)) add('stop', 'Discord refuse les noms contenant « discord » ou « clyde ».');
      if (msg.who.avatar.trim() && !okUrl(msg.who.avatar)) add('stop', "L'adresse de l'avatar n'est pas un lien https valide.");
    }
    const holes = {};
    const text = (md, id) => {
      if (!md.trim()) return add('stop', 'Un texte est vide.', id);
      for (const m of md.matchAll(HOLE)) (holes[id] = holes[id] || []).push(m[1]);
      const plain = noCode(md);
      const s = [...plain.matchAll(SHORT)][0];
      if (s) add('warn', `« ${s[1]} » restera écrit tel quel. Mets l'emoji lui-même.`, id);
      const ch = /(?:^|\s)(#[\p{L}][\p{L}\d_-]+)/u.exec(plain);
      if (ch) add('warn', `« ${ch[1]} » ne sera pas cliquable. Utilise le bouton Mention.`, id);
      if (/@(everyone|here)\b/.test(plain) && !msg.ping) add('warn', '@everyone est écrit mais les notifications sont coupées dans les réglages du message.', id);
    };
    const media = (m, id) => {
      if (m.kind === 'url' && !m.url.trim()) add('stop', 'Une image est vide. Choisis une bannière, un fichier ou un lien.', id);
      else if (m.kind === 'url' && !okUrl(m.url)) add('stop', "Une adresse d'image n'est pas un lien https valide.", id);
      if (m.kind === 'file' && opt.hasFile && !opt.hasFile(m.ref)) add('stop', `L'image « ${m.name} » n'est plus dans ce navigateur. Ajoute-la de nouveau.`, id);
      if (m.kind === 'badge' && !m.e.trim() && !m.n.trim()) add('stop', "Un badge n'a ni emoji ni chiffre.", id);
      if (m.kind === 'banner') {
        if (!m.title.trim() && m.motif !== 'photo') add('warn', "Une bannière n'a pas de titre.", id);
        if (m.motif === 'photo' && !m.photo) add('stop', 'Choisis la photo de fond de la bannière.', id);
        else if (m.motif === 'photo' && opt.hasFile && !opt.hasFile(m.photo)) add('stop', "La photo de fond d'une bannière n'est plus dans ce navigateur. Ajoute-la de nouveau.", id);
        for (const x of (m.title + ' ' + m.sub).matchAll(HOLE)) (holes[id] = holes[id] || []).push(x[1]);
      }
    };
    const button = (b, id) => {
      for (const m of (b.label + ' ' + b.url).matchAll(HOLE)) (holes[id] = holes[id] || []).push(m[1]);
      if (!b.label.trim() && !b.emoji.trim()) add('stop', "Un bouton n'a pas de texte.", id);
      if (b.label.trim().length > LIM.label) add('stop', `Un bouton dépasse ${LIM.label} caractères.`, id);
      if (!b.url.trim()) add('stop', `Le bouton « ${b.label || 'sans nom'} » n'a pas de lien.`, id);
      else if (/\[\[/.test(b.url)) return;
      else if (bareChannel(b.url)) add('stop', `Le bouton « ${b.label || 'sans nom'} » vise bien un salon, il manque juste ton serveur. Clique ici pour le donner.`, id);
      else if (!okUrl(b.url, true)) add('stop', `Le lien du bouton « ${b.label || 'sans nom'} » n'est pas valide. Il commence par https://`, id);
      else if (b.url.trim().length > LIM.url) add('stop', `Le lien du bouton « ${b.label} » dépasse ${LIM.url} caractères.`, id);
    };
    for (const { b } of walk(msg)) {
      if (b.type === 'card' && !b.items.length) add('stop', 'Une carte est vide.', b.id);
      if (b.type === 'text') text(b.md, b.id);
      if (b.type === 'list') { text(listMd(b), b.id); if (b.rows.some(r => !r.name.trim())) add('stop', "Une ligne de la liste n'a pas de nom.", b.id); }
      if (b.type === 'section') { text(b.md, b.id); b.side === 'button' ? button(b.button, b.id) : media(b.image, b.id); }
      if (b.type === 'gallery') { if (!b.items.length) add('stop', "Un bloc image n'a pas d'image.", b.id); b.items.forEach(m => media(m, b.id)); if (b.items.length > 1 && b.items.some(m => m.kind === 'banner')) add('warn', 'Discord recadre les images côte à côte. Mets ta bannière seule dans son bloc.', b.id); }
      if (b.type === 'buttons') { if (!b.items.length) add('stop', 'Un bloc boutons est vide.', b.id); b.items.forEach(x => button(x, b.id)); }
    }
    for (const id in holes) add('stop', `À compléter : ${[...new Set(holes[id])].join(', ')}.`, id);
    return out.sort((a, b) => (a.level === 'warn') - (b.level === 'warn'));
  }

  /* Coupe un message trop long entre deux blocs, ou entre deux lignes si un seul texte dépasse. Les cartes gardent leur couleur. */
  function split(msg) {
    const out = [[]], room = () => { const c = count({ blocks: out[out.length - 1] }); return { text: LIM.text - c.text, comps: LIM.comps - c.comps }; };
    const put = (b, card, fresh) => {
      const last = () => out[out.length - 1], cost = count({ blocks: [b] }), left = room(), top = last();
      const shell = card && !(top.length && top[top.length - 1]._of === card.id);
      if (cost.text > left.text || cost.comps + (shell ? 1 : 0) > left.comps) {
        if (!fresh && top.length) { out.push([]); return put(b, card, true); }
        if (b.type === 'list' && cost.text > LIM.text) { const h = b.rows.length >> 1; put({ ...b, rows: b.rows.slice(0, h) }, card, true); return put({ id: uid(), type: 'list', rows: b.rows.slice(h) }, card); }
        if (b.md != null && cost.text > LIM.text) {
          let at = b.md.lastIndexOf('\n', LIM.text - 1); const h = b.md.lastIndexOf('\n#', LIM.text - 1); if (h > LIM.text / 3) at = h; if (at < 1) at = b.md.lastIndexOf(' ', LIM.text - 1); if (at < 1) at = LIM.text;
          const rest = b.md.slice(at).replace(/^\s/, ''); put({ ...b, md: b.md.slice(0, at) }, card, true); return put({ id: uid(), type: 'text', md: rest }, card);
        }
      }
      if (!card) return last().push(b);
      const t = last(); if (!(t.length && t[t.length - 1]._of === card.id)) t.push({ ...card, id: uid(), items: [], _of: card.id });
      t[t.length - 1].items.push(b);
    };
    for (const b of msg.blocks) b.type === 'card' ? b.items.forEach(c => put(c, b)) : put(b, null);
    const trim = l => { while (l.length && l[0].type === 'sep') l.shift(); while (l.length && l[l.length - 1].type === 'sep') l.pop(); return l; };
    return out.map(bs => trim(bs.map(({ _of, ...b }) => b.type === 'card' ? { ...b, items: trim(b.items) } : b).filter(b => b.type !== 'card' || b.items.length))).filter(bs => bs.length);
  }

  /* ---------- markdown Discord ---------- */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const EMOJI = /^(?:\p{RI}\p{RI}|[#*0-9]\uFE0F?\u20E3|(?:\p{Emoji_Presentation}|\p{Extended_Pictographic}\uFE0F?)(?:\p{EMod}|\uFE0F)?(?:\u200D(?:\p{Emoji_Presentation}|\p{Extended_Pictographic})(?:\p{EMod}|\uFE0F)?)*)/u;
  const twemoji = e => { const s = e.includes('\u200D') ? e : e.replace(/\uFE0F/g, ''); return 'https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/svg/' + [...s].map(c => c.codePointAt(0).toString(16)).join('-') + '.svg'; };
  const emojiImg = e => `<img class="d-emoji" src="${twemoji(e)}" alt="${e}" draggable="false">`;
  const customImg = (id, name, anim) => `<img class="d-emoji" src="https://cdn.discordapp.com/emojis/${id}.${anim ? 'gif' : 'webp'}?size=48" alt=":${esc(name)}:" draggable="false">`;
  const STYLES = { t: { timeStyle: 'short' }, T: { timeStyle: 'medium' }, d: { dateStyle: 'short' }, D: { dateStyle: 'long' }, f: { dateStyle: 'long', timeStyle: 'short' }, F: { dateStyle: 'full', timeStyle: 'short' }, s: { dateStyle: 'short', timeStyle: 'short' }, S: { dateStyle: 'short', timeStyle: 'medium' } };
  function when(sec, style, now = Date.now()) {
    const d = new Date(sec * 1000);
    if (isNaN(d)) return 'Date invalide';
    if (style !== 'R') return new Intl.DateTimeFormat('fr-FR', STYLES[style] || STYLES.f).format(d);
    const s = sec - now / 1000, f = new Intl.RelativeTimeFormat('fr', { numeric: 'auto' });
    for (const [u, k] of [['year', 31536000], ['month', 2592000], ['day', 86400], ['hour', 3600], ['minute', 60]]) if (Math.abs(s) >= k) return f.format(Math.round(s / k), u);
    return f.format(Math.round(s), 'second');
  }
  const GUIDE = { customize: 'Salons et rôles', browse: 'Parcourir les salons', guide: 'Guide du serveur', 'linked-roles': 'Rôles liés' };

  function inline(s, ctx) {
    let out = '', m, i = 0;
    const tag = (t, x) => `<${t}>${inline(x, ctx)}</${t}>`;
    const men = (sign, id, kind, unknown) => { const k = (ctx.book || []).find(x => x.id === id && x.kind === kind); const col = kind === 'role' && k && k.color ? ` style="color:${esc(k.color)};background:${esc(k.color)}22"` : ''; return `<span class="d-mention"${col}>${sign}${esc(k ? k.name : unknown)}</span>`; };
    while (i < s.length) {
      const r = s.slice(i), c = r[0], before = s[i - 1] || '';
      m = null;
      if (c === '\\' && (m = /^\\([^\sA-Za-z0-9])/.exec(r))) out += esc(m[1]);
      else if (c === '`' && (m = /^(`+)([^]*?[^`])\1(?!`)/.exec(r))) out += `<code class="d-code">${esc(m[2])}</code>`;
      else if (c === '[' && (m = /^\[\[([^\[\]\n]{1,80})\]\]/.exec(r))) out += `<mark class="d-hole">${esc(m[1])}</mark>`;
      else if (c === '<') {
        if (m = /^<t:(-?\d{1,13})(?::([tTdDfFsSR]))?>/.exec(r)) out += `<span class="d-time">${esc(when(+m[1], m[2] || 'f', ctx.now))}</span>`;
        else if (m = /^<@!?(\d{15,22})>/.exec(r)) out += men('@', m[1], 'user', 'membre');
        else if (m = /^<@&(\d{15,22})>/.exec(r)) out += men('@', m[1], 'role', 'rôle');
        else if (m = /^<#(\d{15,22})>/.exec(r)) out += men('# ', m[1], 'channel', 'salon');
        else if (m = /^<id:([a-z-]+)>/.exec(r)) { if (GUIDE[m[1]]) out += `<span class="d-mention"># ${GUIDE[m[1]]}</span>`; else m = null; }
        else if (m = /^<(a?):(\w{2,32}):(\d{15,22})>/.exec(r)) out += customImg(m[3], m[2], m[1]);
        else if (m = /^<(https?:\/\/[^\s>]+)>/.exec(r)) out += `<span class="d-link">${esc(m[1])}</span>`;
      }
      else if (c === '[' && (m = /^\[((?:\[[^\]]*\]|[^\[\]])+)\]\(<?(https?:\/\/[^\s)>]+)>?(?:\s+"([^"]*)")?\)/.exec(r))) out += `<span class="d-link" title="${esc(m[3] || m[2])}">${inline(m[1], ctx)}</span>`;
      else if (c === 'h' && (m = /^https?:\/\/[^\s<]+[^\s<.,:;"')\]!?*_~|]/.exec(r))) out += `<span class="d-link">${esc(m[0])}</span>`;
      else if (c === '|' && (m = /^\|\|([^]+?)\|\|/.exec(r))) out += `<span class="d-spoiler">${inline(m[1], ctx)}</span>`;
      else if (c === '*' && (m = /^\*\*((?:\\[^]|[^\\])+?)\*\*(?!\*)/.exec(r))) out += tag('strong', m[1]);
      else if (c === '_' && (m = /^__((?:\\[^]|[^\\])+?)__(?!_)/.exec(r))) out += tag('u', m[1]);
      else if (c === '*' && (m = /^\*(?=\S)((?:\*\*|\\[^]|[^*\\])+?)\*(?!\*)/.exec(r))) out += tag('em', m[1]);
      else if (c === '_' && !/\w/.test(before) && (m = /^_(?=\S)((?:__|\\[^]|[^_\\])+?)_(?![\w])/.exec(r))) out += tag('em', m[1]);
      else if (c === '~' && (m = /^~~([^]+?)~~(?!~)/.exec(r))) out += tag('s', m[1]);
      else if (c === '@' && (m = /^@(everyone|here)\b/.exec(r))) out += `<span class="d-mention">${m[0]}</span>`;
      else if (m = EMOJI.exec(r)) { if (/^[#*0-9©®™]$/.test(m[0])) m = null; else out += emojiImg(m[0]); }
      if (m) i += m[0].length;
      else { const w = /^[\p{L} ,.;:!?'’()]+?(?=[^\p{L} ,.;:!?'’()]|h|$)/u.exec(r); const t = w && w[0] && c !== '\\' ? w[0] : String.fromCodePoint(r.codePointAt(0)); out += esc(t); i += t.length; }
    }
    return out;
  }

  function list(lines, ctx) {
    // Un niveau par décalage de deux espaces, comme Discord.
    const items = lines.map(l => { const m = /^(\s*)([-*]|\d+\.)\s+([^]*)$/.exec(l); return { d: Math.floor(m[1].length / 2), num: /\d/.test(m[2]) ? parseInt(m[2]) : 0, t: m[3] }; });
    let i = 0;
    const build = d => {
      const num = items[i].num, tag = num ? 'ol' : 'ul';
      let h = num ? `<ol start="${num}">` : '<ul>';
      while (i < items.length && items[i].d >= d && (items[i].d > d || !!items[i].num === !!num)) {
        if (items[i].d > d) { h = h.replace(/<\/li>$/, ''); h += build(items[i].d) + '</li>'; }
        else h += `<li>${inline(items[i++].t, ctx)}</li>`;
      }
      return h + `</${tag}>`;
    };
    let h = '';
    while (i < items.length) h += build(items[i].d);
    return h;
  }

  function markdown(src, ctx = {}) {
    let html = '', plain = [];
    const flush = () => { if (plain.length) html += `<span class="d-p">${inline(plain.join('\n'), ctx)}</span>`; plain = []; };
    const parts = src.split(/(```[^]+?```)/g);
    parts.forEach((part, k) => {
      const code = /^```(?:([\w+.#-]+)\n)?\n*([^]+?)\n*```$/.exec(part);
      if (code) { flush(); html += `<pre class="d-pre"><code>${esc(code[2])}</code></pre>`; return; }
      let lines = part.split('\n');
      if (k && lines[0] === '') lines.shift();
      if (k < parts.length - 1 && lines[lines.length - 1] === '') lines.pop();
      for (let i = 0; i < lines.length; i++) {
        const l = lines[i]; let m;
        if (m = /^(#{1,3})\s+(\S.*)$/.exec(l)) { flush(); html += `<h${m[1].length} class="d-h">${inline(m[2], ctx)}</h${m[1].length}>`; }
        else if (m = /^-#\s+(\S.*)$/.exec(l)) { flush(); html += `<small class="d-small">${inline(m[1], ctx)}</small>`; }
        else if (/^>>>\s/.test(l)) { flush(); html += `<blockquote>${markdown([l.slice(4), ...lines.slice(i + 1)].join('\n'), ctx)}</blockquote>`; break; }
        else if (/^>\s/.test(l)) { flush(); const q = []; while (i < lines.length && /^>\s/.test(lines[i])) q.push(lines[i++].slice(2)); i--; html += `<blockquote>${markdown(q.join('\n'), ctx)}</blockquote>`; }
        else if (/^\s*([-*]|\d+\.)\s+\S/.test(l)) { flush(); const q = []; while (i < lines.length && /^\s*([-*]|\d+\.)\s+\S/.test(lines[i])) q.push(lines[i++]); i--; html += list(q, ctx); }
        else plain.push(l);
      }
    });
    flush();
    return html;
  }

  /* ---------- import ---------- */
  function fromJSON(input) {
    let j = input;
    if (typeof j === 'string') { try { j = JSON.parse(j.trim().replace(/^```\w*\n|```$/g, '')); } catch { throw new Error("Ce texte n'est pas du JSON valide. Copie-le en entier, accolades comprises."); } }
    if (!j || typeof j !== 'object') throw new Error('Ce JSON ne contient pas de message Discord.');
    const notes = new Set();
    if (j.app === 'enseigne') return { messages: arr(j.messages).map(cleanMessage).filter(Boolean).map(m => ({ ...m, id: uid(), sent: [], dest: '' })), images: j.images && typeof j.images === 'object' ? j.images : {}, notes: [] };
    let list = Array.isArray(j) ? (j[0] && (j[0].embeds || j[0].components || j[0].content || j[0].data) ? j : [{ embeds: j }])
      : Array.isArray(j.messages) ? j.messages : j.data ? [j] : (j.embeds || j.components || j.content) ? [j]
      : (j.title || j.description || j.fields || j.author) ? [{ embeds: [j] }] : j.embed ? [{ content: j.content, embeds: [j.embed] }] : [];
    const med = (o, extra = {}) => ({ kind: 'url', url: str((o && (o.url || o.proxy_url)) || (typeof o === 'string' ? o : '')), alt: str(extra.description, LIM.alt), spoiler: !!extra.spoiler });
    const btn = b => ({ label: str(b.label), url: str(b.url), emoji: b.emoji ? (b.emoji.id ? `<${b.emoji.animated ? 'a' : ''}:${b.emoji.name || 'emoji'}:${b.emoji.id}>` : str(b.emoji.name)) : '' });
    const comp = c => {
      if (!c || typeof c !== 'object') return null;
      switch (c.type) {
        case 17: return make.card(c.accent_color != null ? '#' + (+c.accent_color).toString(16).padStart(6, '0') : null, arr(c.components).map(comp).filter(Boolean));
        case 10: return make.text(str(c.content));
        case 9: {
          const md = arr(c.components).map(x => str(x.content)).join('\n'), a = c.accessory || {};
          if (a.type === 2) { if (a.style === 5) return make.section(md, 'button', btn(a)); notes.add('Un bouton interactif a été retiré : il a besoin du code de ton bot.'); return make.text(md); }
          return make.section(md, 'image', med(a.media, a));
        }
        case 12: return make.gallery(arr(c.items).map(x => med(x.media, x)));
        case 14: return make.sep(c.divider !== false, c.spacing === 2);
        case 1: {
          const l = arr(c.components).filter(b => b.type === 2 && b.style === 5).map(btn);
          if (l.length < arr(c.components).length) notes.add('Des boutons ou menus interactifs ont été retirés : ils ont besoin du code de ton bot.');
          return l.length ? make.buttons(l) : null;
        }
        default: notes.add('Un élément que cet outil ne gère pas a été retiré.'); return null;
      }
    };
    const embed = e => {
      const items = [], out = [];
      if (e.author && e.author.name) out.push('-# ' + (e.author.url ? `[${e.author.name}](${e.author.url})` : e.author.name));
      if (e.title) out.push('## ' + (e.url ? `[${e.title}](${e.url})` : e.title));
      if (e.description) out.push(str(e.description));
      const head = out.join('\n');
      if (e.thumbnail && (e.thumbnail.url || typeof e.thumbnail === 'string')) items.push(make.section(head || '\u200b', 'image', med(e.thumbnail)));
      else if (head) items.push(make.text(head));
      const f = arr(e.fields).filter(x => x && (x.name || x.value));
      if (f.some(x => x.inline)) notes.add("Les champs en colonnes sont passés l'un sous l'autre : ce format de Discord n'a pas de colonnes.");
      if (f.length) items.push(make.text(f.map(x => `**${str(x.name)}**\n${str(x.value)}`).join('\n\n')));
      if (e.image && (e.image.url || typeof e.image === 'string')) items.push(make.gallery([med(e.image)]));
      const t = e.timestamp ? Math.floor(new Date(e.timestamp) / 1000) : NaN;
      const foot = [e.footer && str(e.footer.text), isNaN(t) ? '' : `<t:${t}:f>`].filter(Boolean).join(' • ');
      if (foot) items.push(make.text('-# ' + foot));
      const col = typeof e.color === 'string' ? hex(e.color[0] === '#' ? e.color : '#' + e.color) : e.color != null ? '#' + (+e.color & 0xffffff).toString(16).padStart(6, '0') : null;
      return make.card(col, items);
    };
    const messages = list.map((x, i) => {
      const d = x.data && typeof x.data === 'object' ? x.data : x;
      const blocks = [...(str(d.content).trim() ? [make.text(str(d.content))] : []), ...arr(d.embeds).filter(Boolean).map(embed), ...arr(d.components).map(comp)].filter(Boolean);
      const m = make.message(list.length > 1 ? `Message importé ${i + 1}` : 'Message importé', blocks);
      m.who = { name: str(d.username), avatar: str(d.avatar_url) };
      m.silent = !!(d.flags & SILENT);
      return cleanMessage(m);
    }).filter(m => m && m.blocks.length);
    if (!messages.length) throw new Error('Aucun message trouvé dans ce JSON.');
    return { messages, images: {}, notes: [...notes] };
  }

  /* ---------- code pour un bot ---------- */
  function toJS(msg) {
    const { payload, files } = toPayload(msg);
    const flags = msg.silent ? '[MessageFlags.IsComponentsV2, MessageFlags.SuppressNotifications]' : 'MessageFlags.IsComponentsV2';
    const ind = s => s.replace(/\n/g, '\n  ');
    return `// discord.js 14.19 ou plus récent\nconst { MessageFlags } = require('discord.js');\n\nconst message = {\n  flags: ${flags},\n  components: ${ind(JSON.stringify(payload.components, null, 2))},\n${files.length ? `  files: ${ind(JSON.stringify(files.map(f => './images/' + f.name), null, 2))},\n` : ''}  allowedMentions: ${JSON.stringify(payload.allowed_mentions)},\n};\n\nmodule.exports = message;\n// Dans ton bot : await channel.send(message);\n`;
  }
  function toPy(msg) {
    const { payload, files } = toPayload(msg), q = JSON.stringify, B = v => v ? 'True' : 'False';
    const btn = b => `ui.Button(${[b.label && `label=${q(b.label)}`, `url=${q(b.url)}`, b.emoji && `emoji=${q(b.emoji.id ? `<${b.emoji.animated ? 'a' : ''}:${b.emoji.name}:${b.emoji.id}>` : b.emoji.name)}`].filter(Boolean).join(', ')})`;
    const ex = m => (m.description ? `, description=${q(m.description)}` : '') + (m.spoiler ? ', spoiler=True' : '');
    const conv = (c, p) => {
      const args = l => l.map(x => p + '    ' + x + ',\n').join('');
      switch (c.type) {
        case 10: return `ui.TextDisplay(${q(c.content)})`;
        case 9: return `ui.Section(\n${args([...c.components.map(x => conv(x, p + '    ')), 'accessory=' + (c.accessory.type === 2 ? btn(c.accessory) : `ui.Thumbnail(${q(c.accessory.media.url)}${ex(c.accessory)})`)])}${p})`;
        case 12: return `ui.MediaGallery(\n${args(c.items.map(m => `discord.MediaGalleryItem(${q(m.media.url)}${ex(m)})`))}${p})`;
        case 14: return `ui.Separator(visible=${B(c.divider)}, spacing=discord.SeparatorSpacing.${c.spacing === 2 ? 'large' : 'small'})`;
        case 1: return `ui.ActionRow(\n${args(c.components.map(btn))}${p})`;
        case 17: return `ui.Container(\n${args([...c.components.map(x => conv(x, p + '    ')), ...(c.accent_color != null ? [`accent_colour=0x${c.accent_color.toString(16).padStart(6, '0')}`] : []), ...(c.spoiler ? ['spoiler=True'] : [])])}${p})`;
      }
    };
    return `# discord.py 2.6 ou plus récent\nimport discord\nfrom discord import ui\n\n\ndef message() -> dict:\n    view = ui.LayoutView(timeout=None)\n${payload.components.map(c => `    view.add_item(${conv(c, '    ')})\n`).join('')}    return {\n        "view": view,\n${files.length ? `        "files": [discord.File(p) for p in ${q(files.map(f => 'images/' + f.name))}],\n` : ''}        "allowed_mentions": discord.AllowedMentions.${msg.ping ? 'all' : 'none'}(),\n${msg.silent ? '        "silent": True,\n' : ''}    }\n\n\n# Dans ton bot : await channel.send(**message())\n`;
  }

  /* ---------- adresses et erreurs Discord ---------- */
  function parseWebhook(u) {
    const m = /^https:\/\/(?:(?:canary|ptb)\.)?discord(?:app)?\.com\/api\/(?:v\d+\/)?webhooks\/(\d{15,22})\/([\w-]{20,})\/?(?:\?.*)?$/.exec((u || '').trim());
    return m ? { id: m[1], token: m[2] } : null;
  }
  const parseLink = u => { const m = /^https:\/\/(?:(?:canary|ptb)\.)?discord(?:app)?\.com\/channels\/(\d{15,22})\/(\d{15,22})\/(\d{15,22})\/?$/.exec((u || '').trim()); return m ? { guild: m[1], channel: m[2], id: m[3] } : null; };
  function explain(status, body, bot, paths = {}) {
    const code = body && body.code;
    if (code === 10015 || code === 50027) return { text: "Ce webhook n'existe plus ou son adresse est fausse. Recrée-le dans les réglages du salon, partie Intégrations.", dest: true };
    if (code === 10008) return { text: "Ce message n'existe plus sur Discord. Envoie une nouvelle copie.", gone: true };
    if (code === 10003) return { text: "Ce salon ou ce fil n'existe pas, ou le webhook n'y a pas accès." };
    if (code === 220001 || code === 220003) return { text: "Ce salon est un forum : indique l'identifiant d'un fil dans les options de la destination." };
    if (status === 401) return { text: bot ? 'Le jeton du bot est refusé. Copie-le de nouveau depuis le portail développeur.' : "L'adresse du webhook est refusée.", dest: true };
    if (status === 403) return { text: "Le bot n'a pas le droit d'écrire dans ce salon. Vérifie Voir le salon, Envoyer des messages et Joindre des fichiers." };
    if (status === 413 || code === 40005) return { text: 'Les images sont trop lourdes pour Discord. Réduis-les ou utilise un lien.' };
    if (status >= 500) return { text: 'Discord a un problème en ce moment. Réessaie dans une minute.' };
    if (body && body.errors) {
      let leaf = null, path = [];
      const go = (o, p) => { if (leaf || !o || typeof o !== 'object') return; if (Array.isArray(o._errors) && o._errors[0]) { leaf = o._errors[0].message; path = p; return; } for (const k in o) go(o[k], [...p, k]); };
      go(body.errors, []);
      const nums = path[0] === 'components' ? [path[1], path[2] === 'components' ? path[3] : null].filter(x => /^\d+$/.test(x)) : [];
      return { text: `Discord refuse un élément : ${leaf || body.message}`, id: paths[nums.join('.')] || paths[nums[0]] };
    }
    return { text: `Discord a répondu : ${(body && body.message) || 'erreur ' + status}` };
  }

  return { LIM, MOTIFS, FONTS, LOOK, make, banner, badge, link, uid, cleanMessage, SHOPS, mdOf, parseList, listText, holes, fill, fixUrls, parseChannel, walk, find, medias, refs, toPayload, identity, count, split, validate, markdown, esc, emojiImg, customImg, parseEmoji, fromJSON, toJS, toPy, parseWebhook, parseLink, explain, okUrl, when, hex, HOLE, SHORT };
});
