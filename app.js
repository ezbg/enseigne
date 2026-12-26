/* Interface d'Enseigne. Le modèle et les règles Discord sont dans core.js. */
(function () {
  'use strict';
  const C = Core, API = 'https://discord.com/api/v10', KEY = 'enseigne.v1';
  const $ = s => document.querySelector(s);
  const el = (tag, props = {}, ...kids) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (v == null || v === false) continue;
      if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else if (k === 'html') e.innerHTML = v;
      else if (k === 'value' || k === 'checked') e[k] = v;
      else if (k === 'style') e.style.cssText = v;
      else e.setAttribute(k, v === true ? '' : v);
    }
    e.append(...kids.flat(9).filter(x => x != null && x !== false));
    return e;
  };
  const I = {
    pic: '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="m5 17 5-5 4 4 2-2 3 3M15 9.5h.01"/>',
    undo: '<path d="M4 9h11a5 5 0 0 1 0 10h-5M8 5 4 9l4 4"/>', redo: '<path d="M20 9H9a5 5 0 0 0 0 10h5M16 5l4 4-4 4"/>',
    up: '<path d="m6 14 6-6 6 6"/>', down: '<path d="m6 10 6 6 6-6"/>', bin: '<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>', close: '<path d="m6 6 12 12M18 6 6 18"/>', copy: '<path d="M9 9h11v11H9zM5 15H4V4h11v1"/>',
    ext: '<path d="M14 5h5v5M19 5l-9 9M17 14v5H5V7h5"/>', list: '<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>', quote: '<path d="M5 5v14M10 8h9M10 12h9M10 16h6"/>', link: '<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>',
    smile: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14a4 4 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/>', clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>', eye: '<path d="M3 3l18 18M10 6a10 10 0 0 1 11 6 13 13 0 0 1-3 4M6 8a12 12 0 0 0-3 4c2 4 5 6 9 6 1 0 2 0 3-.5"/>',
  };
  const P = {
    card: '<rect x="3" y="2" width="30" height="20" rx="3"/><path d="M4.5 3v18" stroke-width="3.5"/><path d="M12 9h15M12 15h10"/>', text: '<path d="M4 5h28M4 12h28M4 19h17"/>', section: '<path d="M3 5h15M3 12h15M3 19h10"/><rect x="23" y="5" width="10" height="13" rx="2"/>',
    banner: '<rect x="2" y="4" width="32" height="16" rx="3"/><path d="M8 12h14" stroke-width="4"/>', image: '<rect x="4" y="2" width="28" height="20" rx="3"/><path d="m5 18 8-7 6 5 4-3 8 6"/>', list: '<path d="M12 5h20M12 12h20M12 19h13"/><path d="M4 5h.01M4 12h.01M4 19h.01" stroke-width="4.5"/>', sep: '<path d="M2 12h32"/><path d="M8 4h20M8 20h20" opacity=".35"/>', buttons: '<rect x="2" y="6" width="19" height="12" rx="4"/><path d="M27 8h6M27 16h6M30 5v0" opacity=".5"/>',
  };
  const svg = (n, w = 20) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
  const pic = n => `<svg viewBox="0 0 36 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
  const EMOJIS = '🎉 tada fete|✅ white_check_mark oui valide|❌ x non croix|⚠️ warning attention|🔥 fire feu|⭐ star etoile|✨ sparkles brillant|💎 gem diamant|👑 crown couronne|🏆 trophy trophee|🥇 first_place or premier|🥈 second_place argent|🥉 third_place bronze|🎁 gift cadeau|🎫 ticket billet|🎟️ tickets|📣 mega annonce|📢 loudspeaker annonce|🔔 bell cloche|🔕 no_bell silence|📌 pushpin epingle|📍 round_pushpin lieu|📜 scroll reglement regles|📋 clipboard liste|📝 memo note|📖 book livre|📚 books|📦 package colis commande|🚚 truck livraison|🛒 shopping_cart panier|🛍️ shopping_bags achats|🏷️ label prix etiquette|💸 money_with_wings argent|💰 moneybag sac|💵 dollar billet|💶 euro|💳 credit_card carte|🧾 receipt recu|📈 chart_with_upwards_trend hausse|📉 chart_with_downwards_trend baisse|⏰ alarm_clock reveil|⏳ hourglass_flowing_sand attente|📅 date calendrier|🕐 clock1 heure|🔒 lock cadenas|🔓 unlock ouvert|🔑 key cle|🛡️ shield protection|⚖️ balance_scale justice|🚫 no_entry_sign interdit|⛔ no_entry stop|🔞 underage|🔨 hammer ban marteau|🚨 rotating_light alerte|❗ exclamation|❓ question|💡 bulb idee|ℹ️ information_source info|🔗 link lien|🌐 globe_with_meridians web|💬 speech_balloon message|💭 thought_balloon|✉️ envelope mail|📩 envelope_with_arrow mp|📷 camera photo|🎥 movie_camera video|🎮 video_game jeu|🎧 headphones casque|🎵 musical_note musique|💻 computer ordinateur|📱 mobile_phone iphone telephone|⚙️ gear reglages|🤖 robot bot|🚀 rocket fusee|⚡ zap eclair|💥 boom explosion|💯 100|👋 wave salut|👍 thumbsup oui|👎 thumbsdown non|👏 clap bravo|🙏 pray merci|💪 muscle force|🤝 handshake partenaire parrainage|👉 point_right droite|👈 point_left gauche|👇 point_down bas|👆 point_up_2 haut|👀 eyes regarde|👤 bust_in_silhouette membre|👥 busts_in_silhouette membres|😀 grinning sourire|😄 smile|😂 joy rire|😅 sweat_smile|😉 wink|😍 heart_eyes|😎 sunglasses|🤔 thinking|😢 cry triste|😡 rage colere|🥳 partying_face fete|🤯 exploding_head|😴 sleeping|❤️ heart coeur rouge|🧡 orange_heart|💛 yellow_heart|💚 green_heart|💙 blue_heart|💜 purple_heart|🖤 black_heart|🤍 white_heart|🔴 red_circle rouge|🟠 orange_circle|🟡 yellow_circle jaune|🟢 green_circle vert disponible|🔵 blue_circle bleu|🟣 purple_circle|⚫ black_circle noir|⚪ white_circle blanc|▶️ arrow_forward|➡️ arrow_right fleche|⬇️ arrow_down|⬆️ arrow_up|🔹 small_blue_diamond|🔸 small_orange_diamond|1️⃣ one un|2️⃣ two deux|3️⃣ three trois|4️⃣ four quatre|5️⃣ five cinq|6️⃣ six|7️⃣ seven|8️⃣ eight|9️⃣ nine|🔟 keycap_ten dix|🆕 new nouveau|🆓 free gratuit|🍕 pizza|🍔 hamburger|☕ coffee cafe|👟 athletic_shoe chaussure|👕 shirt vetement|🌍 earth_africa monde|🇫🇷 flag_fr france|🇧🇪 flag_be belgique|🇨🇭 flag_ch suisse|🎄 christmas_tree noel|🎅 santa noel|❄️ snowflake hiver'.split('|').map(x => { const [e, ...k] = x.split(' '); return { e, k }; });
  const CODES = Object.fromEntries(EMOJIS.map(x => [x.k[0], x.e]));
  const SWATCHES = ['#5865f2', '#3e9bff', '#12a594', '#30a46c', '#a3c93a', '#f5a524', '#f76b15', '#e5484d', '#d6409f', '#8e4ec6', '#dfe0e2'];
  const NAMES = ['Bleu Discord', 'Azur', 'Turquoise', 'Vert', 'Citron', 'Ambre', 'Orange', 'Rouge', 'Rose', 'Violet', 'Blanc'];
  const KIND = { card: 'Carte', text: 'Texte', section: 'Texte avec image ou bouton', gallery: 'Image', list: 'Liste de boutiques', sep: 'Séparateur', buttons: 'Boutons' };
  const MOTIF = { faisceau: 'Faisceau', relief: 'Relief', trame: 'Trame', echo: 'Écho', degrade: 'Dégradé', nu: 'Uni', aurore: 'Aurore', grille: 'Horizon', orbites: 'Orbites', vagues: 'Vagues', blocs: 'Blocs', eclats: 'Éclats', pixels: 'Pixels', photo: 'Ta photo' };

  /* ---------- état et sauvegarde ---------- */
  let S, sel = null, storageOk = true, botToken = '', botInfo = null, lastJSON = '';
  const hist = new Map(); let lastTag = '', lastAt = 0;
  const files = new Map(); // ref -> { blob, url }
  const fresh = () => ({ msgs: [], cur: '', dests: [], book: [], emojis: [], answers: {}, brand: { name: '', logo: '', avatar: '', members: 0, colors: [], look: -1, onBanner: true, sign: true }, prefs: { theme: 'dark', phone: false } });
  function clean(j) {
    const s = fresh(), A = v => Array.isArray(v) ? v : [], id = v => /^\d{15,22}$/.test(v);
    if (!j || typeof j !== 'object') return s;
    s.msgs = A(j.msgs).map(C.cleanMessage).filter(Boolean);
    s.cur = s.msgs.some(m => m.id === j.cur) ? j.cur : '';
    s.dests = A(j.dests).filter(d => d && d.id && (d.kind === 'bot' ? id(d.channel) : d.hook && id(d.hook.id) && d.hook.token)).map(d => ({ ...d, label: String(d.label || 'Salon'), thread: id(d.thread) ? d.thread : '' }));
    s.book = A(j.book).filter(b => b && id(b.id) && ['role', 'channel', 'user'].includes(b.kind)).map(b => ({ id: b.id, kind: b.kind, name: String(b.name || '?').slice(0, 100), color: C.hex(b.color) }));
    s.emojis = A(j.emojis).filter(e => e && id(e.id) && /^\w{2,32}$/.test(e.name)).map(e => ({ id: e.id, name: e.name, animated: !!e.animated }));
    if (j.answers && typeof j.answers === 'object') for (const [k, v] of Object.entries(j.answers).slice(0, 200)) if (typeof v === 'string') s.answers[k] = v.slice(0, 4000);
    if (j.brand && typeof j.brand === 'object') { const b = j.brand; s.brand = { name: String(b.name || '').slice(0, 100), logo: String(b.logo || '').slice(0, 60), avatar: C.okUrl(String(b.avatar || '')) ? b.avatar : '', members: +b.members || 0, colors: A(b.colors).map(C.hex).filter(Boolean).slice(0, 4), look: Number.isInteger(b.look) && b.look < 12 ? b.look : -1, onBanner: b.onBanner !== false, sign: b.sign !== false }; }
    if (j.live && /^\w{10,24}$/.test(j.live.room) && /^[\w-]{22}$/.test(j.live.key)) {
      if (j.live.v !== 2) s.oldLive = true; else { const k = j.live.back && clean(j.live.back); s.live = { v: 2, room: j.live.room, key: j.live.key, mine: A(j.live.mine).map(String), ...(j.live.fresh ? { fresh: true } : {}), ...(k ? { back: { book: k.book, emojis: k.emojis, answers: k.answers, brand: k.brand, guild: id(j.live.back.guild) ? j.live.back.guild : '' } } : {}) }; }
    }
    if (j.prefs && ['dark', 'ash', 'light'].includes(j.prefs.theme)) s.prefs = { theme: j.prefs.theme, phone: !!j.prefs.phone, guild: /^\d{15,22}$/.test(j.prefs.guild) ? j.prefs.guild : '', seen: +j.prefs.seen || 0, nick: String(j.prefs.nick || '').slice(0, 24), me: /^[a-z0-9]{6,24}$/.test(j.prefs.me) ? j.prefs.me : '', lang: ['js', 'py', 'json'].includes(j.prefs.lang) ? j.prefs.lang : 'js' };
    return s;
  }
  function load() { let raw = null; try { raw = localStorage.getItem(KEY); } catch { storageOk = false; } lastJSON = raw || ''; try { return clean(JSON.parse(raw)); } catch { return fresh(); } }
  let saveT;
  function save(now) {
    if (asleep) return;
    if (live) live.push();
    clearTimeout(saveT);
    const go = () => { const j = JSON.stringify(S); if (j === lastJSON) return; try { localStorage.setItem(KEY, j); lastJSON = j; } catch { if (storageOk) toast('Ton navigateur bloque la sauvegarde. Utilise « Tout sauvegarder » avant de fermer.'); storageOk = false; } };
    now ? go() : saveT = setTimeout(go, 250);
  }
  addEventListener('pagehide', () => { save(true); if (live) live.gone(); });
  addEventListener('storage', e => { if (e.key !== KEY || !e.newValue || live || asleep) return; clearTimeout(saveT); const cur = S.cur; S = load(); if (S.msgs.some(m => m.id === cur)) S.cur = cur; if (!S.msgs.length) return; loadFiles().then(renderAll); });

  const db = () => new Promise((ok, no) => { const r = indexedDB.open('enseigne', 1); r.onupgradeneeded = () => r.result.createObjectStore('img'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const idb = async (mode, fn) => { const d = await db(); try { return await new Promise((ok, no) => { const t = d.transaction('img', mode), q = fn(t.objectStore('img')); t.oncomplete = () => ok(q && q.result); t.onerror = t.onabort = () => no(t.error); }); } finally { d.close(); } };
  async function loadFiles() {
    try {
      const refs = new Set([S.brand.logo, S.live && S.live.back && S.live.back.brand.logo, ...S.msgs.flatMap(m => [...C.refs(m)].map(x => x.ref))]);
      for (const k of await idb('readonly', s => s.getAllKeys())) {
        if (String(k).startsWith('y:')) { if (!S.live || k !== 'y:' + S.live.room) await idb('readwrite', s => s.delete(k)); continue; }
        if (!refs.has(k)) { if (!files.has(k)) await idb('readwrite', s => s.delete(k)); continue; }
        if (files.has(k)) continue;
        const blob = await idb('readonly', s => s.get(k)); if (blob) files.set(k, { blob, url: URL.createObjectURL(blob) });
      }
      for (const r of new Set([S.brand.logo, ...S.msgs.flatMap(m => [...C.refs(m)].filter(x => x.img).map(x => x.ref))])) if (r) await decode(r).catch(() => {});
    } catch { /* sans base locale, les images restent valables jusqu'à la fermeture */ }
  }
  // Une photo de fond doit être décodée d'avance : le dessin de la bannière est immédiat.
  async function decode(ref) { const f = files.get(ref); if (f && !f.img) f.img = await createImageBitmap(f.blob); }
  const image = ref => (files.get(ref) || {}).img;
  const drawMedia = (m, color, bare) => m.kind === 'wall' ? Banner.wall(m, color, image) : m.kind === 'badge' ? Banner.badge(m, color) : Banner.draw(m, color, bare, image);
  // Les polices de titre se chargent à la demande, puis les images se redessinent.
  const asked = new Map(); let onFont = null;
  const need = f => { if (!asked.has(f)) asked.set(f, document.fonts.load(Banner.css(f, 60), 'Aéç').then(() => { clearTimeout(need.t); need.t = setTimeout(() => { bcache.clear(); renderStage(); if (onFont) onFont(); if (kit.onFont) kit.onFont(); }, 30); }, () => {})); return asked.get(f); };
  async function storeFile(blob, name) {
    if (!/^image\/(png|jpeg|gif|webp)$/.test(blob.type)) throw new Error(`« ${name} » n'est pas une image PNG, JPG, GIF ou WebP.`);
    if (blob.size > C.LIM.file) throw new Error(`« ${name} » pèse ${(blob.size / 1048576).toFixed(1)} Mo. Discord s'arrête à 20 Mo.`);
    const ref = C.uid(); files.set(ref, { blob, url: URL.createObjectURL(blob) });
    try { await idb('readwrite', s => s.put(blob, ref)); } catch { toast("L'image ne sera plus là après la fermeture : le stockage du navigateur est bloqué ou plein."); }
    return { kind: 'file', ref, name: name || 'image.png', alt: '', spoiler: false };
  }

  const msg = () => S.msgs.find(m => m.id === S.cur) || S.msgs[0];
  const snap = () => { const { sent, ...m } = msg(); return JSON.stringify({ m, sel }); };
  const stack = () => { const k = msg().id; if (!hist.has(k)) hist.set(k, { u: [], r: [] }); return hist.get(k); };
  function edit(fn, tag = '') {
    if (inLive()) { // à plusieurs, Yjs garde l'historique : annuler ne touche que mes propres changements
      try { fn(msg()); } catch { renderAll(); return toast('Ce bloc vient de changer chez quelqu\'un d\'autre.'); }
      delete msg().raw; C.fixUrls(msg(), guild()); msg().updated = Date.now(); save(); if (!quiet) renderStage(); return;
    }
    const h = stack(), now = Date.now(), before = snap();
    fn(msg()); delete msg().raw; C.fixUrls(msg(), guild());
    if (!(tag && tag === lastTag && now - lastAt < 1200)) { h.u.push(before); if (h.u.length > 200) h.u.shift(); }
    h.r = []; lastTag = tag; lastAt = now; msg().updated = now;
    save(); if (!quiet) renderStage();
  }
  let quiet = false;
  function travel(from, to) {
    if (inLive()) return from === 'u' ? live.undo(msg().id) : live.redo(msg().id);
    const h = stack(); if (!h[from].length) return;
    h[to].push(snap()); const { m, sel: s } = JSON.parse(h[from].pop());
    Object.assign(msg(), m, { updated: Date.now() }); sel = s; lastTag = ''; save(); renderAll();
  }

  /* ---------- aperçu ---------- */
  const bcache = new Map();
  function bannerURL(m, color) {
    need(m.font || 'normal'); const k = JSON.stringify([{ ...m, alt: 0, spoiler: 0 }, color, (m.kind === 'banner' ? [m.photo, m.logo, ...m.stickers.map(s => s.ref)] : m.kind === 'wall' ? m.rows.map(r => r.pic) : []).map(r => !!r && !!image(r))]);
    if (!bcache.has(k)) { if (bcache.size > 60) bcache.delete(bcache.keys().next().value); bcache.set(k, drawMedia(m, color).toDataURL('image/webp', .92)); }
    return bcache.get(k);
  }
  // Salons fictifs de la vitrine, seulement pour l'affichage.
  const DEMO = Object.entries(Templates.salons).map(([h, name], i) => ({ h, kind: 'channel', id: '10000000000000000' + i, name }));
  const ctx = () => ({ book: [...S.book, ...DEMO] });
  const ph = t => `<span class="d-ph">${t}</span>`;
  function mediaHTML(m, color) {
    if (m.kind === 'badge') return `<img src="${bannerURL(m, color)}" alt="${C.esc(m.alt)}" draggable="false">`;
    if (m.kind === 'banner') return `<img src="${bannerURL(m, color)}" width="1200" height="${Banner.height(m.size)}" alt="${C.esc(m.alt || m.title)}" draggable="false">`;
    const src = m.kind === 'file' ? (files.get(m.ref) || {}).url : C.okUrl(m.url) ? m.url.trim() : '';
    return src ? `<img src="${C.esc(src)}" alt="${C.esc(m.alt)}" draggable="false" referrerpolicy="no-referrer">` : ph(m.kind === 'file' ? 'Image à ajouter de nouveau' : m.url.trim() ? 'Lien incomplet' : 'Image à choisir');
  }
  const emojiHTML = s => { const e = C.parseEmoji(s); return e ? e.id ? C.customImg(e.id, e.name, e.animated) : C.markdown(s) : ''; };
  const btnHTML = b => `<span class="d-btn">${emojiHTML(b.emoji)}<span>${b.label.trim() ? C.esc(b.label) : b.emoji ? '' : 'Bouton'}</span>${svg('ext', 15)}</span>`;
  const md = s => `<div class="d-md">${s.trim() ? C.markdown(s, ctx()) : '<span class="d-small">Texte vide</span>'}</div>`;
  function leafHTML(b, color) {
    switch (b.type) {
      case 'list': if (b.view === 'image' && b.rows.some(r => r.st !== 'head')) return `<div class="d-gal n1"><div class="d-img"><img src="${bannerURL({ kind: 'wall', rows: b.rows, font: 'normal', ...b.look }, color)}" width="1200" height="500" alt="${C.esc(C.listText(b).replace(/\n/g, ', '))}" draggable="false"></div></div>`;
      // sinon la liste s'affiche en texte
      case 'text': return md(C.mdOf(b));
      case 'section': return `<div class="d-sec ${b.side === 'button' ? 'btn' : ''}">${md(b.md)}${b.side === 'button' ? btnHTML(b.button) : `<div class="d-thumb ${b.image.spoiler ? 'spoil' : ''}">${mediaHTML(b.image, color)}</div>`}</div>`;
      case 'gallery': return b.items.length ? `<div class="d-gal n${b.items.length}">${b.items.map(m => `<div class="d-img ${m.spoiler ? 'spoil' : ''}">${mediaHTML(m, color)}</div>`).join('')}</div>` : ph('Image à choisir');
      case 'sep': return `<hr class="d-sep ${b.line ? '' : 'no'} ${b.big ? 'big' : ''}">`;
      case 'buttons': return `<div class="d-btns">${b.items.map(btnHTML).join('') || ph('Aucun bouton')}</div>`;
    }
  }
  const staticHTML = m => m.blocks.map(b => b.type === 'card' ? `<div class="d-card" ${b.color ? `style="--bar:${b.color}"` : ''}><div class="d-kids">${b.items.map(c => `<div>${leafHTML(c, b.color)}</div>`).join('')}</div></div>` : leafHTML(b, null)).join('');

  function sync(parent, blocks, color) {
    const old = new Map([...parent.children].map(e => [e.dataset.id, e]));
    blocks.forEach((b, i) => {
      let e = old.get(b.id); old.delete(b.id);
      if (!e) {
        e = el('div', { class: 'blk t-' + b.type, 'data-id': b.id });
        if (b.type === 'card') { e.classList.add('cardwrap'); e.append(el('div', { class: 'd-card' }, el('div', { class: 'd-kids' }))); }
        else { e.tabIndex = 0; e.setAttribute('role', 'button'); }
      }
      if (b.type === 'card') {
        const c = e.firstChild; if (b.color) c.style.cssText = '--bar:' + b.color; else c.removeAttribute('style');
        c.classList.toggle('spoil', b.spoiler); sync(c.firstChild, b.items, b.color);
        if (!b.items.length) c.firstChild.append(el('div', { class: 'd-empty' }, 'Carte vide. Clique sur un bloc à ajouter.'));
      } else {
        const h = leafHTML(b, color); if (e._h !== h) { e.innerHTML = h; e._h = h; e.setAttribute('aria-label', 'Modifier : ' + KIND[b.type] + (b.md ? ', ' + b.md.replace(/[#*_~`>\[\]]/g, '').replace(/\s+/g, ' ').trim().slice(0, 40) : '')); }
      }
      e.classList.toggle('sel', b.id === sel);
      if (parent.children[i] !== e) parent.insertBefore(e, parent.children[i] || null);
    });
    old.forEach(e => e.remove());
  }
  // Une image qui ne charge pas est remplacée par une explication, un emoji par son caractère.
  document.addEventListener('error', e => { const t = e.target; if (t.tagName !== 'IMG') return; if (t.classList.contains('d-emoji')) t.replaceWith(t.alt); else if (t.closest('.av')) t.replaceWith(initial()); else if (t.closest('.d-img,.d-thumb')) t.outerHTML = ph("Image introuvable à cette adresse"); }, true);

  document.addEventListener('load', e => { const b = e.target.closest && e.target.closest('.blk.sel'); if (b) b.scrollIntoView({ block: 'nearest', behavior: 'instant' }); }, true);

  // Chaque message retient son salon. Sinon on le devine par le nom, jamais au hasard entre plusieurs.
  const key = s => (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const ownDest = m => S.dests.find(d => d.id === m.dest) || S.dests.find(d => m.sent.some(s => s.dest === d.id)) || S.dests.find(d => key(m.channel) && key(d.label) === key(m.channel) && free(d, m)) || (S.dests.length === 1 && free(S.dests[0], m) ? S.dests[0] : undefined);
  // Un salon déjà pris par un autre message n'est jamais proposé tout seul.
  const free = (d, m) => !S.msgs.some(x => x !== m && (x.dest === d.id || x.sent.some(s => s.dest === d.id)));
  const dest = () => ownDest(msg()) || S.dests[0];
  const guild = () => S.prefs.guild || (S.dests.find(d => d.guild) || {}).guild || '';
  const shownName = () => { const d = dest(); return msg().who.name.trim() && !(d && d.kind === 'bot') ? msg().who.name.trim() : d ? d.name || 'Ton bot' : 'Ton serveur'; };
  const initial = () => (shownName().match(/[\p{L}\d]/u) || ['E'])[0].toUpperCase();
  let issues = []; const hole = i => i.text.startsWith('À compléter');
  const checkOpt = () => ({ bot: (dest() || {}).kind === 'bot', hasFile: r => files.has(r) });
  function renderStage() {
    const m = msg(), first = m.blocks.find(b => b.type === 'card' && b.color), x = [...C.walk(m)].find(w => w.b.id === sel);
    const c = Banner.lch((x && (x.card || x.b).color) || (first && first.color)), root = document.documentElement.style;
    let dh = c.h - (parseFloat(root.getPropertyValue('--h')) || 277); dh -= Math.round(dh / 360) * 360;
    if (c.c) root.setProperty('--h', (parseFloat(root.getPropertyValue('--h')) || 277) + dh); root.setProperty('--c', Math.min(.22, c.c));
    sync($('#blocks'), m.blocks, null);
    if (!m.blocks.length) $('#blocks').append(el('div', { class: 'd-empty' }, 'Message vide. Ajoute une carte.'));
    $('#whobtn').textContent = shownName();
    const d = dest(), av = checkOpt().bot ? d.avatar : m.who.avatar.trim() || (d && d.avatar), a = $('#av'), key = av && C.okUrl(av) ? av : initial();
    if (a._k !== key) { a._k = key; a.replaceChildren(C.okUrl(key) ? el('img', { src: key, alt: '', referrerpolicy: 'no-referrer' }) : key); }
    $('#chan').textContent = m.channel || (d ? d.label.replace(/^#/, '') : 'ton-salon');
    const h = inLive() ? { u: Array(live.undos(m.id)), r: Array(live.redos(m.id)) } : stack(); $('#undo').disabled = !h.u.length; $('#redo').disabled = !h.r.length; if (live) { renderPeers(); askImages(); live.here(); }
    issues = C.validate(m, checkOpt());
    const stops = issues.filter(i => i.level === 'stop' && !hole(i)).length, holes = C.holes(m).length, n = C.count(m), mt = $('#meter');
    mt.dataset.l = stops ? 'stop' : issues.length ? 'warn' : 'ok';
    mt.textContent = stops ? `${stops} à corriger` : holes ? `${holes} à compléter` : issues.length ? `${issues.length} à vérifier` : `Prêt, ${n.text} sur ${C.LIM.text}`;
    mt.title = `${n.text} caractères sur ${C.LIM.text}, ${n.comps} éléments sur ${C.LIM.comps}`;
    const on = $('#msgs [aria-current=true]'); if (on) { on.querySelector('b').textContent = m.name; on.querySelector('small').textContent = sub(m); on.querySelector('i').style.cssText = '--dot:' + dot(m); }
    document.querySelectorAll('.issues').forEach(l => l.replaceWith(issueList()));
    for (const f of document.querySelectorAll('[data-count]')) { const w = C.find(m, f.dataset.count); if (w) f.textContent = `${C.mdOf(w.b).length} caractères ici, ${n.text} sur ${C.LIM.text} au total`; }
  }
  const dot = m => (m.blocks.find(b => b.color) || {}).color || '#8a8b93';
  const sub = m => { const a = Math.max(0, ...m.sent.map(s => s.at), m.pub ? m.pub.at : 0); return a ? m.updated > a ? 'Modifié depuis la publication' : 'Publié ' + C.when(a / 1000, 'R') : 'Brouillon'; };

  /* ---------- sélection et panneaux ---------- */
  const desk = $('.desk'), narrow = matchMedia('(max-width:1000px)');
  let panel = null;
  function setPanel(p) {
    panel = narrow.matches ? p : null;
    $('#left').classList.toggle('open', panel === 'add' || panel === 'msgs'); $('#left').classList.toggle('add', panel === 'add'); $('#left').classList.toggle('msgs-on', panel === 'msgs');
    $('#right').classList.toggle('open', panel === 'insp'); desk.classList.toggle('sheet', !!panel);
    document.querySelectorAll('.tabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.tab === panel));
  }
  function select(id, focus) {
    sel = id && C.find(msg(), id) ? id : null; lastTag = '';
    renderStage(); renderInsp();
    if (narrow.matches) setPanel(sel || focus ? 'insp' : null);
    if (sel) { const e = document.querySelector(`.blk[data-id="${sel}"]`); if (e) e.scrollIntoView({ block: 'nearest', behavior: 'instant' }); }
    if (focus === 'bloc') { const e = document.querySelector(`.blk[data-id="${sel}"]`); if (e && !narrow.matches) { if (!e.hasAttribute('tabindex')) e.tabIndex = -1; e.focus({ preventScroll: true }); } }
    else if (focus && !narrow.matches) { const t = $('#insp textarea, #insp input'); if (t) t.focus({ preventScroll: true }); }
  }
  function goHole(id, nth = 0) {
    select(id, true); const w = C.find(msg(), id); if (!w) return;
    const t = $('#insp textarea');
    if (w.b.md != null && t) { const m = [...w.b.md.matchAll(C.HOLE)][nth]; if (m) { t.focus({ preventScroll: true }); t.setSelectionRange(m.index, m.index + m[0].length); return; } }
    const f = [...document.querySelectorAll('#insp input')].find(i => i.value.includes('[[')); if (f) { f.focus({ preventScroll: true }); f.select(); }
  }
  function goIssue(i) {
    if (!i) return select(null, true);
    if (noGuild(i)) return serverDlg();
    if (i.id) return hole(i) ? goHole(i.id) : select(i.id, true);
    if (/en trop :/.test(i.text)) return splitMsg();
    if (noGuild(i)) return serverDlg();
    select(null, true);
  }
  function splitMsg() {
    const m = msg(), at = S.msgs.indexOf(m), parts = C.split(m), name = m.name.slice(0, 70);
    const extra = parts.slice(1).map((blocks, i) => C.cleanMessage({ ...m, id: '', name: `${name} (${i + 2})`, sent: [], blocks }));
    edit(x => { x.blocks = parts[0]; }); S.msgs.splice(at + 1, 0, ...extra); sel = null; save(); renderAll();
    toast(`Coupé en ${parts.length} messages. Publie-les dans l'ordre.`, 'Annuler', () => { S.msgs = S.msgs.filter(x => !extra.includes(x)); S.cur = m.id; travel('u', 'r'); });
  }

  /* ---------- actions sur les blocs ---------- */
  const NEW = {
    card: () => C.make.card(((msg().blocks.filter(b => b.color).pop()) || {}).color || '#5865f2', [C.make.text('')]), text: () => C.make.text(''), list: () => C.make.list(), section: () => C.make.section(''), banner: () => C.make.gallery([C.banner('Titre')]), image: () => C.make.gallery([C.link()]), sep: () => C.make.sep(), buttons: () => C.make.buttons(),
  };
  function add(kind) {
    const b = NEW[kind]();
    edit(m => {
      const w = sel && C.find(m, sel);
      if (b.type === 'card') { const top = w && (w.card || w.b); m.blocks.splice(top ? m.blocks.indexOf(top) + 1 : m.blocks.length, 0, b); }
      else if (w && w.b.type === 'card') w.b.items.push(b);
      else if (w) w.list.splice(w.list.indexOf(w.b) + 1, 0, b);
      else { const c = m.blocks[m.blocks.length - 1]; (c && c.type === 'card' ? c.items : m.blocks).push(b); }
    });
    select(b.type === 'card' ? b.items[0].id : b.id, true);
  }
  function remove(id) {
    const w = C.find(msg(), id); if (!w) return;
    const i = w.list.indexOf(w.b), next = w.list[i + 1] || w.list[i - 1] || w.card;
    edit(() => w.list.splice(i, 1)); sel = null; select(narrow.matches || !next ? null : next.id);
    toast(`${KIND[w.b.type]} supprimé${w.b.type === 'card' || w.b.type === 'gallery' ? 'e' : w.b.type === 'buttons' ? 's' : ''}.`, 'Annuler', () => travel('u', 'r'));
  }
  const refresh = b => { b = JSON.parse(JSON.stringify(b)); b.id = C.uid(); if (b.type === 'card') b.items.forEach(c => c.id = C.uid()); return b; };
  function duplicate(id) { const w = C.find(msg(), id), b = refresh(w.b); edit(() => w.list.splice(w.list.indexOf(w.b) + 1, 0, b)); select(b.id); }
  // D'un cran vers le haut ou le bas, en entrant dans les cartes et en en sortant.
  function step(id, d) {
    const w = C.find(msg(), id), i = w.list.indexOf(w.b), n = w.list[i + d], top = msg().blocks;
    if (!n && !w.card) return;
    edit(() => {
      w.list.splice(i, 1);
      if (!n) top.splice(top.indexOf(w.card) + (d > 0 ? 1 : 0), 0, w.b);
      else if (n.type === 'card' && w.b.type !== 'card') d > 0 ? n.items.unshift(w.b) : n.items.push(w.b);
      else w.list.splice(i + d, 0, w.b);
    }); select(id);
  }
  function moveTo(id, target, after) {
    const w = C.find(msg(), id), t = C.find(msg(), target); if (!w || !t || w.b === t.b) return;
    edit(() => {
      w.list.splice(w.list.indexOf(w.b), 1);
      if (w.b.type === 'card' && t.card) return msg().blocks.splice(msg().blocks.indexOf(t.card) + (after ? 1 : 0), 0, w.b);
      t.list.splice(t.list.indexOf(t.b) + (after ? 1 : 0), 0, w.b);
    }); select(id);
  }

  /* glisser à la souris directement dans l'aperçu */
  let drag = null, justDragged = false;
  $('#blocks').addEventListener('pointerdown', e => { const b = e.target.closest('.blk'); if (b && e.button === 0 && e.pointerType !== 'touch') drag = { id: b.dataset.id, x: e.clientX, y: e.clientY, on: false }; });
  addEventListener('pointermove', e => {
    if (!drag) return;
    if (!drag.on) { if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 7) return; drag.on = true; getSelection().removeAllRanges(); document.querySelector(`.blk[data-id="${drag.id}"]`).classList.add('drag'); document.body.style.userSelect = 'none'; }
    clearDrop(); const sc = $('#scroll'), r = sc.getBoundingClientRect(); if (e.clientY > r.bottom - 40) sc.scrollTop += 12; if (e.clientY < r.top + 40) sc.scrollTop -= 12;
    const isCard = C.find(msg(), drag.id).b.type === 'card';
    let best = null, bd = 1e9;
    for (const n of document.querySelectorAll(isCard ? '#blocks>.blk' : '#blocks .blk:not(.t-card),#blocks>.t-card')) { if (n.dataset.id === drag.id) continue; const q = n.getBoundingClientRect(); for (const [y, after] of [[q.top, false], [q.bottom, true]]) { const d = Math.abs(e.clientY - y) + (n.classList.contains('t-card') && !isCard ? 6 : 0); if (d < bd) { bd = d; best = { n, after }; } } }
    if (best) { drag.to = best; best.n.classList.add(best.after ? 'after' : 'before'); }
  });
  const clearDrop = () => document.querySelectorAll('.before,.after').forEach(n => n.classList.remove('before', 'after'));
  const endDrag = drop => { if (!drag) return; const d = drag; drag = null; clearDrop(); document.body.style.userSelect = ''; document.querySelectorAll('.drag').forEach(n => n.classList.remove('drag')); if (d.on) { justDragged = true; setTimeout(() => justDragged = false); if (drop && d.to) moveTo(d.id, d.to.n.dataset.id, d.to.after); } };
  addEventListener('pointerup', () => endDrag(true)); addEventListener('pointercancel', () => endDrag(false));
  $('#scroll').addEventListener('click', e => {
    if (justDragged || e.target.closest('#whobtn')) return;
    const b = e.target.closest('.blk'); if (!b) return select(null);
    const hole = e.target.closest('.d-hole'); if (hole) return goHole(b.dataset.id, [...b.querySelectorAll('.d-hole')].indexOf(hole));
    select(b.dataset.id, 'bloc');
  });
  $('#scroll').addEventListener('dblclick', e => { const b = e.target.closest('.blk'); if (b) select(b.dataset.id, true); });
  $('#blocks').addEventListener('keydown', e => {
    const b = e.target.closest('.blk'); if (!b || e.target !== b) return; const id = b.dataset.id, foc = i => { const n = document.querySelector(`.blk[data-id="${i}"]`); if (n) n.focus(); };
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(id, true); }
    // Écrire directement après un clic : la frappe part dans le texte du bloc.
    else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) { if (sel !== id) select(id, 'bloc'); const t = $('#insp textarea.main, #insp input:not([type])'); if (t) { t.focus({ preventScroll: true }); t.setSelectionRange(t.value.length, t.value.length); } }
    else if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); remove(id); foc(sel); }
    else if (e.altKey && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) { e.preventDefault(); step(id, e.key === 'ArrowUp' ? -1 : 1); foc(id); }
  });
  /* déposer une image du PC sur l'aperçu */
  const stage = $('.stage');
  for (const t of ['dragover', 'drop']) addEventListener(t, e => { if (e.dataTransfer && [...e.dataTransfer.types].includes('Files')) e.preventDefault(); });
  stage.addEventListener('drop', e => { if (e.dataTransfer.files.length) addFiles([...e.dataTransfer.files]); });
  addEventListener('paste', e => { const f = [...(e.clipboardData ? e.clipboardData.files : [])].filter(f => f.type.startsWith('image/')); if (f.length && !$('#dlg').open && !e.clipboardData.getData('text/plain')) { e.preventDefault(); addFiles(f); return; }
    // Un texte collé hors d'un champ est analysé tout seul.
    const t = e.clipboardData && e.clipboardData.getData('text/plain'); if (t && t.trim() && !$('#dlg').open && !(e.target.closest && e.target.closest('input,textarea,select'))) { e.preventDefault(); pasteDlg(t); } });
  async function addFiles(list) { const items = []; for (const f of list.slice(0, C.LIM.gallery)) try { items.push(await storeFile(f, f.name)); } catch (x) { toast(x.message); } if (!items.length) return; const b = C.make.gallery(items); NEW._ = () => b; add('_'); delete NEW._; }
  let filePick = null;
  $('#file').addEventListener('change', async e => { const list = [...e.target.files]; e.target.value = ''; if (filePick) for (const f of list) try { filePick(await storeFile(f, f.name)); if (!filePick.many) break; } catch (x) { toast(x.message); } });
  const pickFile = (cb, many) => { filePick = cb; cb.many = many; $('#file').multiple = !!many; $('#file').click(); };

  /* ---------- petits composants ---------- */
  const ib = (icon, label, onclick, extra = {}) => el('button', { type: 'button', class: 'icon', 'aria-label': label, title: label, html: svg(icon), onclick, ...extra });
  const btn = (label, onclick, cls = 'small', extra = {}) => el('button', { type: 'button', class: cls, onclick, ...extra }, label);
  const field = (label, input, hint) => { const id = 'f' + C.uid(); input.id = id; return el('div', { class: 'f' }, el('label', { for: id }, label), input, hint && el('p', { class: 'hint' }, hint)); };
  const input = (value, on, extra = {}) => el('input', { value, oninput: e => on(e.target.value), autocomplete: 'off', ...extra });
  const check = (label, checked, on, hint) => el('label', { class: 'chk' }, el('input', { type: 'checkbox', checked, onchange: e => on(e.target.checked) }), el('span', {}, el('b', {}, label), hint && el('span', { class: 'hint' }, hint)));
  const seg = (label, opts, cur, on) => { const g = el('div', { class: 'seg full', role: 'group', 'aria-label': label }); for (const [v, t] of opts) g.append(el('button', { type: 'button', 'aria-pressed': String(v === cur), onclick: () => { g.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', 'false')); g.children[opts.findIndex(o => o[0] === v)].setAttribute('aria-pressed', 'true'); on(v); } }, t)); return g; };
  function toast(text, action, fn) {
    const box = $('#toasts'), t = el('div', { class: 'toast' }, el('span', {}, text), action && btn(action, () => { t.remove(); fn(); }, ''));
    const host = $('#dlg').open ? $('#dlg') : document.body; if (box.parentNode !== host) host.append(box);
    while (box.children.length > (action ? 0 : 1)) box.firstChild.remove(); // un seul « Annuler » à la fois, le bon
    box.append(t); setTimeout(() => t.remove(), action ? 7000 : 4500);
  }
  async function copy(text, ok) { try { await navigator.clipboard.writeText(text); toast(ok); return true; } catch { const t = el('textarea', { value: text, style: 'position:fixed;opacity:0' }); ($('#dlg').open ? $('#dlg') : document.body).append(t); t.select(); const r = document.execCommand('copy'); t.remove(); toast(r ? ok : 'La copie est bloquée par le navigateur. Sélectionne le texte et copie-le.'); return r; } }
  function download(blob, name) { const a = el('a', { href: URL.createObjectURL(blob), download: name }); a.click(); if (/\.(png|jpe?g|gif|webp)$/.test(name)) toast(`${name} est dans tes téléchargements.`); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }

  function issueList() {
    const ul = el('ul', { class: 'issues' });
    if (!issues.length) { ul.append(el('li', { class: 'ok' }, el('span', {}, '', 'Rien à corriger.'))); ul.firstChild.replaceChildren('Rien à corriger.'); return ul; }
    for (const i of issues) ul.append(el('li', { class: hole(i) ? 'warn' : i.level }, i.id || /en trop :/.test(i.text) ? el('button', { type: 'button', onclick: () => { closeDlg(); goIssue(i); } }, el('i'), el('span', {}, i.text)) : el('div', {}, el('i'), el('span', {}, i.text))));
    return ul;
  }

  /* ---------- éditeur de texte ---------- */
  function emojiGrid(onpick) {
    const grid = el('div', { class: 'emos' });
    const draw = q => { q = q.trim().toLowerCase(); grid.replaceChildren(...S.emojis.filter(e => e.name.toLowerCase().includes(q)).map(e => el('button', { type: 'button', 'aria-label': e.name, title: e.name, html: C.customImg(e.id, e.name, e.animated), onclick: () => onpick(`<${e.animated ? 'a' : ''}:${e.name}:${e.id}>`) })), ...EMOJIS.filter(x => !q || x.k.some(k => k.includes(q))).map(x => el('button', { type: 'button', 'aria-label': x.k[x.k.length - 1], title: x.k.join(', '), onclick: () => onpick(x.e) }, x.e))); if (!grid.children.length) grid.append(el('p', { class: 'hint', style: 'grid-column:1/-1' }, 'Aucun emoji avec ce mot.')); };
    draw('');
    return [input('', v => { const m = /^<(a?):(\w{2,32}):(\d{15,22})>$/.exec(v.trim()); if (m) { if (!S.emojis.some(e => e.id === m[3])) S.emojis.unshift({ id: m[3], name: m[2], animated: !!m[1] }); save(); toast(`Emoji ${m[2]} ajouté.`); draw(''); } else draw(v); }, { class: 'in', placeholder: 'Chercher : feu, colis, vert...', 'aria-label': 'Chercher un emoji' }), grid, el('p', { class: 'hint' }, 'Emoji de ton serveur : écris \\:son_nom: dans Discord, puis colle ici le code obtenu.')];
  }
  function mentionPanel(onpick) {
    const box = el('div', { class: 'drawer', style: 'padding:0' }), fmt = b => b.kind === 'role' ? `<@&${b.id}>` : b.kind === 'user' ? `<@${b.id}>` : `<#${b.id}>`;
    const chips = el('div', { class: 'chips' });
    const draw = () => chips.replaceChildren(...S.book.map(b => btn((b.kind === 'channel' ? '# ' : '@') + b.name, () => onpick(fmt(b)))), btn('@everyone', () => onpick('@everyone')), btn('@here', () => onpick('@here')));
    draw();
    let kind = 'channel', name = '', id = '';
    const n = input('', v => name = v, { class: 'in', placeholder: 'Nom, par exemple tickets', 'aria-label': 'Nom à afficher', maxlength: 100 }), d = input('', v => id = v, { class: 'in', placeholder: 'Identifiant, une suite de chiffres', 'aria-label': 'Identifiant Discord', inputmode: 'numeric' });
    box.append(chips, el('details', { open: !S.book.length }, el('summary', {}, 'Ajouter un salon, un rôle ou un membre'), el('div', { class: 'f' }, seg('Type', [['channel', 'Salon'], ['role', 'Rôle'], ['user', 'Membre']], kind, v => kind = v), n, d,
      btn('Ajouter', () => { id = id.replace(/\D/g, ''); if (!/^\d{15,22}$/.test(id)) return toast("L'identifiant contient 17 à 20 chiffres."); const b = { kind, id, name: (name.trim() || 'sans nom').replace(/^[#@]\s*/, ''), color: null }; S.book = [b, ...S.book.filter(x => x.id !== id)]; save(); draw(); renderStage(); onpick(fmt(b)); }),
      el('p', { class: 'hint' }, 'Dans Discord : Paramètres, Avancés, Mode développeur. Ensuite clic droit sur le salon, Copier l\'identifiant.'))));
    return [box];
  }
  function datePanel(onpick) {
    const d = new Date(Date.now() + 3600e3); d.setMinutes(0, 0, 0); let v = new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 16), style = 'F';
    const out = el('p', { class: 'hint' }), secs = () => Math.floor(new Date(v) / 1000), draw = () => out.textContent = isNaN(secs()) ? 'Choisis une date.' : 'Affichera : ' + C.when(secs(), style) + '. Chacun la voit dans son fuseau horaire.';
    draw();
    return [el('input', { type: 'datetime-local', class: 'in', value: v, 'aria-label': 'Date et heure', oninput: e => { v = e.target.value; draw(); } }), seg('Format', [['F', 'Complet'], ['D', 'Date'], ['t', 'Heure'], ['R', 'Dans...']], style, x => { style = x; draw(); }), out, btn('Insérer la date', () => isNaN(secs()) ? toast('Choisis une date valide.') : onpick(`<t:${secs()}:${style}>`))];
  }
  function textEditor(b) {
    const ta = el('textarea', { class: 'main', spellcheck: 'true', 'aria-label': 'Texte du bloc', placeholder: 'Écris ici. Sélectionne un mot pour le mettre en gras.' }); ta.value = b.md;
    const put = tag => edit(() => { const w = C.find(msg(), b.id); w.b.md = ta.value; }, tag || '');
    const wrap = (l, r = l) => { let [s, e] = [ta.selectionStart, ta.selectionEnd], t = ta.value; const on = t.slice(s - l.length, s) === l && t.slice(e, e + r.length) === r && !(l === '*' && t[s - 2] === '*' && t[s - 3] !== '*'); if (on) { ta.setRangeText('', e, e + r.length); ta.setRangeText('', s - l.length, s); ta.setSelectionRange(s - l.length, e - l.length); } else { const x = t.slice(s, e) || 'texte'; ta.setRangeText(l + x + r, s, e); ta.setSelectionRange(s + l.length, s + l.length + x.length); } ta.focus(); put(); };
    const prefix = p => { const t = ta.value, s = t.lastIndexOf('\n', ta.selectionStart - 1) + 1; let e = t.indexOf('\n', ta.selectionEnd); if (e < 0) e = t.length; const strip = /^(#{1,3} |-# |> |[-*] |\d+\. )/, L = t.slice(s, e).split('\n'), same = L.every((l, i) => l.startsWith(p === '1. ' ? i + 1 + '. ' : p)); const r = L.map((l, i) => (same ? '' : p === '1. ' ? i + 1 + '. ' : p) + l.replace(strip, '')).join('\n'); ta.setRangeText(r, s, e); ta.setSelectionRange(s + r.length, s + r.length); ta.focus(); put(); };
    const insert = x => { ta.setRangeText(x, ta.selectionStart, ta.selectionEnd, 'end'); ta.focus({ preventScroll: true }); put(); };
    const drawer = el('div', { class: 'drawer', hidden: true }); let open = '';
    const toggle = (k, make) => e => { const same = open === k; open = same ? '' : k; bar.querySelectorAll('[aria-expanded]').forEach(x => x.setAttribute('aria-expanded', 'false')); drawer.hidden = same; if (!same) { e.currentTarget.setAttribute('aria-expanded', 'true'); drawer.replaceChildren(...make()); } };
    const linkPanel = () => { let u = ''; const s = ta.value.slice(ta.selectionStart, ta.selectionEnd); let t = s; const go = () => { if (!C.okUrl(u)) return toast('Le lien commence par https://'); insert(`[${t.trim() || 'lien'}](${u.trim()})`); }; return [input(t, v => t = v, { class: 'in', placeholder: 'Texte affiché', 'aria-label': 'Texte affiché' }), input('', v => u = v, { class: 'in', type: 'url', placeholder: 'https://', 'aria-label': 'Adresse du lien' }), btn('Insérer le lien', go)]; };
    const B = (label, inner, fn, extra) => el('button', { type: 'button', 'aria-label': label, title: label, html: inner, onmousedown: e => e.preventDefault(), onclick: fn, ...extra });
    const X = { 'aria-expanded': 'false' };
    const bar = el('div', { class: 'bar', role: 'toolbar', 'aria-label': 'Mise en forme' },
      B('Gras', '<b>G</b>', () => wrap('**')), B('Italique', '<i>I</i>', () => wrap('*')), B('Souligné', '<u>S</u>', () => wrap('__')), B('Barré', '<s>B</s>', () => wrap('~~')), B('Texte caché', svg('eye'), () => wrap('||')), B('Code', '<span style="font-family:Consolas,monospace">&lt;/&gt;</span>', () => { const m = ta.value.slice(ta.selectionStart, ta.selectionEnd).includes('\n'); wrap(m ? '```\n' : '`', m ? '\n```' : '`'); }),
      B('Grand titre', 'T1', () => prefix('# ')), B('Titre moyen', 'T2', () => prefix('## ')), B('Petit titre', 'T3', () => prefix('### ')), B('Petit texte gris', '<small>Aa</small>', () => prefix('-# ')), B('Liste', svg('list'), () => prefix('- ')), B('Liste numérotée', '1.', () => prefix('1. ')), B('Citation', svg('quote'), () => prefix('> ')),
      B('Emoji', svg('smile'), toggle('emoji', () => emojiGrid(insert)), X), B('Mention', '@', toggle('men', () => mentionPanel(insert)), X), B('Lien', svg('link'), toggle('link', linkPanel), X), B('Date', svg('clock'), toggle('date', () => datePanel(insert)), X));
    ta.addEventListener('input', () => {
      const p = ta.selectionStart, m = /:([a-z0-9_+]+):$/.exec(ta.value.slice(0, p));
      if (m && CODES[m[1]] && !/<a?$/.test(ta.value.slice(0, m.index))) ta.setRangeText(CODES[m[1]], m.index, p, 'end');
      put('t' + b.id);
    });
    ta.addEventListener('keydown', e => {
      if ((e.key === 'Delete' || e.key === 'Backspace') && !ta.value && !e.repeat && b.type === 'text') { e.preventDefault(); return remove(b.id); }
      if ((e.ctrlKey || e.metaKey) && !e.altKey && { b: 1, i: 1, u: 1 }[e.key.toLowerCase()]) { e.preventDefault(); wrap({ b: '**', i: '*', u: '__' }[e.key.toLowerCase()]); }
      if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && ta.selectionStart === ta.selectionEnd) {
        const p = ta.selectionStart, s = ta.value.lastIndexOf('\n', p - 1) + 1, m = /^(\s*)([-*]|\d+\.)\s(.*)$/.exec(ta.value.slice(s, p)); if (!m) return;
        e.preventDefault(); if (!m[3].trim()) ta.setRangeText('', s, p, 'end'); else ta.setRangeText(`\n${m[1]}${/\d/.test(m[2]) ? parseInt(m[2]) + 1 + '.' : m[2]} `, p, p, 'end'); put('t' + b.id);
      }
    });
    return el('div', { class: 'f' }, bar, drawer, ta, el('p', { class: 'cnt', 'data-count': b.id }));
  }

  /* ---------- éditeur d'image et de bouton ---------- */
  function mediaEditor(get, set, color, head) {
    const box = el('div', { class: 'item' });
    const draw = () => {
      const m = get(), kids = [head && head()];
      const up = (k, v, tag) => edit(() => { get()[k] = v; }, tag);
      kids.push(seg('Source de l\'image', [['banner', 'Bannière'], ['badge', 'Badge'], ['file', 'Fichier'], ['url', 'Lien']], m.kind, k => { if (k === m.kind) return; const base = { alt: m.alt, spoiler: m.spoiler }; if (k === 'file') { pickFile(f => { edit(() => set({ ...f, ...base })); draw(); }); draw(); return; } edit(() => set(k === 'badge' ? { ...C.badge(), ...base } : k === 'banner' ? { ...C.banner(msg().name.slice(0, 40)), ...base } : { ...C.link(), ...base })); draw(); }));
      if (m.kind === 'banner') {
        const strip = el('div', { class: 'ideas' }), ideas = () => { const L = Banner.looks(brandColors(color())).slice(0, 6); L.forEach(l => need(l.font)); strip.replaceChildren(...L.map(l => { const c = drawMedia(studio.wear({ ...get(), tx: 0, ty: 0 }, l), color()), s = document.createElement('canvas'); s.width = 300; s.height = Math.round(300 * c.height / c.width); s.getContext('2d').drawImage(c, 0, 0, 300, s.height); return el('button', { type: 'button', title: l.name, 'aria-label': `Style ${l.name}`, onclick: () => edit(() => studio.wear(get(), l)) }, s); })); };
        let t; const later = () => { clearTimeout(t); t = setTimeout(ideas, 350); }; ideas();
        kids.push(btn('Ouvrir le studio', () => studio.open(get, color), 'go'), field('Titre', input(m.title, v => { up('title', v, 'bt'); later(); }, { maxlength: 80 })), field('Sous-titre', input(m.sub, v => { up('sub', v, 'bs'); later(); }, { maxlength: 120, placeholder: 'Facultatif' })), el('div', { class: 'f' }, el('span', {}, 'Styles rapides'), strip));
      } else if (m.kind === 'badge') {
        const d = el('div', { class: 'drawer', hidden: true }), pick = btn((m.e || 'Choisir') + "  Changer l'emoji", () => { d.hidden = !d.hidden; if (!d.children.length) d.append(...emojiGrid(x => { if (C.parseEmoji(x).id) return toast('Le badge accepte seulement les emojis classiques.'); up('e', x); draw(); })); });
        const cp = el('input', { type: 'color', value: m.bg || color() || '#8a8b93', 'aria-label': 'Couleur du badge', oninput: e => up('bg', e.target.value, 'bgb') });
        kids.push(pick, d, field('Chiffre dans le coin', input(m.n, v => up('n', v, 'bn'), { maxlength: 3, placeholder: 'Facultatif' })), el('div', { class: 'tint' }, el('label', {}, cp, el('span', {}, 'Couleur')), btn('Auto', () => { up('bg', null); draw(); }, 'small', { disabled: !m.bg })));
      } else if (m.kind === 'file') {
        const f = files.get(m.ref); kids.push(el('button', { type: 'button', class: 'drop', onclick: () => pickFile(n => { edit(() => set({ ...n, alt: get().alt, spoiler: get().spoiler })); draw(); }) }, f ? `${m.name} (${Math.max(1, Math.round(f.blob.size / 1024))} Ko). Changer` : 'Ajouter cette image de nouveau'));
      } else kids.push(field("Adresse de l'image", input(m.url, v => up('url', v, 'mu'), { type: 'url', placeholder: 'https://', inputmode: 'url' }), 'Un lien direct vers une image. Google Drive et les pages web ne marchent pas.'));
      kids.push(el('details', {}, el('summary', {}, 'Description et masquage'), field('Description pour les lecteurs d\'écran', input(m.alt, v => up('alt', v, 'ma'), { maxlength: C.LIM.alt })), check('Masquer comme spoiler', m.spoiler, v => up('spoiler', v))));
      box.replaceChildren(...kids.filter(Boolean));
    };
    draw(); return box;
  }
  function buttonEditor(get, head) {
    const up = (k, v) => edit(() => { get()[k] = v; }, 'b' + k), b = get(); let emo;
    const d = el('div', { class: 'drawer', hidden: true });
    const toChan = () => { const l = guild() ? S.book.filter(x => x.kind === 'channel').slice(0, 12) : []; return l.length ? el('div', { class: 'chips' }, l.map(x => btn('# ' + x.name, e => { const u = `https://discord.com/channels/${guild()}/${x.id}`; up('url', u); e.target.closest('.item').querySelector('.burl').value = u; }))) : null; };
    return el('div', { class: 'item' }, head && head(), field('Texte du bouton', input(b.label, v => up('label', v), { maxlength: C.LIM.label })), field('Lien', input(b.url, v => up('url', v), { placeholder: 'https:// ou un salon', inputmode: 'url', class: 'in burl', onchange: e => { e.target.value = get().url; } }), "Une adresse, ou un salon : son lien, son identifiant et <#...> marchent."), toChan(),
      el('div', { class: 'f' }, el('span', {}, 'Emoji'), el('div', { class: 'row', style: 'justify-content:flex-start' }, emo = btn(b.emoji || 'Choisir', () => { d.hidden = !d.hidden; if (!d.hidden && !d.children.length) d.append(...emojiGrid(x => { up('emoji', x); emo.textContent = x; d.hidden = true; })); }), btn('Retirer', () => { up('emoji', ''); emo.textContent = 'Choisir'; })), d));
  }
  const itemHead = (label, list, i, redraw) => () => el('div', { class: 'row' }, el('b', {}, `${label} ${i + 1}`), list().length > 1 && el('div', { class: 'tools' }, i > 0 && ib('up', `Monter ${label.toLowerCase()} ${i + 1}`, () => { edit(() => list().splice(i - 1, 0, list().splice(i, 1)[0])); redraw(); }), ib('bin', `Supprimer ${label.toLowerCase()} ${i + 1}`, () => { edit(() => list().splice(i, 1)); redraw(); })));

  /* ---------- liste de boutiques ---------- */
  function listEditor(b, get) {
    const box = el('div', { class: 'f', style: 'gap:12px' }), rows = () => get().rows, blank = () => ({ st: 'ok', name: '', deal: '', icon: '' });
    const az = l => l.sort((a, z) => a.name.localeCompare(z.name, 'fr'));
    // Les titres restent en place, chaque partie est triée séparément.
    const sorted = l => { const g = [[]]; for (const r of l) r.st === 'head' ? g.push([r]) : g[g.length - 1].push(r); return g.flatMap(x => x[0] && x[0].st === 'head' ? [x[0], ...az(x.slice(1))] : az(x)); };
    const flat = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
    const setPic = async (i, file) => { const f = file.ref ? file : await storeFile(file, file.name); try { await decode(f.ref); } catch { throw new Error(`« ${f.name} » est illisible.`); } if (!rows()[i]) return; edit(() => { rows()[i].pic = f.ref; get().view = 'image'; }, 'logos'); draw(); };
    // Plusieurs fichiers d'un coup : « nike-logo.png » va tout seul sur la ligne Nike.
    let lost = [], hits = 0, lostT; const place = async f => {
      const n = flat(f.name.replace(/\.\w+$/, '')), i = rows().map((r, k) => [flat(r.name), k, r.st]).filter(([a, , st]) => st !== 'head' && a.length > 1 && n.includes(a)).sort((a, z) => z[0].length - a[0].length).map(a => a[1])[0];
      if (i == null) lost.push(f.name); else try { await setPic(i, f); hits++; } catch { lost.push(f.name); }
      clearTimeout(lostT); lostT = setTimeout(() => { toast(`${hits} ${plural(hits, 'image placée', 'images placées')}.${lost.length ? ` Pas de boutique trouvée pour ${lost.slice(0, 3).join(', ')}${lost.length > 3 ? '...' : ''} : renomme le fichier avec le nom de la boutique.` : ''}`); lost = []; hits = 0; }, 400);
    };
    // À la chaîne : chercher, copier, Ctrl+V, et la boutique suivante arrive toute seule.
    const chain = () => {
      const todo = rows().map((r, i) => i).filter(i => rows()[i].st !== 'head' && rows()[i].name.trim() && !rows()[i].pic); let at = 0, busy = false;
      if (!todo.length) return toast('Toutes tes boutiques ont déjà leur image.');
      const put = async f => { if (busy) return; if (!f) return toast('Ce que tu as copié n\'est pas une image. Fais clic droit sur l\'image, puis Copier l\'image.'); busy = true; try { await setPic(todo[at], f); at++; show(); } catch (x) { toast(x.message); } busy = false; };
      const show = () => {
        const i = todo[at], r = rows()[i]; if (at >= todo.length || !r) { closeDlg(); return toast('Terminé. Ton mur est à jour.'); }
        const go = el('a', { class: 'btn go', target: '_blank', rel: 'noopener noreferrer', href: 'https://www.google.com/search?tbm=isch&q=' + encodeURIComponent(r.name + ' logo png') }, `Chercher ${r.name}`);
        openDlg(`${r.name} (${at + 1} sur ${todo.length})`, [el('ol', { class: 'steps' }, el('li', {}, 'Ouvre la recherche.'), ...(matchMedia('(pointer:coarse)').matches ? ['Appuie longtemps sur le logo choisi, puis Télécharger l\'image.', 'Reviens ici et touche Choisir un fichier.'] : ['Clic droit sur le logo choisi, puis Copier l\'image.', 'Reviens ici et fais Ctrl+V.']).map(t => el('li', {}, t))), go], [btn('Passer', () => { at++; show(); }, ''), btn('Choisir un fichier', () => pickFile(put), '')]); go.focus();
      };
      const onPaste = e => { e.preventDefault(); e.stopPropagation(); put([...e.clipboardData.files].find(f => /^image\//.test(f.type))); };
      show(); addEventListener('paste', onPaste, true); dlg.addEventListener('close', () => removeEventListener('paste', onPaste, true), { once: true });
    };
    const draw = focus => {
      const ta = el('textarea', { style: 'min-height:110px', placeholder: 'Amazon 30 %\nZara : 50 %\nIkea : en pause\nMode :' }); ta.value = C.listText(get());
      const put = (i, k, v) => edit(() => { const r = rows()[i], auto = (Detect.shop(r.name) || {}).icon || ''; r[k] = v; if (k === 'name' && r.icon === auto) r.icon = (Detect.shop(v) || {}).icon || ''; }, 'l' + i + k), act = fn => { edit(() => fn(rows())); draw(); };
      const insert = i => { edit(() => rows().splice(i, 0, blank())); draw(i); };
      const L = get(), look = k => el('input', { type: 'color', class: 'in', value: L.look[k] || (k === 'bg' ? '#22232b' : (C.find(msg(), b.id).card || {}).color || '#5865f2'), 'aria-label': k === 'bg' ? 'Fond du mur' : 'Couleur du mur', oninput: e => edit(() => { get().look[k] = e.target.value; }, 'w' + k) });
      box.replaceChildren(
        el('div', { class: 'f' }, el('span', {}, 'Affichage'), seg('Affichage', [['texte', 'Texte'], ['image', 'Mur en image']], L.view, v => { edit(() => { get().view = v; }); draw(); }), L.view === 'texte' ? seg('Style des lignes', [['pastilles', '🟢 État'], ['emojis', '👟 Catégorie'], ['simple', 'Simple']], L.style, v => edit(() => { get().style = v; get().rows = Detect.enrich(get().rows); })) : seg('Disposition', [['tuiles', 'Tuiles égales'], ['vitrine', 'Vitrine']], L.look.layout || 'tuiles', v => edit(() => { if (v === 'vitrine') get().look.layout = v; else delete get().look.layout; })), L.view === 'image' && el('div', { class: 'pals' }, look('accent'), look('bg'), el('select', { class: 'in', 'aria-label': 'Lettres du mur', onchange: e => edit(() => { get().look.font = e.target.value; }) }, Object.entries(Banner.FONTS).map(([k, f]) => el('option', { value: k, selected: k === (L.look.font || 'normal') }, f[0]))))),
        ...(rows().length ? [el('div', { class: 'row', style: 'justify-content:flex-start' }, btn('Poser les logos un par un', chain, 'go small'), btn('Ajouter des fichiers', () => pickFile(place, true))),
          el('p', { class: 'hint' }, 'Un par un : l\'outil ouvre la recherche, tu copies, tu fais Ctrl+V, la suivante arrive. Avec des fichiers : « nike.png » va tout seul sur Nike.')] : []),
        el('div', { class: 'shops' }, rows().map((r, i) => el('div', { class: 'shop', onpaste: e => { const f = r.st !== 'head' && [...e.clipboardData.files].find(f => /^image\//.test(f.type)); if (!f) return; e.preventDefault(); e.stopPropagation(); setPic(i, f).catch(x => toast(x.message)); } },
          input(r.name, v => put(i, 'name', v), { class: 'in name', placeholder: r.st === 'head' ? 'Titre de la partie' : 'Boutique', 'aria-label': `Nom de la ligne ${i + 1}`, maxlength: 100 }),
          r.st !== 'head' && input(r.deal, v => put(i, 'deal', v), { class: 'in deal', placeholder: r.st === 'pause' ? 'en pause' : 'Réduction', 'aria-label': `Réduction de la ligne ${i + 1}`, maxlength: 200, onkeydown: e => { if (e.key === 'Enter') insert(i + 1); } }),
          el('select', { class: 'in', 'aria-label': `État de la ligne ${i + 1}`, onchange: e => { put(i, 'st', e.target.value); draw(); } }, [['ok', '🟢 Dispo'], ['new', '🆕 Nouveau'], ['pause', '🟠 En pause'], ['head', 'Titre']].map(([v, t]) => el('option', { value: v, selected: v === r.st }, t))),
          el('div', { class: 'tools' }, r.st !== 'head' && (r.pic ? el('button', { type: 'button', class: 'icon', title: 'Retirer l\'image', 'aria-label': `Retirer l'image de ${r.name || 'la ligne ' + (i + 1)}`, onclick: () => act(l => { delete l[i].pic; }) }, files.has(r.pic) ? el('img', { src: files.get(r.pic).url, alt: '', class: 'mini' }) : '×') : ib('pic', `Ajouter une image à ${r.name || 'la ligne ' + (i + 1)}`, () => pickFile(f => setPic(i, f)))), ib('up', `Monter la ligne ${i + 1}`, () => act(l => l.splice(i - 1, 0, l.splice(i, 1)[0])), { disabled: !i }), ib('bin', `Supprimer la ligne ${i + 1}`, () => act(l => l.splice(i, 1))))))),
        el('div', { class: 'row', style: 'justify-content:flex-start' }, btn('Ajouter une boutique', () => insert(rows().length)), rows().length > 1 && [btn('Ranger par catégorie', () => act(l => l.splice(0, l.length, ...Detect.byCategory([...l])))), btn('Trier de A à Z', () => act(l => l.splice(0, l.length, ...sorted([...l]))))]),
        el('details', { open: !rows().length }, el('summary', {}, "Coller ma liste d'un coup"), el('div', { class: 'f' }, ta, el('p', { class: 'hint' }, 'Une boutique par ligne, avec sa réduction. Une ligne qui finit par deux points devient un titre.'), btn('Utiliser cette liste', () => { const l = C.parseList(ta.value); if (!l.length) return ta.focus(); edit(() => { const old = new Map(rows().filter(r => r.pic).map(r => [flat(r.name), r.pic])); get().rows = Detect.enrich(l).map(r => old.has(flat(r.name)) ? { ...r, pic: old.get(flat(r.name)) } : r); }); draw(); }))),
        el('p', { class: 'cnt', 'data-count': b.id }));
      if (focus != null) { const n = box.querySelectorAll('.shop .name')[focus]; if (n) n.focus(); }
    };
    draw(); return box;
  }

  /* ---------- panneau de réglages ---------- */
  function renderInsp() {
    const box = $('#insp'), w = sel && C.find(msg(), sel); box.replaceChildren(closer()); $('#right').scrollTop = 0;
    if (!w) return messagePanel(box);
    const b = w.b, get = () => C.find(msg(), b.id).b, i = w.list.indexOf(b), end = w.list.length - 1;
    const color = () => { const x = C.find(msg(), b.id); return x && x.card ? x.card.color : null; };
    const label = b.type === 'gallery' && b.items.length === 1 && b.items[0].kind === 'banner' ? 'Bannière' : KIND[b.type];
    box.append(el('div', { class: 'ihead' }, el('button', { type: 'button', class: 'crumb', onclick: () => select(w.card ? w.card.id : null, true) }, w.card ? 'Régler la carte et sa couleur' : 'Réglages du message'), el('div', { class: 'row' }, el('h2', {}, label), el('div', { class: 'tools' },
      ib('up', 'Monter', () => step(b.id, -1), { disabled: !i && !w.card }), ib('down', 'Descendre', () => step(b.id, 1), { disabled: i === end && !w.card }), ib('copy', 'Dupliquer', () => duplicate(b.id)), ib('bin', 'Supprimer', () => remove(b.id), { title: 'Supprimer (touche Suppr)' })))));
    if (b.type === 'text') box.append(textEditor(b));
    if (b.type === 'list') box.append(listEditor(b, get));
    if (b.type === 'section') {
      const side = el('div', { class: 'f' }), draw = () => side.replaceChildren(el('span', {}, 'À droite du texte'), seg('À droite du texte', [['image', 'Une image'], ['button', 'Un bouton']], get().side, v => { edit(() => { get().side = v; }); draw(); }), get().side === 'image' ? mediaEditor(() => get().image, v => { get().image = v; }, color) : buttonEditor(() => get().button));
      draw(); box.append(textEditor(b), side);
    }
    if (b.type === 'gallery') {
      const L = () => get().items, wrap = el('div', { class: 'f', style: 'gap:12px' });
      const draw = () => wrap.replaceChildren(...L().map((_, i) => mediaEditor(() => L()[i], v => { L()[i] = v; }, color, L().length > 1 ? itemHead('Image', L, i, draw) : null)), L().length < C.LIM.gallery ? el('div', { class: 'row', style: 'justify-content:flex-start' }, btn('Ajouter des images', () => pickFile(f => { if (L().length >= C.LIM.gallery) return; edit(() => L().push(f)); draw(); }, true)), btn('Par lien', () => { edit(() => L().push(C.link())); draw(); })) : el('p', { class: 'hint' }, 'Discord accepte 10 images par bloc.'));
      draw(); box.append(wrap);
    }
    if (b.type === 'sep') box.append(check('Afficher la ligne', b.line, v => edit(() => { get().line = v; }), 'Sans ligne, il reste un espace vide.'), check('Grand espace', b.big, v => edit(() => { get().big = v; })));
    if (b.type === 'buttons') {
      const L = () => get().items, wrap = el('div', { class: 'f', style: 'gap:12px' });
      const draw = () => wrap.replaceChildren(...L().map((_, i) => buttonEditor(() => L()[i], itemHead('Bouton', L, i, draw))), L().length < C.LIM.buttons ? btn('Ajouter un bouton', () => { edit(() => L().push(C.make.button())); draw(); }) : el('p', { class: 'hint' }, 'Discord accepte 5 boutons par ligne.'), el('p', { class: 'hint' }, 'Ces boutons ouvrent un lien. Un bouton qui déclenche une action a besoin du code de ton bot.'));
      draw(); box.append(wrap);
    }
    if (b.type === 'card') {
      const sw = el('div', { class: 'sw', role: 'group', 'aria-label': 'Couleurs' }), hx = input(b.color || '', v => { const h = C.hex(v[0] === '#' ? v : '#' + v); if (h) { set(h, 'col'); } }, { maxlength: 7, placeholder: 'Aucune', 'aria-label': 'Code couleur' }), cp = el('input', { type: 'color', class: 'in', value: b.color || '#5865f2', 'aria-label': 'Choisir une couleur précise', oninput: e => set(e.target.value, 'col') });
      const set = (h, tag) => { edit(() => { get().color = h; }, tag); if (document.activeElement !== hx) hx.value = h || ''; if (h) cp.value = h; [...sw.children].forEach((x, i) => x.setAttribute('aria-pressed', String((SWATCHES[i] || null) === h))); };
      sw.append(...SWATCHES.map((h, i) => el('button', { type: 'button', style: '--s:' + h, 'aria-label': NAMES[i], title: NAMES[i], 'aria-pressed': String(b.color === h), onclick: () => set(h) })), el('button', { type: 'button', class: 'none', 'aria-label': 'Sans couleur', title: 'Sans couleur', 'aria-pressed': String(!b.color), onclick: () => set(null) }));
      box.append(el('div', { class: 'f' }, el('span', {}, 'Couleur'), sw, el('div', { class: 'pick2' }, cp, el('div', { class: 'f' }, hx))), check('Masquer la carte comme spoiler', b.spoiler, v => edit(() => { get().spoiler = v; })), el('p', { class: 'hint' }, matchMedia('(pointer:coarse)').matches ? 'Touche un bloc dans la carte pour modifier son contenu.' : 'Clique sur un bloc dans la carte pour modifier son contenu, ou fais-le glisser pour le déplacer.'));
    }
    renderStage();
  }
  const closer = () => el('button', { type: 'button', class: 'closepanel', onclick: () => setPanel(null) }, 'Fermer le panneau');
  function messagePanel(box) {
    const m = msg(), d = dest(), bot = d && d.kind === 'bot';
    box.append(el('h2', {}, 'Réglages du message'));
    if (bot) box.append(el('p', { class: 'hint' }, `Publié par ${d.name || 'ton bot'} : son nom et son avatar se changent dans Discord.`));
    else box.append(field('Nom affiché', input(m.who.name, v => edit(x => { x.who.name = v; }, 'wn'), { maxlength: C.LIM.name, placeholder: d ? d.name : 'Celui du webhook' })), field("Lien de l'avatar", input(m.who.avatar, v => edit(x => { x.who.avatar = v; }, 'wa'), { type: 'url', placeholder: 'https:// ou vide pour celui du webhook' })));
    box.append(field('Nom du salon dans l\'aperçu', input(m.channel, v => edit(x => { x.channel = v; }, 'ch'), { maxlength: 100, placeholder: 'ton-salon' })),
      el('div', {}, check('Notifier les personnes mentionnées', m.ping, v => edit(x => { x.ping = v; }), 'Désactivé, @everyone et les rôles s\'affichent sans déranger personne.'), check('Envoi silencieux', m.silent, v => edit(x => { x.silent = v; }), 'Le message arrive sans son ni notification.')),
      el('div', { class: 'f' }, el('span', {}, 'Avant de publier'), issueList()));
    renderStage();
  }

  function renderMsgs() {
    const own = S.live && S.msgs.find(m => mineOnly(m.id));
    $('#msgs').replaceChildren(...S.msgs.flatMap(m => [m === own && el('li', { class: 'sep' }, 'Mes brouillons, pas partagés'), el('li', { class: m === msg() ? 'on' : '', 'data-id': m.id }, el('button', { type: 'button', class: 'pick', 'aria-current': String(m === msg()), onclick: () => { S.cur = m.id; sel = null; save(); renderAll(); $('#scroll').scrollTop = 0; setPanel(null); } }, el('i', { style: '--dot:' + dot(m) }), el('span', {}, el('b', {}, m.name), el('small', {}, sub(m)))),
      el('div', { class: 'tools', style: 'flex-wrap:nowrap;gap:0' }, ib('copy', `Dupliquer ${m.name}`, () => { const c = C.cleanMessage({ ...JSON.parse(JSON.stringify(m)), id: '', name: (m.name + ' copie').slice(0, 80), sent: [] }); S.msgs.splice(S.msgs.indexOf(m) + 1, 0, c); S.cur = c.id; sel = null; save(); renderAll(); }), ib('bin', `Supprimer ${m.name}`, () => { const i = S.msgs.indexOf(m), cur = S.cur; S.msgs.splice(i, 1); if (!S.msgs.length) S.msgs.push(Templates.find(t => t.key === 'vide').build()); if (!S.msgs.some(x => x.id === S.cur)) S.cur = S.msgs[Math.max(0, i - 1)].id; sel = null; save(); renderAll(); toast(`« ${m.name} » supprimé ici. Rien n'a bougé sur Discord.`, 'Annuler', () => { S.msgs.splice(i, 0, m); S.cur = cur; save(); renderAll(); }); })))]).filter(Boolean));
    if (live) renderPeers();
  }
  function renderAll() {
    const sc = $('#screen'); sc.dataset.theme = S.prefs.theme; sc.classList.toggle('phone', S.prefs.phone);
    if (document.activeElement !== $('#msgname')) $('#msgname').value = msg().name;
    if (sel && !C.find(msg(), sel)) sel = null;
    renderMsgs(); renderInsp(); renderStage();
  }

  /* ---------- fenêtres ---------- */
  const dlg = $('#dlg'); let opener = null;
  function openDlg(title, body, foot, big) {
    if (!dlg.open) opener = document.activeElement;
    dlg.className = typeof big === 'string' ? 'big ' + big : big ? 'big' : ''; if ($('#toasts').parentNode === dlg) document.body.append($('#toasts'));
    dlg.replaceChildren(el('div', { class: 'dh' }, el('h2', { id: 'dlgt' }, title), ib('close', 'Fermer', closeDlg)), el('div', { class: 'db' }, ...[body].flat().filter(Boolean)), ...(foot ? [el('div', { class: 'df' }, ...[foot].flat().filter(Boolean))] : []));
    if (!dlg.open) dlg.showModal();
  }
  function closeDlg() { if (dlg.open) dlg.close(); }
  dlg.addEventListener('close', () => { document.body.append($('#toasts')); dlg.replaceChildren(); if (opener && opener.isConnected) opener.focus({ preventScroll: true }); });
  dlg.addEventListener('mousedown', e => { if (e.target === dlg) { const r = dlg.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closeDlg(); } });

  function newDlg() {
    openDlg('Nouveau message', [el('button', { type: 'button', class: 'drop big', onclick: setupDlg }, el('b', {}, "Préparer plusieurs salons d'un coup"), el('span', { class: 'hint' }, 'Tu réponds une fois, tous les messages se remplissent.')), el('div', { class: 'tpls' }, Templates.map(t => { const m = t.build(); fillIn(m, S.answers); dress(m); return el('button', { type: 'button', class: 'tpl', onclick: () => { closeDlg(); m.updated = Date.now(); S.msgs.unshift(m); S.cur = m.id; sel = null; save(); renderAll(); $('#scroll').scrollTop = 0; setPanel(null); } }, el('div', { class: 'thumb', 'aria-hidden': 'true' }, el('div', { class: 'screen', 'data-theme': 'dark', html: staticHTML(m) })), el('b', {}, t.name), el('small', {}, t.why)); }))], null, true);
    scaleThumbs();
  }

  /* ---------- cases à compléter : une réponse sert à tous les messages ---------- */
  const isChan = h => /^salon /.test(h), cap = s => s[0].toUpperCase() + s.slice(1), plural = (n, one, many) => n > 1 ? many : one;
  function holeField(h, answers, on) {
    const set = v => { answers[h] = v; on(); };
    if (h === C.SHOPS) { const t = el('textarea', { style: 'min-height:120px', placeholder: 'Amazon 30 %\nZara : 50 %\nIkea : en pause', oninput: e => set(e.target.value) }); t.value = answers[h] || ''; return field('Tes boutiques, une par ligne', t, 'Tu pourras changer chaque ligne ensuite.'); }
    if (!isChan(h)) return field(cap(h), input(answers[h] || '', set, { maxlength: 300, placeholder: Templates.demo[h] ? 'Par exemple : ' + Templates.demo[h] : '' }));
    const note = el('p', { class: 'hint' }), look = v => { const c = C.parseChannel(v); note.textContent = !v.trim() ? 'Clic droit sur le salon dans Discord, puis Copier le lien.' : !c ? "Ce texte s'affichera mais ne sera pas cliquable. Colle plutôt le lien du salon." : c.guild || guild() ? 'Salon reconnu.' : "Salon reconnu. Pour les boutons, je te demanderai aussi ton serveur."; };
    const i = input(answers[h] || '', v => { look(v); set(v); }, { placeholder: 'https://discord.com/channels/...', inputmode: 'url' }), f = field(cap(h), i); look(i.value); f.append(note);
    const known = S.book.filter(b => b.kind === 'channel').slice(0, 12);
    if (known.length) f.append(el('div', { class: 'chips' }, known.map(b => btn('# ' + b.name, () => { i.value = `<#${b.id}>`; look(i.value); set(i.value); }))));
    return f;
  }
  // Un salon donné par son lien entre dans le carnet : son nom s'affiche partout.
  function meet(answers, names = {}) {
    for (const [h, v] of Object.entries(answers)) {
      const c = C.parseChannel(v); if (!c) continue;
      if (c.guild) S.prefs.guild = c.guild;
      const known = S.book.find(b => b.id === c.id); if (names[h]) { if (known) known.name = names[h]; else S.book.unshift({ kind: 'channel', id: c.id, name: names[h], color: null }); }
      else if (!known) S.book.unshift({ kind: 'channel', id: c.id, name: h.replace(/^salon /, '').replace(/\s+/g, '-'), color: null });
    }
  }
  // Remplit un message et reconnaît les boutiques au passage.
  const fillIn = (m, a, g = guild()) => { const n = C.fill(m, a, g); for (const { b } of C.walk(m)) if (b.type === 'list') b.rows = Detect.enrich(b.rows); return n; };
  // Relie un salon à son rôle, puis complète tous les messages qui l'attendaient.
  function linkChan(hole, value, name) {
    const run = () => { meet({ [hole]: value }, name ? { [hole]: name } : {}); S.answers[hole] = value; S.msgs.forEach(m => { if (fillIn(m, { [hole]: value })) delete m.raw; }); };
    const wait = S.msgs.filter(m => C.holes(m).includes(hole)).length; bulk(run, `${cap(hole)} relié${wait ? ` dans ${wait} ${plural(wait, 'message', 'messages')}` : ''}.${guild() ? '' : ' Pour les boutons, il manque encore ton serveur.'}`);
  }
  // Le serveur vient d'être connu : les boutons qui attendaient un lien complet se remplissent.
  const settle = () => { let n = 0; if (guild()) S.msgs.forEach(m => { const k = fillIn(m, Object.fromEntries(Object.entries(S.answers).filter(([h]) => isChan(h)))) + C.fixUrls(m, guild()); if (k) m.updated = Date.now(); n += k; }); return n; };
  // Il ne manque que le serveur : n'importe quel lien Discord suffit pour le connaître.
  const noGuild = i => /il manque juste ton serveur/.test(i.text);
  function serverDlg() {
    let v = ''; const stat = el('p', { class: 'hint', role: 'status' });
    const go = async () => {
      const c = C.parseChannel(v), d = Detect.detect(v), id = /^\d{17,20}$/.exec(v.trim());
      if (c && c.guild) S.prefs.guild = c.guild; else if (d && d.kind === 'message') S.prefs.guild = C.parseLink(v).guild; else if (id) S.prefs.guild = id[0];
      else if (d && d.kind === 'invite') { stat.textContent = 'Lecture du serveur...'; try { await readInvite(d.code); } catch (e) { stat.textContent = e.message; return; } }
      else { stat.textContent = "Je ne reconnais pas ce lien. Dans Discord : clic droit sur n'importe quel salon, Copier le lien."; return; }
      const n = settle(); save(true); closeDlg(); renderAll(); toast(`Serveur retenu${n ? `, ${n} ${plural(n, 'lien complété', 'liens complétés')}` : ''}.`);
    };
    openDlg('Ton serveur', [field("Un lien d'un de tes salons, ou une invitation", input('', x => { v = x; }, { placeholder: 'https://discord.com/channels/...', onkeydown: e => e.key === 'Enter' && go() }), "Clic droit sur n'importe quel salon dans Discord, puis Copier le lien. Une seule fois suffit pour tous tes boutons."), stat], btn('Valider', go, 'go'));
  }
  const learn = answers => { meet(answers); for (const [h, v] of Object.entries(answers)) if (v.trim()) S.answers[h] = v.trim(); };
  function fillDlg(from) {
    // from : messages tout juste créés depuis un exemple, avec leurs réponses de départ.
    const made = Array.isArray(from) ? from : null, T = made || [msg()], H = [...new Set(T.flatMap(C.holes))].sort((a, b) => isChan(b) - isChan(a)), ans = Object.fromEntries(H.map(h => [h, S.answers[h] || (made && Templates.demo[h]) || ''])), others = S.msgs.filter(m => !T.includes(m) && C.holes(m).some(h => H.includes(h)));
    let all = true;
    const run = () => {
      const only = Object.fromEntries(Object.entries(ans).filter(([, v]) => v.trim())), before = JSON.stringify(S.msgs), cur = S.cur; if (!Object.keys(only).length) return closeDlg();
      learn(only); edit(m => fillIn(m, only)); T.forEach(m => { if (m !== msg()) { fillIn(m, only); delete m.raw; m.updated = Date.now(); } }); if (all) others.forEach(m => { if (fillIn(m, only)) { m.updated = Date.now(); delete m.raw; } });
      save(); closeDlg(); renderAll(); const left = C.holes(msg()).length;
      toast(left ? `Il reste ${left} ${plural(left, 'case', 'cases')} à compléter.` : 'Message complet.', 'Annuler', () => { S.msgs = JSON.parse(before).map(C.cleanMessage).filter(Boolean); S.cur = cur; hist.clear(); sel = null; save(); renderAll(); });
    };
    openDlg(made ? 'Mets tes infos' : 'Compléter le message', [made ? el('p', { class: 'note' }, "Les réponses sont celles de l'exemple. Remplace-les par les tiennes avant de publier.") : null, ...H.map(h => holeField(h, ans, () => {})), others.length ? check(plural(others.length, `Remplir aussi « ${others[0].name} »`, `Remplir aussi les ${others.length} autres messages`), true, v => { all = v; }, 'Les mêmes questions y sont posées.') : null], [btn('Plus tard', closeDlg, 'ghost'), btn('Remplir', run, 'go')]);
  }

  /* ---------- vitrine : des exemples finis, présentés comme sur un vrai serveur ---------- */
  function showDlg(start) {
    const order = ['fonctionnement', 'boutiques', 'gratuite', 'ticket', 'top', 'rayons', 'regles', 'parrainage', 'bienvenue', 'annonce', 'faq'].map(k => Templates.find(t => t.key === k)), mineFirst = order.slice(0, 4); let cur = order.find(t => t.key === start) || order[0], mine = S.brand.look >= 0;
    const all = { ...Templates.demo, ...Object.fromEntries(DEMO.map(d => [d.h, `<#${d.id}>`])) };
    const full = t => { const m = t.build(); fillIn(m, all, '100000000000000000'); return mine ? dress(m) : m; };
    const side = el('nav', { class: 'vside', 'aria-label': 'Salons' }), body = el('div', { class: 'vbody', tabindex: 0, 'aria-label': 'Exemple' }), top = el('div', { class: 'chan' }), scr = el('div', { class: 'screen vscreen', 'data-theme': S.prefs.theme }, side, el('div', { class: 'vmain' }, top, body));
    const chan = t => el('button', { type: 'button', 'aria-current': String(t === cur), onclick: () => { cur = t; paint(); body.scrollTop = 0; } }, el('span', { 'aria-hidden': 'true' }, '#'), el('b', { html: C.markdown(t.channel) }));
    const paint = () => {
      const m = full(cur), name = S.brand.name || 'Ton serveur', av = S.brand.avatar && C.okUrl(S.brand.avatar) ? el('img', { src: S.brand.avatar, alt: '', referrerpolicy: 'no-referrer' }) : name[0].toUpperCase();
      for (const { b } of C.walk(m)) for (const x of [b.look && b.look.font]) if (x) need(x); for (const x of C.medias(m)) if (x.m.font) need(x.m.font);
      side.replaceChildren(el('p', {}, 'Tes salons'), ...mineFirst.map(chan), el('p', {}, "D'autres idées"), ...order.slice(4).map(chan));
      top.replaceChildren(el('span', { 'aria-hidden': 'true' }, '#'), el('b', { html: C.markdown(m.channel) }));
      body.replaceChildren(el('article', { class: 'msg' }, el('div', { class: 'av', 'aria-hidden': 'true' }, av), el('div', { class: 'body' }, el('div', { class: 'who' }, el('b', {}, name), el('span', { class: 'app' }, 'APP'), el('time', {}, $('#now').textContent)), el('div', { class: 'blocks', html: staticHTML(m) }))));
      one.textContent = `Utiliser « ${cur.name} »`;
    };
    const take1 = list => () => { const made = list.map(t => { const m = t.build(); return mine ? dress(m) : m; }); welcome(made); S.cur = made[0].id; sel = null; save(); renderAll(); $('#scroll').scrollTop = 0; setPanel(null); fillDlg(made); };
    const one = btn('', () => take1([cur])(), 'ghost');
    openDlg('Exemples', scr, [S.brand.look >= 0 ? check('Avec le style de mon serveur', mine, v => { mine = v; paint(); }) : null, one, btn(`Utiliser mes ${mineFirst.length} salons`, take1(mineFirst), 'go')], 'vitrine');
    onFont = paint; dlg.addEventListener('close', () => { onFont = null; }, { once: true }); paint();
  }

  /* Plusieurs salons d'un coup : on choisit, on répond une fois, les aperçus se remplissent en direct. */
  // Un modèle jamais touché est remplacé par le nouveau message du même salon, pas doublé.
  const welcome = list => { const ch = new Set(list.map(m => m.channel).filter(Boolean)); S.msgs = S.msgs.filter(m => !(m.raw && !m.sent.length && ch.has(m.channel))); S.msgs.unshift(...list); };
  function setupDlg() {
    const list = ['fonctionnement', 'boutiques', 'gratuite', 'ticket', 'top', 'rayons', 'regles', 'parrainage', 'bienvenue', 'annonce', 'faq'].map(k => Templates.find(t => t.key === k)), on = new Set(['fonctionnement', 'boutiques', 'gratuite', 'ticket']), ans = { ...S.answers };
    let col = null, motif = null, t;
    const chosen = () => list.filter(p => on.has(p.key));
    const build = () => chosen().map(p => { const m = p.build(); fillIn(m, ans); if (!col && !motif) dress(m); else dress(m, null); for (const b of m.blocks) if (col && b.type === 'card') b.color = col; if (motif) for (const x of C.medias(m)) if (x.m.kind === 'banner') x.m.motif = motif; return m; });
    const shots = el('div', { class: 'tpls shots' }), form = el('div', { class: 'f', style: 'gap:16px' });
    const show = () => { meet(ans); shots.replaceChildren(...build().map(m => el('div', { class: 'tpl' }, el('div', { class: 'thumb', 'aria-hidden': 'true' }, el('div', { class: 'screen', 'data-theme': 'dark', html: staticHTML(m) })), el('b', {}, '# ' + m.channel)))); scaleThumbs(); go.disabled = !on.size; go.textContent = plural(on.size, 'Créer le message', `Créer les ${on.size} messages`); };
    const later = () => { clearTimeout(t); t = setTimeout(show, 250); };
    const ask = () => { const H = [...new Set(chosen().flatMap(p => C.holes(p.build())))]; form.replaceChildren(...[...H.filter(isChan), ...H.filter(h => !isChan(h))].map(h => holeField(h, ans, later))); };
    const go = btn('', () => {
      learn(ans); const made = build(); welcome(made); S.cur = made[0].id; sel = null; save(); closeDlg(); renderAll(); $('#scroll').scrollTop = 0; setPanel(null);
      toast(made.some(m => C.holes(m).length) ? `${made.length} ${plural(made.length, 'message créé', 'messages créés')}. Il reste des cases jaunes à compléter.` : `${made.length} ${plural(made.length, 'message prêt', 'messages prêts')} à publier.`);
    }, 'go');
    const sw = el('div', { class: 'sw', role: 'group', 'aria-label': 'Couleur commune' }), pickCol = c => { col = c; [...sw.children].forEach((x, i) => x.setAttribute('aria-pressed', String((SWATCHES[i] || null) === col))); };
    sw.append(...SWATCHES.map((h, i) => el('button', { type: 'button', style: '--s:' + h, 'aria-label': NAMES[i], title: NAMES[i], onclick: () => { pickCol(h); show(); } })), el('button', { type: 'button', class: 'each', 'aria-label': 'Une couleur par salon', title: 'Une couleur par salon', onclick: () => { pickCol(null); show(); } })); pickCol(null);
    const chip = p => { const b = btn(p.name, () => { on.has(p.key) ? on.delete(p.key) : on.add(p.key); b.setAttribute('aria-pressed', String(on.has(p.key))); ask(); show(); }, 'small pickchip', { 'aria-pressed': String(on.has(p.key)) }); return b; };
    const style = el('select', { onchange: e => { motif = e.target.value || null; show(); } }, el('option', { value: '' }, 'Un fond différent par salon'), C.MOTIFS.filter(k => k !== 'photo').map(k => el('option', { value: k }, MOTIF[k])));
    openDlg('Préparer mes salons', el('div', { class: 'setup' }, el('div', { class: 'f', style: 'gap:20px' }, el('div', { class: 'f' }, el('span', {}, 'Quels salons ?'), el('div', { class: 'chips' }, list.map(chip))), el('div', { class: 'f' }, el('span', {}, 'Couleur'), sw), field('Fond des bannières', style), form), shots), go, true);
    ask(); show();
  }
  const scaleThumbs = () => dlg.querySelectorAll('.thumb').forEach(t => { t.firstChild.style.transform = `scale(${t.clientWidth / 560})`; });

  /* ---------- identité du serveur ---------- */
  const brandColors = c => S.brand.colors.length ? S.brand.colors : [c || '#5865f2'];
  const looks = () => Banner.looks(brandColors());
  // Change beaucoup de messages d'un coup, avec un seul retour en arrière.
  function bulk(fn, text) {
    const before = JSON.stringify(S.msgs), cur = S.cur; fn(); S.msgs.forEach(m => { m.updated = Date.now(); }); save(); renderAll();
    toast(text, 'Annuler', () => { S.msgs = JSON.parse(before).map(C.cleanMessage).filter(Boolean); S.cur = cur; hist.clear(); sel = null; save(); renderAll(); });
  }
  function dress(m, L = looks()[S.brand.look]) {
    if (S.brand.sign && S.brand.name) { if (!m.who.name && !/discord|clyde/i.test(S.brand.name)) m.who.name = S.brand.name.slice(0, 80); if (!m.who.avatar) m.who.avatar = S.brand.avatar; }
    if (!L) return m;
    for (const { b } of C.walk(m)) { if (b.type === 'card' && L.card) b.color = L.card; if (b.type === 'list') b.look = { ...(b.look.layout ? { layout: b.look.layout } : {}), bg: L.bg && Banner.lch(L.bg).c < .06 ? L.bg : null, accent: L.card || L.accent, ink: null, font: ['pixel', 'feutre', 'chic'].includes(L.font) ? 'normal' : L.font }; }
    for (const x of C.medias(m)) if (x.m.kind === 'banner') { studio.wear(x.m, L); if (S.brand.onBanner && S.brand.logo && !x.m.logo) Object.assign(x.m, { logo: S.brand.logo, lpos: L.align === 'center' ? 'haut' : 'gauche', lring: true, ls: L.align === 'center' ? 110 : 150 }); }
    return m;
  }
  async function readLogo(ref) { await decode(ref); S.brand.logo = ref; S.brand.colors = Banner.palette(files.get(ref).img); }
  async function readInvite(code) {
    let j; try { j = await call(`/invites/${encodeURIComponent(code)}?with_counts=true`); } catch (e) { throw new Error(e.status === 404 ? "Cette invitation n'existe pas ou a expiré. Crées-en une nouvelle dans Discord." : why(e).text); }
    const g = j.guild; if (!g) throw new Error("Cette invitation ne mène pas à un serveur.");
    Object.assign(S.brand, { name: String(g.name).slice(0, 100), members: +j.approximate_member_count || 0, avatar: g.icon ? `https://cdn.discordapp.com/icons/${g.id}/${g.icon}.png?size=256` : '' }); S.prefs.guild = g.id;
    settle(); if (g.description && !S.answers['ce que fait le serveur en une phrase']) S.answers['ce que fait le serveur en une phrase'] = String(g.description).slice(0, 300);
    const pic = g.icon ? S.brand.avatar.replace('?size=256', '?size=512') : g.banner ? `https://cdn.discordapp.com/banners/${g.id}/${g.banner}.png?size=512` : '';
    S.brand.logo = ''; let ok = false;
    if (pic) try { const f = await storeFile(await (await fetch(pic)).blob(), 'logo.png'); await readLogo(f.ref); if (!g.icon) S.brand.logo = ''; ok = true; } catch { /* le message rendu le dit */ }
    save(true); return ok ? g.icon ? 'Nom, logo et couleurs trouvés.' : 'Nom et couleurs trouvés. Ce serveur n\'a pas de logo.' : "Nom trouvé, mais pas d'image à lire. Ajoute ton logo depuis ton PC pour les couleurs.";
  }
  function brandDlg(code) {
    const B = S.brand, stat = el('p', { class: 'hint', role: 'status' }), card = el('div', { class: 'f', style: 'gap:14px' }), grid = el('div', { class: 'looks' }); let url = typeof code === 'string' ? code : '';
    const sample = () => { const m = [...C.medias(msg())].find(x => x.m.kind === 'banner'); return m ? m.m : C.banner(B.name || 'Ton serveur', 'Voilà ce que ça donne'); };
    const paint = () => {
      const L = looks(); L.forEach(l => need(l.font));
      grid.replaceChildren(...L.map((l, i) => { const m = dress(C.make.message('x', [C.make.card(l.card, [C.make.gallery([{ ...JSON.parse(JSON.stringify(sample())), logo: '' }])])]), l).blocks[0].items[0].items[0]; const c = drawMedia(m, l.card), s = document.createElement('canvas'); s.width = 480; s.height = Math.round(480 * c.height / c.width); s.getContext('2d').drawImage(c, 0, 0, 480, s.height); return el('button', { type: 'button', class: 'look', 'aria-pressed': String(B.look === i), onclick: () => { B.look = i; save(); paint(); } }, s, el('span', {}, l.name)); }));
      go.disabled = B.look < 0;
    };
    const show = () => {
      const f = files.get(B.logo);
      card.replaceChildren(...[el('div', { class: 'ident' }, f ? el('img', { src: f.url, alt: 'Logo', width: 64, height: 64 }) : el('div', { class: 'nologo', 'aria-hidden': 'true' }, (B.name || '?')[0].toUpperCase()), el('div', {}, input(B.name, v => { B.name = v; save(); }, { class: 'in', placeholder: 'Nom du serveur', 'aria-label': 'Nom du serveur', maxlength: 100 }), B.members ? el('p', { class: 'hint' }, `${B.members.toLocaleString('fr-FR')} membres, serveur reconnu`) : null)),
        el('div', { class: 'chips' }, btn(B.logo ? 'Changer le logo' : 'Lire les couleurs depuis mon logo', () => pickFile(async x => { try { await readLogo(x.ref); B.look = Math.max(0, B.look); save(true); show(); paint(); } catch { toast('Cette image est illisible.'); } }))),
        el('div', { class: 'f' }, el('span', {}, 'Couleurs'), el('div', { class: 'pals' }, B.colors.map((c, i) => el('span', { class: 'pal1' }, el('input', { type: 'color', value: c, 'aria-label': `Couleur ${i + 1}`, oninput: e => { B.colors[i] = e.target.value; save(); clearTimeout(show.t); show.t = setTimeout(paint, 120); } }), B.colors.length > 1 && ib('close', `Retirer la couleur ${i + 1}`, () => { B.colors.splice(i, 1); save(); show(); paint(); }))), B.colors.length < 4 && btn('Ajouter', () => { B.colors.push(B.colors.length ? looks()[0].bg2 : '#5865f2'); save(); show(); paint(); })), B.colors.length > 1 && btn('Inverser les deux premières', () => { B.colors.splice(0, 2, B.colors[1], B.colors[0]); save(); show(); paint(); })),
        el('div', {}, check('Logo sur les bannières', B.onBanner, v => { B.onBanner = v; save(); paint(); }), check('Publier avec le nom et le logo du serveur', B.sign, v => { B.sign = v; save(); }, 'Pour les webhooks. Un bot garde son propre nom.'))].filter(Boolean));
    };
    const read = async () => { const d = Detect.detect(url); if (!d || d.kind !== 'invite') { stat.textContent = "Colle un lien d'invitation, par exemple https://discord.gg/abcdef"; return; } stat.textContent = 'Lecture du serveur...'; try { const r = await readInvite(d.code); B.look = Math.max(0, B.look); stat.textContent = r; show(); paint(); } catch (e) { stat.textContent = e.message; } };
    const inv = input(url, v => { url = v; if ((Detect.detect(v) || {}).kind === 'invite') { clearTimeout(read.t); read.t = setTimeout(read, 350); } }, { type: 'url', placeholder: 'https://discord.gg/...' });
    const go = btn(plural(S.msgs.length, 'Appliquer à mon message', `Appliquer à mes ${S.msgs.length} messages`), () => { closeDlg(); bulk(() => S.msgs.forEach(m => { for (const x of C.medias(m)) if (x.m.kind === 'banner' && x.m.logo === S.brand.logo) x.m.logo = ''; dress(m); }), `Style « ${looks()[B.look].name} » appliqué. Les nouveaux messages le prendront aussi.`); }, 'go');
    openDlg('Style de mon serveur', el('div', { class: 'setup' }, el('div', { class: 'f', style: 'gap:18px' }, field('Invitation de ton serveur', inv, 'Le nom, le logo et les couleurs sont détectés tout seuls.'), stat, card), grid), [B.look >= 0 ? btn('Ne plus appliquer de style', () => { B.look = -1; save(); paint(); go.disabled = true; }, 'ghost') : null, go], true);
    onFont = () => paint(); dlg.addEventListener('close', () => { onFont = null; }, { once: true });
    show(); paint(); if (url) read();
  }

  /* ---------- coller et détecter ---------- */
  function pasteDlg(text) {
    const out = el('div', { class: 'f found' }), ta = el('textarea', { class: 'in', placeholder: 'Ton règlement, ta liste de boutiques, un webhook, une invitation, un lien, du JSON, des couleurs...', 'aria-label': 'Ce que tu colles', style: 'min-height:260px' }); ta.value = typeof text === 'string' ? text : ''; let t;
    const say = (what, ...kids) => out.replaceChildren(el('p', { class: 'reco' }, 'Reconnu : ', el('b', {}, what)), ...kids.flat().filter(Boolean));
    const shot = m => el('div', { class: 'thumb live' }, el('div', { class: 'screen', 'data-theme': S.prefs.theme, html: staticHTML(m) }));
    const adoptOne = (m, txt) => { delete m.raw; welcome([m]); S.cur = m.id; sel = null; save(); closeDlg(); renderAll(); $('#scroll').scrollTop = 0; setPanel(null); toast(txt); };
    const look = () => {
      const d = Detect.detect(ta.value); if (!d) return out.replaceChildren(el('p', { class: 'hint' }, "Colle quelque chose à gauche. Tu peux aussi faire Ctrl V n'importe où dans l'outil."));
      if (d.kind === 'webhook') return say('un webhook', el('p', {}, `Il servira à publier « ${msg().name} ».`), btn('Ajouter ce salon', async e => { e.target.disabled = true; try { await addHook(d.url, msg().channel); sendDlg(); } catch (x) { e.target.disabled = false; toast(x.message); } }, 'go'));
      if (d.kind === 'invite') return say('une invitation Discord', el('p', {}, 'Je peux lire le nom, le logo et les couleurs du serveur.'), btn('Détecter mon serveur', () => brandDlg('https://discord.gg/' + d.code), 'go'));
      if (d.kind === 'message') return say('un message déjà publié', btn('Le récupérer pour le modifier', () => importDlg(d.url), 'go'));
      if (d.kind === 'channel') {
        const H = [...new Set([...S.msgs.flatMap(C.holes).filter(isChan), ...Object.keys(Templates.salons)])]; let h = H[0]; const n = input(Templates.salons[h] || '', () => {}, { maxlength: 100 });
        return say('un salon', field('Lequel est-ce ?', el('select', { onchange: e => { h = e.target.value; n.value = Templates.salons[h] || h.replace('salon ', ''); } }, H.map(x => el('option', { value: x }, cap(x))))), field('Son nom dans Discord', n), btn('Relier ce salon', () => { closeDlg(); linkChan(h, d.url, n.value.trim().replace(/^#\s*/, '')); }, 'go'));
      }
      if (d.kind === 'emoji') return say(`l'emoji ${d.name}`, btn('Ajouter à mes emojis', () => { if (!S.emojis.some(e => e.id === d.id)) S.emojis.unshift({ id: d.id, name: d.name, animated: d.animated }); save(); closeDlg(); toast('Emoji ajouté.'); }, 'go'));
      if (d.kind === 'json') return say(plural(d.result.messages.length, 'un message Discord', `${d.result.messages.length} messages Discord`), shot(d.result.messages[0]), btn('Importer', () => take(ta.value).catch(e => toast(e.message)), 'go')), scaleThumbs();
      if (d.kind === 'colors') return say(plural(d.colors.length, 'une couleur', `${d.colors.length} couleurs`), el('div', { class: 'pals' }, d.colors.map(c => el('i', { class: 'dot', style: '--s:' + c }))), btn('En faire les couleurs de mon serveur', () => { S.brand.colors = d.colors.slice(0, 4); S.brand.look = Math.max(0, S.brand.look); save(); brandDlg(); }, 'go'));
      if (d.kind === 'image') return say('une image en ligne', el('img', { src: d.url, alt: '', class: 'pic', referrerpolicy: 'no-referrer' }), btn("L'ajouter au message", () => { closeDlg(); NEW._ = () => C.make.gallery([C.link(d.url)]); add('_'); delete NEW._; }, 'go'));
      if (d.kind === 'link') return say('un lien', btn('En faire un bouton du message', () => { closeDlg(); NEW._ = () => C.make.buttons([C.make.button('', d.url)]); add('_'); delete NEW._; }, 'go'));
      if (d.kind === 'shops') {
        const mine = [...C.walk(msg())].find(w => w.b.type === 'list'); let cat = d.known > 3;
        const rows = () => cat ? Detect.byCategory(d.rows) : d.rows, make = () => { const m = Templates.find(t => t.key === 'boutiques').build(); const l = [...C.walk(m)].find(w => w.b.type === 'list').b; l.rows = rows(); if (cat) l.style = 'emojis'; fillIn(m, S.answers); return dress(m); }, pv = el('div'), re = () => { pv.replaceChildren(shot(make())); scaleThumbs(); };
        say(`${d.rows.filter(r => r.st !== 'head').length} boutiques, dont ${d.known} identifiées`, check('Ranger par catégorie', cat, v => { cat = v; re(); }), pv, el('div', { class: 'chips' }, btn('Créer le message', () => adoptOne(make(), 'Message créé depuis ta liste.'), 'go'), mine && btn('Remplacer la liste du message ouvert', () => { edit(() => { mine.b.rows = rows(); }); closeDlg(); select(mine.b.id); toast('Liste mise à jour.'); }))); return re();
      }
      const m = dress(d.message); say(d.found.length ? d.found.join(', ') : 'un texte', shot(m), btn('Créer ce message', () => { adoptOne(m, 'Message créé. Clique dessus pour ajuster.'); if (d.link) linkChan(d.link.hole, d.link.value, Templates.salons[d.link.hole]); }, 'go'), d.link && btn(`Seulement relier le ${d.link.hole}`, () => { closeDlg(); linkChan(d.link.hole, d.link.value, Templates.salons[d.link.hole]); })); scaleThumbs();
    };
    ta.addEventListener('input', () => { clearTimeout(t); t = setTimeout(look, 200); });
    openDlg('Coller et détecter', el('div', { class: 'setup half' }, ta, out), null, true); look(); if (!ta.value) ta.focus();
  }

  /* ---------- Discord ---------- */
  async function call(path, opt = {}, token) {
    const headers = { ...(opt.json ? { 'Content-Type': 'application/json' } : {}), ...(token ? { Authorization: 'Bot ' + token } : {}) };
    for (let n = 0; ; n++) {
      let r; const ac = new AbortController(), t = setTimeout(() => ac.abort(), opt.form ? 120000 : 25000);
      try { r = await fetch(API + path, { method: opt.method || 'GET', headers, body: opt.json ? JSON.stringify(opt.json) : opt.form, signal: ac.signal, referrerPolicy: 'no-referrer', credentials: 'omit' }); }
      catch { const e = new Error(opt.method ? "Pas de réponse de Discord. Vérifie ta connexion, puis regarde le salon avant de réessayer : le message est peut-être parti." : 'Pas de réponse de Discord. Vérifie ta connexion ou ton bloqueur de publicité.'); e.net = true; throw e; }
      finally { clearTimeout(t); }
      const body = await r.json().catch(() => null);
      if (r.status === 429 && n < 3) { const w = Math.min(60, (body && body.retry_after) || 2); if (opt.wait) opt.wait(w); await new Promise(z => setTimeout(z, w * 1000 + 200)); continue; }
      if (!r.ok) { const e = new Error('discord'); e.status = r.status; e.body = body; throw e; }
      return body;
    }
  }
  const why = (e, bot, paths) => e.message === 'discord' ? C.explain(e.status, e.body, bot, paths) : { text: e.message };
  const avatarOf = (id, a) => a ? `https://cdn.discordapp.com/avatars/${id}/${a}.png?size=80` : '';
  const hookPath = d => `/webhooks/${d.hook.id}/${d.hook.token}`;
  let sending = false, preparing = 0;
  async function publish(d, rec, m = msg()) {
    const t0 = Date.now(), { payload, files: list, paths } = C.toPayload(m), bot = d.kind === 'bot';
    await Promise.all(list.filter(f => f.media.font).map(f => need(f.media.font)));
    const blobs = await Promise.all(list.map(f => f.media.kind !== 'file' ? new Promise(ok => drawMedia(f.media, f.color).toBlob(ok, 'image/png')) : files.get(f.media.ref).blob));
    if (!rec && !bot) Object.assign(payload, C.identity(m));
    if (rec) { payload.flags = 32768; if (!blobs.length) payload.attachments = []; if (rec.legacy) { payload.content = null; payload.embeds = []; } }
    let opt = { json: payload };
    if (blobs.length) { const form = new FormData(); form.append('payload_json', JSON.stringify(payload)); blobs.forEach((b, i) => form.append(`files[${i}]`, b, list[i].name)); opt = { form }; }
    opt.method = rec ? 'PATCH' : 'POST'; opt.wait = s => status(`Discord demande d'attendre ${Math.ceil(s)} s.`);
    const chan = rec ? rec.channel : d.thread || d.channel, q = new URLSearchParams({ with_components: 'true' }); if (!rec) q.set('wait', 'true');
    const thread = rec ? (rec.channel !== d.channel ? rec.channel : '') : d.thread; if (thread) q.set('thread_id', thread);
    try {
      const r = await call(bot ? `/channels/${chan}/messages${rec ? '/' + rec.id : ''}` : `${hookPath(d)}${rec ? '/messages/' + rec.id : ''}?${q}`, opt, bot ? botToken : '');
      if (rec) { rec.at = t0; delete rec.legacy; } else m.sent.unshift({ id: r.id, dest: d.id, channel: r.channel_id || chan, guild: d.guild || '', at: t0 }); m.pub = { at: t0, by: nick() };
      m.dest = d.id; save(true); renderMsgs(); return { ok: true, rec: rec || m.sent[0] };
    } catch (e) { const x = why(e, bot, paths); if (x.gone && rec) { m.sent = m.sent.filter(s => s !== rec); save(); renderMsgs(); } return { ...x, ok: false }; }
  }
  const status = t => { const s = $('#pubstat'); if (s) s.textContent = t; };

  function sendDlg(result) {
    const d = ownDest(msg()), opt = checkOpt(); issues = C.validate(msg(), opt); const stops = issues.filter(i => i.level === 'stop');
    const lst = el('div', { class: 'dests', role: 'radiogroup', 'aria-label': 'Destination' }, S.dests.map(x => el('div', { class: 'dest' + (x === d ? ' on' : '') }, el('label', {}, el('input', { type: 'radio', name: 'dest', checked: x === d, onchange: () => { msg().dest = x.id; save(); renderAll(); sendDlg(); } }), el('span', {}, el('b', {}, x.label), el('small', {}, x.kind === 'bot' ? `Par ton bot ${x.name || ''}` : `Par le webhook ${x.name}`))), ib('bin', `Oublier ${x.label}`, () => { const i = S.dests.indexOf(x); S.dests.splice(i, 1); save(); renderAll(); sendDlg(); toast(`${x.label} retiré d'ici.`, 'Annuler', () => { S.dests.splice(i, 0, x); save(); renderAll(); sendDlg(); }); }))));
    const rec = d && msg().sent.find(s => s.dest === d.id), body = [];
    if (result) body.push(el('div', { class: 'note ' + (result.ok ? 'good' : 'bad'), role: 'alert' }, el('b', {}, result.ok ? (result.edited ? 'Message mis à jour.' : 'Message publié.') : result.text), result.ok && result.rec.guild && el('a', { href: `https://discord.com/channels/${result.rec.guild}/${result.rec.channel}/${result.rec.id}`, target: '_blank', rel: 'noreferrer' }, 'Voir dans Discord'), !result.ok && result.id && btn('Montrer le bloc', () => { closeDlg(); select(result.id, true); })));
    if (S.dests.length) body.push(lst);
    if (S.dests.length && !d) body.push(el('p', { class: 'hint' }, `Choisis le salon de « ${msg().name} ». Il sera retenu pour ce message.`));
    if (d) body.push(el('details', { open: !!d.thread }, el('summary', {}, 'Options de cette destination'), field('Nom de la destination', input(d.label, v => { d.label = v.trim() || 'Salon'; lst.querySelector('.on b').textContent = d.label; save(); renderStage(); }, { maxlength: 60 })), field('Identifiant du fil ou du post de forum', input(d.thread || '', v => { d.thread = /^\d{15,22}$/.test(v.trim()) ? v.trim() : ''; save(); }, { inputmode: 'numeric', placeholder: 'Facultatif' }))));
    body.push(el('details', { open: !S.dests.length }, el('summary', {}, S.dests.length ? 'Ajouter un autre salon' : 'Où publier ?'), addDest()));
    if (d) body.push(el('div', { class: 'f' }, el('span', {}, 'Contrôle'), issueList()));
    let tok; if (d && d.kind === 'bot' && !botToken) body.push(field('Jeton du bot', tok = el('input', { type: 'password', autocomplete: 'off' }), "Il n'est jamais enregistré : il faut le remettre après chaque fermeture de la page."));
    const run = r => async () => {
      if (sending) return; if (tok && !tok.value.trim()) return tok.focus(); if (tok) botToken = tok.value.trim();
      sending = true; dlg.querySelectorAll('.df button').forEach(b => b.disabled = true); status(r ? 'Mise à jour...' : 'Publication...');
      const n = ++preparing; let x; try { x = await publish(d, r); } catch (e) { x = { ok: false, text: "L'envoi a échoué avant de partir. Recharge la page et réessaie." }; } finally { sending = false; }
      if (x.ok) x.edited = !!r; else if (/jeton/.test(x.text)) botToken = '';
      if (n !== preparing) return; if (dlg.open && $('#pubstat')) sendDlg(x); else toast(x.ok ? 'Message publié.' : x.text);
    };
    const dis = { disabled: !!stops.length };
    openDlg('Publier', body, d && [el('span', { id: 'pubstat', role: 'status', class: 'hint', style: 'margin-right:auto;align-self:center' }, stops.length ? stops.every(hole) ? 'Complète les cases jaunes pour publier.' : 'Corrige les points rouges pour publier.' : ''), rec && btn('Publier une copie', run(null), 'ghost', dis), btn(rec ? 'Mettre à jour le message' : `Publier dans ${d.label}`, run(rec || null), 'go', dis)]);
    dlg.querySelector('.db').scrollTop = 0;
  }
  /* Tout publier : seulement les messages complets, qui ont un salon et qui ont changé. */
  function allDlg() {
    // Un même salon ne sert qu'une fois : le deuxième message qui le vise doit être choisi à la main.
    const seen = new Set(), named = m => { const d = ownDest(m); if (!d || (m.dest !== d.id && !m.sent.some(s => s.dest === d.id) && (key(d.label) !== key(m.channel) || seen.has(d.id)))) return undefined; seen.add(d.id); return d; };
    const L = S.msgs.map(m => {
      const d = named(m), stop = C.validate(m, { bot: d && d.kind === 'bot', hasFile: r => files.has(r) }).filter(i => i.level === 'stop'), rec = d && m.sent.find(s => s.dest === d.id);
      const why = !d ? 'Aucun salon choisi' : stop.length ? stop.every(hole) ? 'À compléter' : stop[0].text : rec && m.updated <= rec.at ? 'Déjà à jour' : d.kind === 'bot' && !botToken ? 'Reconnecte ton bot dans Publier' : '';
      return { m, d, rec, why };
    });
    const ready = L.filter(x => !x.why), sum = () => { const n = ready.filter(x => !x.off).length; go.disabled = !n; go.textContent = n ? plural(n, 'Publier ce message', `Publier ces ${n} messages`) : 'Rien à publier'; };
    const row = x => x.li = el('li', { class: x.why ? '' : 'ready' }, x.why ? null : el('label', { class: 'chk' }, el('input', { type: 'checkbox', checked: true, 'aria-label': `Publier ${x.m.name}`, onchange: e => { x.off = !e.target.checked; x.li.className = x.off ? '' : 'ready'; sum(); } })), el('b', {}, x.m.name), el('span', { class: 'hint' }, x.why || `${x.rec ? 'Mise à jour' : 'Nouveau message'} dans ${x.d.label}`), x.why && x.why !== 'Déjà à jour' ? btn('Ouvrir', () => { S.cur = x.m.id; sel = null; save(); renderAll(); x.why === 'À compléter' ? fillDlg() : sendDlg(); }) : null);
    const run = async () => {
      if (sending) return; sending = true; go.disabled = true; let ok = 0; const todo = ready.filter(x => !x.off); x_lock();
      try {
        for (const x of todo) {
          const s = x.li.querySelector('span'); s.textContent = 'Envoi...'; let r;
          try { r = await publish(x.d, x.rec || null, x.m); } catch { r = { text: "L'envoi a échoué avant de partir." }; }
          if (r.ok) ok++; s.textContent = r.ok ? 'Publié' : r.text; x.li.className = r.ok ? 'done' : 'fail';
        }
      } finally { sending = false; }
      status(`${ok} sur ${todo.length} ${plural(ok, 'publié', 'publiés')}.`);
    };
    const go = btn('', run, 'go'), x_lock = () => dlg.querySelectorAll('.all input').forEach(i => { i.disabled = true; }); sum();
    openDlg('Tout publier', el('ul', { class: 'all' }, [...ready, ...L.filter(x => x.why)].map(row)), [el('span', { id: 'pubstat', role: 'status', class: 'hint', style: 'margin-right:auto;align-self:center' }), go]);
  }
  async function addHook(url, label) {
    const h = C.parseWebhook(url); if (!h) throw new Error("Ce n'est pas une adresse de webhook. Elle ressemble à https://discord.com/api/webhooks/123.../abc...");
    let d = S.dests.find(x => x.hook && x.hook.id === h.id);
    if (d) d.hook = h;
    else {
      let w; try { w = await call(`/webhooks/${h.id}/${h.token}`); } catch (e) { throw new Error(why(e).text); }
      d = { id: C.uid(), kind: 'hook', hook: h, name: w.name || 'Webhook', label: (label || '').trim() || w.name || 'Salon', avatar: avatarOf(w.id, w.avatar), channel: w.channel_id, guild: w.guild_id || '', thread: '' }; S.dests.push(d);
    }
    if (!S.prefs.guild && d.guild) S.prefs.guild = d.guild; settle(); msg().dest = d.id; save(); renderAll(); return d;
  }
  function addDest() {
    let url = '', kind = 'hook'; const box = el('div', { class: 'f', style: 'gap:12px' }), stat = el('p', { class: 'hint', role: 'status' });
    const hook = () => {
      const go = async () => { stat.textContent = 'Vérification...'; try { await addHook(url, name.value); sendDlg(); } catch (e) { stat.textContent = e.message; } };
      const name = input(msg().channel, () => {}, { maxlength: 60, placeholder: 'Par exemple #règles' });
      return [el('ol', { class: 'steps hint' }, el('li', {}, 'Dans Discord, ouvre Modifier le salon, puis Intégrations.'), el('li', {}, 'Crée un webhook, puis Copier l\'URL du webhook.'), el('li', {}, 'Colle-la ici.')), field('Adresse du webhook', el('input', { type: 'password', autocomplete: 'off', placeholder: 'https://discord.com/api/webhooks/...', oninput: e => url = e.target.value, onkeydown: e => e.key === 'Enter' && go() })), field('Nom pour t\'y retrouver', name), btn('Ajouter ce salon', go, 'go'), stat, el('p', { class: 'hint' }, "L'adresse reste dans ce navigateur. Toute personne qui l'a peut écrire dans le salon : ne la partage pas.")];
    };
    const bot = () => {
      const tok = el('input', { type: 'password', autocomplete: 'off', value: botToken }), out = el('div', { class: 'f', style: 'gap:12px' });
      const chooser = () => {
        const g = el('select', {}, el('option', { value: '' }, 'Choisis un serveur'), botInfo.guilds.map(x => el('option', { value: x.id }, x.name))), c = el('select', { disabled: true }), addB = btn('Ajouter ce salon', () => { const ch = chans.find(x => x.id === c.value); if (!ch) return; let x = S.dests.find(y => y.kind === 'bot' && y.channel === ch.id); if (!x) { x = { id: C.uid(), kind: 'bot', channel: ch.id, guild: g.value, label: '#' + ch.name, name: botInfo.name, avatar: botInfo.avatar, thread: '' }; S.dests.push(x); } msg().dest = x.id; save(); renderAll(); sendDlg(); }, 'go', { disabled: true }); let chans = [];
        g.addEventListener('change', async () => {
          c.disabled = addB.disabled = true; if (!g.value) return; stat.textContent = 'Lecture des salons...';
          try {
            const [cs, rs, es] = await Promise.all(['channels', 'roles', 'emojis'].map(k => call(`/guilds/${g.value}/${k}`, {}, botToken)));
            const cat = Object.fromEntries(cs.filter(x => x.type === 4).map(x => [x.id, x.position])); chans = cs.filter(x => x.type === 0 || x.type === 5).sort((a, b) => (cat[a.parent_id] ?? -1) - (cat[b.parent_id] ?? -1) || a.position - b.position);
            c.replaceChildren(...chans.map(x => el('option', { value: x.id }, '#' + x.name))); c.disabled = addB.disabled = !chans.length;
            const fresh = [...chans.map(x => ({ kind: 'channel', id: x.id, name: x.name, color: null })), ...rs.filter(r => r.name !== '@everyone').sort((a, b) => b.position - a.position).map(r => ({ kind: 'role', id: r.id, name: r.name, color: r.color ? '#' + r.color.toString(16).padStart(6, '0') : null }))], ids = new Set(fresh.map(x => x.id));
            S.book = [...fresh, ...S.book.filter(x => !ids.has(x.id))]; const ei = new Set(es.map(x => x.id)); S.emojis = [...es.map(x => ({ id: x.id, name: x.name, animated: !!x.animated })), ...S.emojis.filter(x => !ei.has(x.id))]; save(); renderStage();
            const n = (k, w) => `${k} ${w}${k > 1 ? 's' : ''}`; stat.textContent = `Ajoutés aux menus Mention et Emoji : ${n(chans.length, 'salon')}, ${n(rs.length - 1, 'rôle')}, ${n(es.length, 'emoji')}.`;
          } catch (e) { stat.textContent = why(e, true).text; }
        });
        out.replaceChildren(field('Serveur', g), field('Salon', c), addB);
      };
      const go = async () => { if (!tok.value.trim()) return tok.focus(); botToken = tok.value.trim().replace(/^Bot\s+/i, ''); stat.textContent = 'Connexion...'; try { const [me, gs] = await Promise.all([call('/users/@me', {}, botToken), call('/users/@me/guilds', {}, botToken)]); botInfo = { name: me.username, avatar: avatarOf(me.id, me.avatar), guilds: gs }; stat.textContent = `Connecté : ${me.username}.`; chooser(); } catch (e) { botToken = ''; stat.textContent = why(e, true).text; } };
      if (botToken && botInfo) chooser();
      return [field('Jeton du bot', tok, "Portail développeur Discord, partie Bot. Il donne tous les pouvoirs du bot : cette page l'oublie dès que tu la fermes."), btn('Connecter le bot', go, 'small'), out, stat];
    };
    const draw = () => { stat.textContent = ''; box.replaceChildren(seg('Moyen d\'envoi', [['hook', 'Webhook, le plus simple'], ['bot', 'Ton bot']], kind, v => { kind = v; draw(); }), ...(kind === 'hook' ? hook() : bot())); }; draw(); return box;
  }

  /* ---------- code, partage, import ---------- */
  function codeDlg() {
    const m = msg(), L = C.toPayload(m).files, stops = C.validate(m, { bot: true, hasFile: r => files.has(r) }).filter(i => i.level === 'stop'), get = { js: () => C.toJS(m), py: () => C.toPy(m), json: () => JSON.stringify(C.toPayload(m).payload, null, 2) }; let k = S.prefs.lang || 'js';
    const pre = el('pre', { class: 'codebox', tabindex: 0, 'aria-label': 'Code' }), draw = () => pre.textContent = get[k](); draw();
    openDlg('Code du bot', [el('p', { class: 'hint' }, 'Le message exact, prêt à coller dans le code de ton bot.'), stops.length ? el('div', { class: 'note bad' }, el('b', {}, 'Ce message n\'est pas prêt.'), el('span', {}, stops[0].text)) : null, seg('Langage', [['js', 'discord.js'], ['py', 'discord.py'], ['json', 'JSON']], k, v => { k = S.prefs.lang = v; save(); draw(); }), pre, L.length ? el('div', { class: 'note' }, el('b', {}, `${L.length} image${L.length > 1 ? 's' : ''} à mettre dans un dossier images`), el('div', { class: 'chips' }, L.map(f => btn(f.name, () => f.media.kind !== 'file' ? drawMedia(f.media, f.color).toBlob(b => download(b, f.name)) : files.has(f.media.ref) ? download(files.get(f.media.ref).blob, f.name) : toast('Cette image n\'est plus dans ce navigateur.'))))) : null], btn('Copier le code', () => copy(get[k](), 'Code copié.'), 'go'));
  }
  const b64 = u8 => btoa(Array.from(u8, c => String.fromCharCode(c)).join('')).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const pipe = async (data, s) => new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(s)).arrayBuffer());
  async function shareLink() {
    const m = JSON.parse(JSON.stringify(msg())); delete m.sent; delete m.id; delete m.dest; const lost = [...C.refs(m)]; lost.forEach(x => { if (x.img) x.m[x.k] = ''; else { x.m.kind = 'url'; x.m.url = ''; } });
    const url = location.href.split('#')[0] + '#m=' + b64(await pipe(JSON.stringify(m), new CompressionStream('deflate-raw')));
    copy(url, lost.length ? `Lien copié, sans ${lost.length > 1 ? 'les images' : "l'image"} de ton PC.` : 'Lien copié. Il ouvre une copie du message.');
  }
  async function readHash() {
    const dl = Live.parse(location.hash); if (dl) return joinLink(dl);
    // #relier=tickets:123... : un lien qui relie un salon en un clic, annulable.
    const r = /^#relier=([^:&]+):(\d{17,20})$/.exec(decodeURI(location.hash)); if (r) { history.replaceState(null, '', location.pathname + location.search); const h = 'salon ' + r[1].replace(/-/g, ' '); return Templates.salons[h] ? linkChan(h, r[2], Templates.salons[h]) : toast('Ce lien ne correspond à aucun salon connu.'); }
    const h = /^#m=([\w-]+)$/.exec(location.hash); if (!h) return; history.replaceState(null, '', location.pathname + location.search);
    try { const u = Uint8Array.from(atob(h[1].replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)); const m = C.cleanMessage(JSON.parse(new TextDecoder().decode(await pipe(u, new DecompressionStream('deflate-raw'))))); if (!m) throw 0; m.id = C.uid(); m.sent = []; m.dest = ''; S.msgs.unshift(m); S.cur = m.id; sel = null; save(); renderAll(); toast('Message reçu, ajouté à ta liste.'); } catch { toast('Ce lien de partage est incomplet.'); }
  }
  async function backup() {
    const images = {}; for (const m of S.msgs) for (const x of C.refs(m)) if (files.has(x.ref) && !images[x.ref]) images[x.ref] = await new Promise(ok => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(files.get(x.ref).blob); });
    download(new Blob([JSON.stringify({ app: 'enseigne', messages: S.msgs, images })], { type: 'application/json' }), 'enseigne-messages.json'); toast('Messages et images enregistrés. Les webhooks restent ici.');
  }
  async function take(text) {
    const r = C.fromJSON(text); const map = {};
    for (const [k, v] of Object.entries(r.images)) if (/^data:image\/(png|jpeg|gif|webp);base64,/.test(v)) try { map[k] = (await storeFile(await (await fetch(v)).blob(), 'image')).ref; } catch { /* image illisible : signalée dans le message */ }
    for (const m of r.messages) for (const x of C.refs(m)) { x.m[x.k] = map[x.ref] || x.ref; if (x.img) await decode(x.m[x.k]).catch(() => {}); }
    adopt(r); return r;
  }
  function adopt(r) { S.msgs.unshift(...r.messages); S.cur = r.messages[0].id; sel = null; save(); closeDlg(); renderAll(); setPanel(null); toast(r.notes.length ? r.notes.join(' ') : r.messages.length > 1 ? `${r.messages.length} messages importés.` : 'Message importé.'); }
  async function fromLink(url, d) {
    const l = C.parseLink(url); if (!l) throw new Error('Copie le lien du message : clic droit sur le message, Copier le lien du message.');
    const bot = d.kind === 'bot'; if (bot && !botToken) throw new Error('Connecte d\'abord ton bot dans Publier.');
    const j = await call(bot ? `/channels/${l.channel}/messages/${l.id}` : `${hookPath(d)}/messages/${l.id}${l.channel !== d.channel ? '?thread_id=' + l.channel : ''}`, {}, bot ? botToken : '');
    const r = C.fromJSON({ ...j, content: j.content || '' }), m = r.messages[0]; m.name = 'Message récupéré'; m.dest = d.id; m.sent = [{ id: l.id, dest: d.id, channel: l.channel, guild: l.guild, at: Date.now(), ...(j.flags & 32768 ? {} : { legacy: true }) }];
    for (const x of C.medias(m)) if (/^https:\/\/(cdn|media)\.discordapp\.(com|net)\//.test(x.m.url)) try { const f = await storeFile(await (await fetch(x.m.url)).blob(), decodeURIComponent(new URL(x.m.url).pathname.split('/').pop())); Object.assign(x.m, { kind: 'file', ref: f.ref, name: f.name }); } catch { if (!r.notes.includes('Une image n\'a pas pu être reprise : ajoute-la de nouveau.')) r.notes.push('Une image n\'a pas pu être reprise : ajoute-la de nouveau.'); x.m.url = ''; }
    m.updated = 1; adopt(r);
  }
  function importDlg(link) {
    let t = '', u = typeof link === 'string' ? link : ''; const s1 = el('p', { class: 'hint', role: 'status' }), s2 = el('p', { class: 'hint', role: 'status' }), d = dest(), pick = el('select', { 'aria-label': 'Publié par' }, S.dests.map(x => el('option', { value: x.id, selected: x === d }, x.label)));
    openDlg('Importer', [
      el('div', { class: 'f' }, el('h3', {}, 'Un message déjà sur ton serveur'), S.dests.length ? [field('Publié par', pick), field('Lien du message', input(u, v => u = v, { type: 'url', placeholder: 'https://discord.com/channels/...' })), btn('Récupérer pour le modifier', async () => { s1.textContent = 'Lecture...'; try { await fromLink(u, S.dests.find(x => x.id === pick.value)); } catch (e) { s1.textContent = e.status === 404 ? "Message introuvable. Un webhook ne peut relire que ses propres messages." : why(e, true).text; } }), s1] : el('p', { class: 'hint' }, 'Ajoute d\'abord un salon dans Publier. Seuls les messages envoyés par ton webhook ou ton bot peuvent être modifiés.')),
      el('div', { class: 'f' }, el('h3', {}, 'Un fichier ou du JSON'), el('p', { class: 'hint' }, 'Une sauvegarde d\'Enseigne, un message de Discohook, un embed classique ou le JSON de ton bot.'), btn('Ouvrir un fichier', () => $('#json').click()), field('Ou colle le JSON', el('textarea', { style: 'min-height:120px;font-family:Consolas,monospace', oninput: e => t = e.target.value })), btn('Importer ce JSON', async () => { try { await take(t); } catch (e) { s2.textContent = e.message; } }), s2)]);
  }
  $('#json').addEventListener('change', async e => { const f = e.target.files[0]; e.target.value = ''; if (f) try { await take(await f.text()); } catch (x) { toast(x.message); } });

  /* ---------- travail à plusieurs ---------- */
  let live = null, stale = false, persistT, asleep = false;
  const KEEP = ['book', 'emojis', 'answers', 'brand'], mineOnly = id => !!(S.live && S.live.mine.includes(id)), shared = () => S.msgs.filter(m => !mineOnly(m.id)), inLive = () => live && live.ready && !mineOnly(msg().id);
  const byId = l => Object.fromEntries(l.map(({ id, ...o }) => [id, o])), common = () => ({ book: byId(S.book), emojis: byId(S.emojis), answers: S.answers, brand: S.brand, guild: guild() });
  const nick = () => (S.prefs.nick || '').trim() || 'Invité';
  // Met à jour un champ en cours de frappe sans déplacer le curseur de façon absurde.
  function patchText(ta, v) {
    const o = ta.value; if (o === v) return; let a = 0; const n = Math.min(o.length, v.length); while (a < n && o[a] === v[a]) a++; let b = 0; while (b < n - a && o[o.length - 1 - b] === v[v.length - 1 - b]) b++;
    const s = ta.selectionStart, e = ta.selectionEnd, y = ta.scrollTop, mv = p => p <= a ? p : p >= o.length - b ? p + v.length - o.length : a; ta.value = v; ta.setSelectionRange(mv(s), mv(e)); ta.scrollTop = y;
  }
  const bare = m => JSON.stringify([m.name, m.channel, m.silent, m.ping, m.who, m.pub, m.blocks]);
  // Reçoit la version fusionnée du projet. Les données d'abord, l'affichage ensuite.
  function applied(d) {
    const cur = msg(), first = S.live.fresh, was = JSON.stringify([sel && (C.find(cur, sel) || {}).b, cur.who, cur.channel, cur.silent, cur.ping]), before = bare(cur), names = JSON.stringify(shared().map(m => [m.id, m.name, dot(m), m.pub])), X0 = JSON.stringify(common());
    const seen = new Set(), next = d.msgs.map(q => {
      const c = C.cleanMessage(q); if (!c || seen.has(c.id)) return null; seen.add(c.id); let m = S.msgs.find(x => x.id === c.id);
      if (m && mineOnly(m.id)) { // je reviens dans un projet que j'avais quitté : ma version modifiée est gardée à part
        S.live.mine = S.live.mine.filter(x => x !== m.id); if (JSON.stringify(m.blocks) !== JSON.stringify(c.blocks)) { const k = C.cleanMessage({ ...JSON.parse(JSON.stringify(m)), id: '', name: (m.name + ' (ma version)').slice(0, 80) }); S.live.mine.push(k.id); S.msgs.push(k); }
      }
      if (!m) return { ...c, dest: '', sent: [] };
      if (bare(m) !== bare(c)) { const touched = JSON.stringify(m.blocks) !== JSON.stringify(c.blocks); Object.assign(m, { name: c.name, channel: c.channel, who: c.who, silent: c.silent, ping: c.ping, blocks: c.blocks }); if (c.pub) m.pub = c.pub; else delete m.pub; if (touched) m.updated = Date.now(); delete m.raw; }
      return m;
    }).filter(Boolean);
    const rest = S.msgs.filter(m => mineOnly(m.id) && !next.includes(m)); S.msgs = [...next, ...rest];
    if (!S.msgs.length) { const v = Templates.find(t => t.key === 'vide').build(); S.live.mine.push(v.id); S.msgs.push(v); }
    const x = d.x || {}, listOf = (o, old) => { const o2 = o || {}, a = old.filter(e => o2[e.id]).map(e => ({ id: e.id, ...o2[e.id] })), has = new Set(a.map(e => e.id)); return [...Object.keys(o2).filter(k => !has.has(k)).map(id => ({ id, ...o2[id] })), ...a]; };
    const k = clean({ book: listOf(x.book, S.book), emojis: listOf(x.emojis, S.emojis), answers: x.answers, brand: x.brand }); for (const f of KEEP) S[f] = k[f]; if (/^\d{15,22}$/.test(x.guild)) S.prefs.guild = x.guild;
    let lost = false; if (!S.msgs.includes(cur)) { lost = true; S.cur = S.msgs[0].id; sel = null; }
    if (first) { delete S.live.fresh; const p = live.people().find(p => next.some(m => m.id === p.msg)); if (next.length) S.cur = p ? p.msg : next[0].id; sel = null; }
    save(); askImages(); if (S.brand.logo) decode(S.brand.logo).catch(() => {});
    if (first) { renderAll(); setPanel(null); closeDlg(); toast(`Tu es dans le projet : ${next.length} ${plural(next.length, 'message partagé', 'messages partagés')}. Tout se met à jour en direct.`); return; }
    if (lost) { if (dlg.classList.contains('studio-dlg')) closeDlg(); renderAll(); toast(`« ${cur.name} » vient d'être supprimé par quelqu'un d'autre.`); return; }
    if (X0 !== JSON.stringify(common())) { document.querySelectorAll('#blocks .blk').forEach(e => { e._h = null; }); renderMsgs(); renderStage(); }
    else if (names !== JSON.stringify(shared().map(m => [m.id, m.name, dot(m), m.pub]))) renderMsgs();
    const m = msg(); if (before === bare(m)) return renderPeers();
    if (document.activeElement !== $('#msgname')) $('#msgname').value = m.name;
    const gone = sel && !C.find(m, sel); if (gone) { sel = null; if (dlg.classList.contains('studio-dlg')) { closeDlg(); toast('Ce bloc vient d\'être supprimé par quelqu\'un d\'autre.'); } }
    renderStage(); if (kit.onFont && !gone) return kit.onFont();
    if (!gone && was === JSON.stringify([sel && (C.find(m, sel) || {}).b, m.who, m.channel, m.silent, m.ping])) return;
    const a = document.activeElement, w = sel && C.find(m, sel);
    if (a && a.closest('#insp') && !gone) { if (a.matches('textarea.main') && w && w.b.md != null) patchText(a, w.b.md); else stale = true; } else renderInsp();
  }
  $('#insp').addEventListener('focusout', () => setTimeout(() => { if (stale && !(document.activeElement && document.activeElement.closest('#insp'))) { stale = false; renderInsp(); } }));
  let typingAt = 0, typingT; $('#insp').addEventListener('input', () => { typingAt = Date.now(); if (live) { live.here(); clearTimeout(typingT); typingT = setTimeout(() => live && live.here(), 1600); } });
  const lastSeen = new Map();
  function join(room, key, first, saved) {
    live = Live.Session(room, key, {
      state: () => ({ msgs: shared(), x: common() }), applied, tick: () => askImages(),
      who: () => ({ id: S.prefs.me, name: nick(), msg: mineOnly(msg().id) ? '' : msg().id, sel: mineOnly(msg().id) ? '' : sel, typing: Date.now() - typingAt < 1500 }), change: () => { renderPeers(); if (dlg.dataset.k === 'share') paintShare(); },
      hello: p => { if (p.id !== S.prefs.me && Date.now() - (lastSeen.get(p.id) || 0) > 60000) toast(`${p.name} vient d'arriver.`); lastSeen.set(p.id, Date.now()); }, persist: get => { clearTimeout(persistT); persistT = setTimeout(() => { if (live && !asleep) idb('readwrite', s => s.put(get(), 'y:' + room)).catch(() => {}); }, 250); },
      image: async ref => { const f = files.get(ref); if (!f) return null; if (f.blob.size < 6e5) return f.blob; if (f.blob.type === 'image/gif') return f.blob; const i = await createImageBitmap(f.blob), r = Math.min(1, 1600 / Math.max(i.width, i.height)), c = document.createElement('canvas'); c.width = i.width * r; c.height = i.height * r; c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); return new Promise(ok => c.toBlob(ok, 'image/webp', .88)); },
      gotImage: async (ref, blob) => { if (files.has(ref)) return; files.set(ref, { blob, url: URL.createObjectURL(blob) }); try { await decode(ref); } catch { files.delete(ref); return; } idb('readwrite', s => s.put(blob, ref)).catch(() => {}); bcache.clear(); document.querySelectorAll('#blocks .blk').forEach(e => { e._h = null; }); renderStage(); if (kit.onFont) kit.onFont(); },
    }, saved);
    if (tabs) tabs.postMessage('direct'); save(); return live.start(first);
  }
  /* Un seul onglet par navigateur tient le direct : le plus récent. Les autres s'arrêtent, sinon ils se marcheraient dessus. */
  const tabs = typeof BroadcastChannel === 'function' ? new BroadcastChannel('enseigne') : null;
  if (tabs) tabs.onmessage = e => {
    if (e.data !== 'direct' || asleep) return; save(true); asleep = true; const w = live; live = null; if (w) { idb('readwrite', s => s.put(w.bytes(), 'y:' + w.room)).catch(() => {}); setTimeout(() => w.stop(), 3000); } // le temps de passer les dernières frappes au nouvel onglet
    renderPeers(); openDlg('Le direct continue dans un autre onglet', [el('p', {}, 'Enseigne est ouvert ailleurs dans ce navigateur. Tu peux fermer cet onglet.')], btn('Continuer ici', () => location.reload(), 'go')); dlg.addEventListener('close', () => location.reload(), { once: true });
  };
  function leave(quietly) {
    if (!live) return; const r = live.room, b = S.live.back; live.stop(true); live = null; delete S.live;
    if (b) { const u = (a, z) => [...a, ...z.filter(e => !a.some(x => x.id === e.id))]; S.book = u(S.book, b.book); S.emojis = u(S.emojis, b.emojis); S.answers = b.answers; S.brand = b.brand; S.prefs.guild = b.guild; }
    save(); idb('readwrite', s => s.delete('y:' + r)).catch(() => {}); renderAll(); renderPeers(); if (!quietly) toast('Tu as quitté le direct. Les messages restent ici, en copie.');
  }
  const liveURL = () => `${location.href.split(/[?#]/)[0]}#direct=${live.room}.${live.key}`;
  function askImages() { if (!live || !live.ready) return; const R = new Set(shared().flatMap(m => [...C.refs(m)].map(x => x.ref))); if (S.brand.logo) R.add(S.brand.logo); for (const r of R) if (r && !files.has(r)) live.want(r); }
  const goTo = p => { if (!S.msgs.some(m => m.id === p.msg)) return; if (dlg.open) closeDlg(); S.cur = p.msg; sel = null; save(); renderAll(); setPanel(null); const e = p.sel && document.querySelector(`.blk[data-id="${CSS.escape(p.sel)}"]`); if (e) e.scrollIntoView({ block: 'center' }); };
  const face = p => el('button', { type: 'button', class: 'pav', style: '--pc:' + p.color, title: `${p.name} : aller là où il est`, 'aria-label': `Aller là où est ${p.name}`, onclick: () => goTo(p) }, p.name[0].toUpperCase());
  function renderPeers() {
    const box = $('#peers'); document.querySelectorAll('.blk.peer').forEach(e => { e.classList.remove('peer', 'typing'); e.removeAttribute('data-peer'); }); document.querySelectorAll('#msgs .here').forEach(e => e.remove());
    $('#share').textContent = live ? 'En direct' : 'Partager'; $('#share').classList.toggle('livebtn', !!live); if (!live) return box.replaceChildren();
    const L = live.people(); box.replaceChildren(el('button', { type: 'button', class: 'pstate', 'data-s': live.on ? 'ok' : 'off', onclick: shareDlg, title: live.on ? 'Connecté' : 'Reconnexion...' }, live.on ? L.length ? `${L.length + 1} en direct` : 'Seul pour l\'instant' : 'Reconnexion...'), ...L.map(face));
    for (const p of L) {
      const li = p.msg && [...$('#msgs').children].find(x => x.dataset.id === p.msg); if (li) { let h = li.querySelector('.here'); if (!h) li.querySelector('.pick').append(h = el('span', { class: 'here' })); h.append(el('i', { style: '--pc:' + p.color, title: p.name }, p.name[0].toUpperCase())); }
      if (p.msg !== msg().id) continue; const e = p.sel && [...document.querySelectorAll('#blocks .blk')].find(x => x.dataset.id === p.sel); if (e) { e.classList.add('peer'); e.classList.toggle('typing', p.typing); e.dataset.peer = p.typing ? p.name + ' écrit...' : p.name; e.style.setProperty('--pc', p.color); }
    }
  }
  function paintShare() {
    const b = $('#livebox'); if (!b) return; if (b.contains(document.activeElement) && document.activeElement.matches('input')) return;
    const me = input(S.prefs.nick || '', v => { S.prefs.nick = v.slice(0, 24); save(); if (live) live.here(); }, { maxlength: 24, placeholder: 'Ton prénom ou ton pseudo' });
    if (!live) return b.replaceChildren(el('p', {}, `Ton pote ouvre le lien et vous travaillez sur le même projet : ${S.msgs.length > 1 ? `tes ${S.msgs.length} messages` : 'ton message'}, tes images, ton style, tes salons et tes emojis. Chacun voit où l'autre est et ce qu'il écrit.`), field('Ton nom, pour qu\'il te reconnaisse', me), btn('Démarrer le direct', async e => {
      e.target.disabled = true; const { room, key } = Live.fresh(); S.live = { v: 2, room, key, mine: [] }; await join(room, key, { msgs: S.msgs, x: common() }); renderPeers(); paintShare(); copy(liveURL(), 'Lien copié. Envoie-le à ton pote.');
    }, 'go'));
    const L = live.people(), where = p => (S.msgs.find(m => m.id === p.msg) || {}).name;
    b.replaceChildren(field('Lien à envoyer', el('input', { value: liveURL(), readonly: true, onfocus: e => e.target.select() })), el('div', { class: 'chips' }, btn('Copier le lien', () => copy(liveURL(), 'Lien copié. Envoie-le à ton pote.'), 'go'), btn('Quitter le direct', () => { leave(); paintShare(); })),
      el('div', { class: 'who2' }, el('span', { class: 'pav', style: '--pc:var(--lit)' }, nick()[0].toUpperCase()), el('b', {}, nick() + ' (toi)'), ...L.flatMap(p => [face(p), el('div', {}, el('b', {}, p.name), where(p) && el('p', { class: 'hint' }, 'sur ' + where(p)))])), field('Ton nom', me),
      el('p', { class: 'hint' }, live.on ? 'Toute personne qui a ce lien peut modifier le projet. Le contenu est chiffré ; tes webhooks et ton bot ne sont jamais partagés.' : 'Connexion au relais... Si ça dure, ton réseau bloque peut-être les WebSockets.'));
  }
  function shareDlg() {
    openDlg('Partager', [el('div', { class: 'item' }, el('h3', {}, live ? 'Vous êtes en direct' : 'Travailler à plusieurs, en direct'), el('div', { class: 'f', id: 'livebox', style: 'gap:14px' })), el('div', { class: 'item' }, el('h3', {}, 'Envoyer une copie'), el('p', { class: 'hint' }, 'Un lien qui ouvre une copie du message. Vos changements restent séparés.'), btn('Copier le lien de la copie', shareLink))]);
    dlg.dataset.k = 'share'; dlg.addEventListener('close', () => { delete dlg.dataset.k; }, { once: true }); paintShare();
  }
  let waking = null;
  const resume = () => waking || (waking = (async () => {
    if (S.oldLive) { delete S.oldLive; save(); toast('Le direct a changé : il partage maintenant tout le projet. Relance-le depuis Partager et renvoie le lien.'); }
    const l = S.live; if (!l || live) return; let saved = null; try { saved = await idb('readonly', s => s.get('y:' + l.room)); } catch { /* reprise depuis les autres */ } if (S.live && S.live.room === l.room && !live) { await join(l.room, l.key, null, saved || undefined); renderPeers(); }
  })());
  function joinLink(p) {
    history.replaceState(null, '', location.pathname + location.search); if (S.live && S.live.room === p.room) return resume(); // déjà dedans : pas de deuxième entrée
    const go = async () => {
      closeDlg(); await resume(); if (live) leave(true); toast('Connexion...');
      S.live = { v: 2, room: p.room, key: p.key, fresh: true, mine: S.msgs.map(m => m.id), back: JSON.parse(JSON.stringify({ ...Object.fromEntries(KEEP.map(k => [k, S[k]])), guild: S.prefs.guild || '' })) };
      await join(p.room, p.key, null); renderPeers(); const w = live; setTimeout(() => { if (live === w && !w.ready) toast(w.on ? 'Personne n\'est là pour l\'instant. Je me synchronise dès que ton pote rouvre l\'outil.' : 'Le relais ne répond pas. Vérifie ta connexion.'); }, 9000);
    };
    openDlg('Rejoindre le projet', [el('p', {}, 'Quelqu\'un t\'invite à travailler avec lui en direct sur ses messages Discord. Tes brouillons à toi restent dans ton navigateur, il ne les voit pas.'), field('Ton nom', input(S.prefs.nick || '', v => { S.prefs.nick = v.slice(0, 24); save(); }, { maxlength: 24, placeholder: 'Ton prénom ou ton pseudo', onkeydown: e => e.key === 'Enter' && go() }))], btn('Rejoindre', go, 'go'));
    dlg.querySelector('.f input, input').focus();
  }

  /* ---------- branchements ---------- */
  $('#undo').innerHTML = svg('undo'); $('#redo').innerHTML = svg('redo');
  $('#undo').onclick = () => travel('u', 'r'); $('#redo').onclick = () => travel('r', 'u');
  $('#share').onclick = shareDlg; $('#code').onclick = codeDlg; $('#send').onclick = () => sendDlg(); $('#new').onclick = newDlg; $('#import').onclick = importDlg; $('#backup').onclick = backup; $('#detect').onclick = pasteDlg; $('#show').onclick = () => showDlg(); $('#brand').onclick = brandDlg; $('#setup').onclick = setupDlg; $('#pubup').onclick = allDlg;
  $('#whobtn').onclick = () => select(null, true);
  $('#meter').onclick = () => { const s = issues.find(i => i.level === 'stop' && !hole(i)); if (s) return goIssue(s); if (C.holes(msg()).length) return fillDlg(); goIssue(issues.find(i => i.id)); };
  $('#msgname').addEventListener('input', e => edit(m => { m.name = e.target.value.trim() || 'Sans nom'; }, 'name')); $('#msgname').addEventListener('blur', e => e.target.value = msg().name); $('#msgname').addEventListener('keydown', e => e.key === 'Enter' && e.target.blur());
  $('#pal').append(...[['card', 'Carte'], ['text', 'Texte'], ['banner', 'Bannière'], ['image', 'Image'], ['list', 'Boutiques'], ['section', 'Texte, image'], ['sep', 'Séparateur'], ['buttons', 'Boutons']].map(([k, t]) => el('button', { type: 'button', html: pic(k) + `<span>${t}</span>`, onclick: () => add(k) })));
  const theme = seg('Thème de l\'aperçu', [['dark', 'Sombre'], ['ash', 'Cendre'], ['light', 'Clair']], null, v => { S.prefs.theme = v; save(); $('#screen').dataset.theme = v; }); const width = seg('Largeur de l\'aperçu', [['pc', 'Ordinateur'], ['tel', 'Téléphone']], null, v => { S.prefs.phone = v === 'tel'; save(); $('#screen').classList.toggle('phone', S.prefs.phone); });
  theme.classList.remove('full'); width.classList.remove('full'); theme.id = 'theme'; width.id = 'width'; $('#theme').replaceWith(theme); $('#width').replaceWith(width);
  $('#left').prepend(closer());
  document.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { const t = b.dataset.tab; if (t === 'more') { setPanel(null); return openDlg('Plus', el('div', { class: 'menu' }, btn('Coller et détecter', pasteDlg, ''), btn('Voir les exemples', () => showDlg(), ''), btn('Style de mon serveur', brandDlg, ''), btn('Travailler à plusieurs, partager', shareDlg, ''), btn('Voir le code du bot', codeDlg, ''), btn('Importer un message', importDlg, ''), btn('Tout sauvegarder', () => { closeDlg(); backup(); }, ''), btn('Préparer mes salons', setupDlg, ''), btn('Tout publier', allDlg, ''))); } if (panel === t) return setPanel(null); if (t === 'insp') renderInsp(); setPanel(t); });
  narrow.addEventListener('change', () => setPanel(null));
  addEventListener('keydown', e => {
    if (dlg.open) return; const k = e.key.toLowerCase(), mod = e.ctrlKey || e.metaKey;
    if (mod && !e.altKey && (k === 'z' || k === 'y')) { e.preventDefault(); const t = document.activeElement && document.activeElement.closest('#insp textarea'); k === 'y' || e.shiftKey ? travel('r', 'u') : travel('u', 'r'); if (t) { const n = $('#insp textarea'); if (n) { n.focus({ preventScroll: true }); n.setSelectionRange(n.value.length, n.value.length); } } }
    // Suppr efface le bloc choisi, sauf quand on est en train d'écrire.
    if (e.key === 'Delete' && sel && !(e.target.closest && e.target.closest('input,textarea,select,.blk,.msgs'))) { e.preventDefault(); remove(sel); }
    if (e.key === 'Delete' && e.target.closest && e.target.closest('.msgs .pick')) { e.preventDefault(); e.target.closest('li').querySelectorAll('.tools .icon')[1].click(); }
    if (e.key === 'Escape') { if (panel) setPanel(null); else if (sel) { const id = sel; select(null); const n = document.querySelector(`.blk[data-id="${id}"]`); if (n && n.tabIndex === 0) n.focus({ preventScroll: true }); } }
  });
  const kit = {
    C, el, btn, ib, seg, field, input, check, svg, pic, toast, openDlg, dlg, edit, travel, stack: () => inLive() ? { u: Array(live.undos(msg().id)), r: Array(live.redos(msg().id)) } : stack(), files, storeFile, decode, pickFile, need, emojiGrid, download, renderAll, draw: drawMedia, onFont: null,
    tones: (m, c) => Banner.tones(m, c, image), colors: brandColors, brandLogo: () => image(S.brand.logo) ? S.brand.logo : '', quiet: v => { quiet = v; },
    spread: L => { closeDlg(); bulk(() => S.msgs.forEach(m => { for (const x of C.medias(m)) if (x.m.kind === 'banner') studio.wear(x.m, L); }), 'Style appliqué à toutes tes bannières.'); },
  };
  const studio = Studio(kit);
  const tick = () => { $('#now').textContent = "Aujourd'hui à " + new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }); }; tick(); setInterval(tick, 20000);

  S = load();
  if (!S.msgs.length) { S.msgs = ['fonctionnement', 'boutiques', 'gratuite', 'ticket', 'regles', 'parrainage'].map(k => Templates.find(t => t.key === k).build()); S.cur = S.msgs[0].id; }
  if (!S.cur) S.cur = S.msgs[0].id;
  if (!S.prefs.me) S.prefs.me = C.uid().slice(0, 24);
  settle(); // répare les boutons enregistrés avant que le serveur soit connu
  theme.children[['dark', 'ash', 'light'].indexOf(S.prefs.theme)].setAttribute('aria-pressed', 'true'); width.children[+S.prefs.phone].setAttribute('aria-pressed', 'true');
  renderAll(); setPanel(null); save();
  const again = () => { bcache.clear(); renderAll(); };
  Promise.all(['800 expanded 90px Archivo', '500 30px Archivo'].map(f => document.fonts.load(f, 'Règlé'))).then(again, () => {});
  addEventListener('hashchange', readHash);
  loadFiles().then(() => { resume(); if (files.size) renderAll(); if (/^#exemples(=\w+)?$/.test(location.hash) || (S.prefs.seen !== 1 && !location.hash && !S.live)) { S.prefs.seen = 1; save(); const [, k] = location.hash.split('='); if (location.hash) history.replaceState(null, '', location.pathname + location.search); showDlg(k); } if (location.hash === '#salons') { history.replaceState(null, '', location.pathname + location.search); setupDlg(); } return readHash(); });
})();
