/* Reconnaît ce que l'on colle : webhook, invitation, lien, couleurs, liste de boutiques, règlement écrit en vrac... */
(function (root, f) { if (typeof module === 'object' && module.exports) module.exports = f(require('./core.js'), require('./templates.js')); else root.Detect = f(root.Core, root.Templates); })(typeof self !== 'undefined' ? self : this, function (C, Templates) {
  'use strict';
  const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const SHOPS = [
    ['Mode', '👕', 'zara|h&m|hm|shein|asos|zalando|bershka|pull&bear|pull and bear|mango|uniqlo|primark|kiabi|celio|jules|levis|lacoste|ralph lauren|tommy hilfiger|calvin klein|carhartt|stussy|supreme|corteiz|the north face|patagonia|vinted|la redoute|massimo dutti|stradivarius|boohoo|prettylittlething|gymshark|superdry|napapijri|jack & jones|veepee|temu'],
    ['Baskets', '👟', 'nike|adidas|jordan|new balance|asics|puma|foot locker|footlocker|jd sports|jdsports|courir|snipes|size|converse|vans|salomon|kickz|sneakers|wethenew|stockx|reebok|on running|hoka|crocs|ugg|timberland|birkenstock'],
    ['Tech', '💻', 'apple|samsung|fnac|darty|boulanger|ldlc|materiel.net|cdiscount|dell|asus|hp|logitech|razer|sony|bose|jbl|dyson|xiaomi|google store|back market|backmarket|rueducommerce|topachat|corsair|microsoft|dji|gopro|marshall|beats'],
    ['Beauté', '💄', 'sephora|nocibe|marionnaud|yves rocher|kiko|mac|lush|rituals|notino|dior beauty|fenty|loccitane|the body shop|nyx|lookfantastic|cult beauty|aroma zone'],
    ['Maison', '🛋️', 'ikea|maisons du monde|leroy merlin|castorama|conforama|but|la foirfouille|gifi|action|zara home|hm home|made|westwing|alinea|manomano|bricomarche|truffaut'],
    ['Repas', '🍔', 'uber eats|ubereats|deliveroo|just eat|mcdonalds|mcdo|kfc|burger king|dominos|domino s|pizza hut|subway|starbucks|quick|five guys|otacos|o tacos|too good to go|hellofresh|carrefour|auchan|leclerc|lidl|monoprix|picard|intermarche|flink|gorillas'],
    ['Voyage', '✈️', 'booking|airbnb|expedia|hotels.com|hotelscom|sncf|ouigo|trainline|flixbus|blablacar|ryanair|easyjet|air france|transavia|uber|bolt|heetch|kayak|opodo|agoda|center parcs|disneyland|disney land|parc asterix'],
    ['Jeux et loisirs', '🎮', 'steam|playstation|psn|xbox|nintendo|epic games|instant gaming|roblox|fortnite|riot|valorant|micromania|lego|king jouet|joueclub|netflix|spotify|disney+|disney plus|prime video|deezer|youtube premium|canal+|canal plus|crunchyroll|discord nitro|nitro|twitch|smyths|cultura|pathe|ugc'],
    ['Sport', '⚽', 'decathlon|intersport|go sport|gosport|basic fit|basicfit|fitness park|myprotein|prozis|under armour|foodspring|bulk|lululemon|oakley'],
    ['Luxe', '💎', 'louis vuitton|gucci|dior|chanel|prada|balenciaga|hermes|saint laurent|ysl|burberry|moncler|stone island|farfetch|ssense|mytheresa|versace|fendi|off white|rolex|cartier|pandora|swarovski|ray ban|rayban'],
    ['Tout en un', '🛒', 'amazon|aliexpress|ebay|rakuten|etsy|galeries lafayette|printemps|showroomprive|walmart|wish|alibaba|costco'],
  ].map(([cat, icon, names]) => ({ cat, icon, names: names.split('|') }));
  const INDEX = new Map(SHOPS.flatMap(s => s.names.map(n => [norm(n), s])));
  function shop(name) {
    const w = String(name).trim().split(/[\s/+(]+/); for (let n = Math.min(4, w.length); n; n--) { const k = norm(w.slice(0, n).join('')); if (k.length > 1 && INDEX.has(k)) { const s = INDEX.get(k); return { cat: s.cat, icon: s.icon }; } } return null;
  }
  const enrich = rows => rows.map(r => r.st === 'head' || r.icon ? r : { ...r, icon: (shop(r.name) || {}).icon || '' });
  /* Range par catégorie. Les boutiques inconnues finissent dans « Autres », rien n'est perdu. */
  function byCategory(rows) {
    const g = new Map(); for (const r of rows) if (r.st !== 'head') { const s = shop(r.name), k = s ? s.cat : 'Autres'; g.has(k) || g.set(k, []); g.get(k).push(s ? { ...r, icon: s.icon } : r); }
    return [...SHOPS.map(s => s.cat), 'Autres'].filter(k => g.has(k)).flatMap(k => [{ st: 'head', name: (SHOPS.find(s => s.cat === k) || { icon: '🛍️' }).icon + ' ' + k, deal: '', icon: '' }, ...g.get(k)]);
  }

  /* ---------- texte en vrac vers message ---------- */
  const EMO = /^(?:\p{RI}\p{RI}|[#*0-9]\uFE0F?\u20E3|(?:\p{Emoji_Presentation}|\p{Extended_Pictographic}\uFE0F?)(?:\p{EMod}|\uFE0F|\u200D(?:\p{Emoji_Presentation}|\p{Extended_Pictographic}))*)+\s*/u;
  const bare = s => s.replace(/^#{1,3}\s+/, '').replace(/^>\s*/, '').replace(/^(\*\*|__|\*|_)+|(\*\*|__|\*|_)+$/g, '').trim();
  const SUJETS = [
    ['regles', /r[eèé]gle|r[eè]glement|interdit|sanction|bannissement|respect/gi], ['parrainage', /parrain|filleul|invite|invitation/gi], ['gratuite', /gratuit|offert|gagner|cadeau|giveaway/gi], ['boutiques', /boutique|magasin|enseigne|r[eé]duction|remise|promo/gi],
    ['fonctionnement', /comment ([çc]a|commander|faire)|fonctionne|[eé]tape|proc[eé]dure/gi], ['bienvenue', /bienvenue|welcome/gi], ['faq', /faq|question|\?\s*$/gim], ['annonce', /annonce|nouveau|mise [aà] jour|d[eè]s maintenant/gi],
  ];
  // « RÈGLEMENT DU SERVEUR 📜 » devient « Règlement du serveur ».
  const calm = s => { const l = s.replace(/[^\p{L}]/gu, ''); return l.length > 4 && l === l.toUpperCase() ? s[0] + s.slice(1).toLowerCase() : s; }, up1 = s => s.replace(/^(\p{Ll})/u, c => c.toUpperCase());
  const TAIL = /\s*(?:\p{Extended_Pictographic}\uFE0F?\s*)+$/u;
  const PLURIEL = (n, a) => `${n} ${a}${n > 1 ? 's' : ''}`;
  function toMessage(raw) {
    const lines = String(raw).replace(/\r/g, '').replace(/[\u200b\ufeff]/g, '').split('\n').map(l => l.replace(/\s+$/, '')), found = [];
    const isSep = l => /^\s*([-=_━─═~•·*▬┈]\s?){3,}\s*$/.test(l), link = l => { let m = /^(?:[-*•]\s+)?\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/.exec(l.trim()) || /^(?:[-*•]\s+)?(.{2,60}?)\s*(?::|→|➜|=>|->)\s*<?(https?:\/\/[^\s>]+)>?$/.exec(l.trim()); if (m) return { label: bare(m[1]), url: m[2] }; m = /^<?(https?:\/\/[^\s>]+)>?$/.exec(l.trim()); return m ? { label: '', url: m[1] } : null; };
    const head = (l, next) => {
      const s = l.trim(), t = bare(s).replace(EMO, ''); if (!t || t.length > 64 || /^([-*•●▪➤→➜✦»]|\d+[.)])\s/.test(s) || link(s)) return 0;
      if (/^#{1,3}\s/.test(s)) return 2; if (/^(\*\*|__)[^]+(\*\*|__)$/.test(s) && !/\*\*.+\*\*.+\*\*/.test(s)) return 2;
      const letters = t.replace(/[^\p{L}]/gu, ''); if (letters.length > 3 && letters === letters.toUpperCase()) return 2;
      if (/:$/.test(t) && next) return 1; if (EMO.test(s) && t.length < 42 && next && !/[.!,;]$/.test(t) && !/:/.test(t)) return 1; return 0;
    };
    const key = SUJETS.map(([k, r]) => [k, (raw.match(r) || []).length]).sort((a, b) => b[1] - a[1])[0], tpl = key[1] ? Templates.find(t => t.key === key[0]) : null, proto = tpl ? tpl.build() : null;
    let i = 0; while (i < lines.length && (!lines[i].trim() || isSep(lines[i]))) i++;
    // Titre : la première ligne si elle est courte et ressemble à un titre.
    let title = ''; const first = lines[i] || '', cap1 = calm(bare(first).replace(EMO, '').replace(TAIL, '').replace(/\s*:$/, ''));
    if (first && !link(first) && cap1.length && cap1.length <= 46 && !/[.!;,]$/.test(cap1.replace(/!$/, '')) && !/^([-•●]|\d+[.)])\s/.test(first.trim()) && lines.slice(i + 1).some(l => l.trim())) { title = cap1; i++; }
    const items = [], links = []; let buf = [], rules = 0;
    const flush = () => { while (buf.length && !buf[0].trim()) buf.shift(); while (buf.length && !buf[buf.length - 1].trim()) buf.pop(); if (buf.length) items.push(C.make.text(buf.join('\n').replace(/\n{3,}/g, '\n\n'))); buf = []; };
    const cut = () => { flush(); if (items.length && items[items.length - 1].type !== 'sep') items.push(C.make.sep()); };
    for (; i < lines.length; i++) {
      const l = lines[i], s = l.trim(), next = lines.slice(i + 1).find(x => x.trim());
      if (!s) { buf.push(''); continue; }
      if (isSep(s)) { cut(); continue; }
      // Au moins trois lignes « boutique réduction » à la suite deviennent une liste.
      const run = []; for (let j = i; j < lines.length && lines[j].trim(); j++) { const r = C.parseList(lines[j])[0]; if (r && r.st !== 'head' && r.name.length < 40 && (/\d+\s*(%|€)/.test(r.deal) || shop(r.name) && r.deal.length < 40)) run.push(r); else break; }
      if (run.length > 2) { flush(); items.push(C.make.list(enrich(run))); found.push(PLURIEL(run.length, 'boutique')); i += run.length - 1; continue; }
      const u = link(s); if (u && links.length < 5) { links.push(u); continue; }
      const h = head(s, next); if (h) { cut(); buf.push('## ' + (EMO.exec(bare(s)) || [''])[0] + calm(bare(s).replace(EMO, '').replace(TAIL, '').replace(/\s*:$/, ''))); continue; }
      const num = /^(?:\*\*)?(?:(?:r[èe]gle|article|[ée]tape)\s*)?(?:n[°o]\s*)?(\d{1,2}|[①-⑳]|\d\uFE0F?\u20E3|🔟)\s*(?:[.)°:\-–—]|\s)\s*(.+)$/iu.exec(s);
      if (num && (/^[\d①-⑳]/.test(num[1]) || num[1] === '🔟') && !/^\d+\s*(%|€|h\b|ans|jours|heures|minutes)/i.test(s)) {
        const n = /[①-⑳]/.test(num[1]) ? num[1].charCodeAt(0) - 9311 : num[1] === '🔟' ? 10 : parseInt(num[1]), body = num[2].replace(/^\*\*|\*\*$/g, ''), two = /^(.{2,44}?)(?:\*\*)?\s*(?::|\s[-–—]\s)\s*(?:\*\*)?(.{3,})$/.exec(body); rules++;
        if (two) buf.push(`### ${n}. ${up1(calm(bare(two[1])))}`, up1(two[2])); else if (body.length < 46 && next && !/^\d/.test(next.trim()) && lines[i + 1] && lines[i + 1].trim()) buf.push(`### ${n}. ${up1(calm(bare(body)))}`); else buf.push(`${n}. ${up1(body)}`); continue;
      }
      const dot = /^[-*•●▪➤→➜✦»]\s+(.+)$/.exec(s); if (dot) { buf.push('- ' + up1(dot[1])); continue; }
      const kv = /^((?:\p{Extended_Pictographic}\uFE0F?\s*)?[\p{L}][\p{L} '’]{1,26}?)\s*:\s+(\S.*)$/u.exec(s); if (kv && !/https?$/.test(kv[1])) { buf.push(`**${kv[1]}** : ${kv[2]}`); continue; }
      buf.push(l);
    }
    flush(); while (items.length && items[items.length - 1].type === 'sep') items.pop();
    if (rules) found.push(key[0] === 'regles' ? PLURIEL(rules, 'règle') : PLURIEL(rules, 'point'));
    // Trop de blocs : les séparateurs sautent d'abord, le texte jamais.
    while (items.length > 34 && items.some(x => x.type === 'sep')) items.splice(items.findIndex(x => x.type === 'sep'), 1);
    if (links.length) { items.push(C.make.buttons(links.map(u => C.make.button(u.label || (/discord\.(gg|com)/.test(u.url) ? 'Rejoindre' : new URL(u.url).hostname.replace(/^www\./, '')), u.url, '🔗')))); found.push(PLURIEL(links.length, 'lien') + ' en bouton'); }
    const b = proto && C.medias(proto).next().value, name = title || (tpl ? tpl.name : 'Nouveau message');
    if (tpl) found.unshift(`sujet : ${tpl.name.toLowerCase()}`); if (title) found.push('le titre');
    const m = C.make.message(name, [C.make.card(proto ? proto.blocks[0].color : '#5865f2', [C.make.gallery([Object.assign(C.banner(name, '', b ? b.m.motif : 'aurore'), { alt: name })]), ...items])]);
    if (tpl) m.channel = tpl.channel; return { message: m, found };
  }

  /* Que vient on de coller ? Le premier cas sûr gagne ; à défaut, c'est du texte. */
  function detect(input) {
    const s = String(input || '').trim(); if (!s) return null;
    if (C.parseWebhook(s)) return { kind: 'webhook', url: s };
    if (C.parseLink(s)) return { kind: 'message', url: s };
    let m = /^(?:https?:\/\/)?(?:www\.)?(?:discord\.gg|discord(?:app)?\.com\/invite)\/([\w-]{2,40})\/?(?:\?.*)?$/i.exec(s); if (m) return { kind: 'invite', code: m[1] };
    if (/^https:/.test(s) && !/\s/.test(s) && C.parseChannel(s)) return { kind: 'channel', url: s };
    if (/^(?:<#)?\d{17,20}>?$/.test(s)) return { kind: 'channel', url: s };
    // Un texte avec une case « salon » et un identifiant posé à côté : on relie les deux.
    const ids = s.split('\n').filter(l => C.parseChannel(l)), slot = [...new Set([...s.matchAll(C.HOLE)].map(x => x[1]).filter(h => /^salon /.test(h)))];
    if (ids.length === 1 && slot.length === 1) { const r = toMessage(s.split('\n').filter(l => l !== ids[0]).join('\n')); C.fill(r.message, { [slot[0]]: ids[0] }); return { kind: 'text', ...r, link: { hole: slot[0], value: ids[0].trim() }, found: [...r.found, `le ${slot[0]}`] }; }
    m = /^<(a?):(\w{2,32}):(\d{15,22})>$/.exec(s); if (m) return { kind: 'emoji', id: m[3], name: m[2], animated: !!m[1] };
    if (/^[{[]/.test(s) || /^```(json)?\s*[{[]/.test(s)) { try { return { kind: 'json', result: C.fromJSON(s) }; } catch { /* traité comme du texte */ } }
    const cols = s.split(/[\s,;]+/); if (cols.length < 9 && cols.every(c => /^#?[0-9a-f]{6}$/i.test(c)) && (s.includes('#') || cols.length > 1 || /[a-f]/i.test(s))) return { kind: 'colors', colors: cols.map(c => '#' + c.replace('#', '').toLowerCase()) };
    if (/^https?:\/\/\S+$/.test(s)) return /\.(png|jpe?g|gif|webp)(\?\S*)?$/i.test(s) ? { kind: 'image', url: s } : { kind: 'link', url: s };
    const rows = C.parseList(s), real = rows.filter(r => r.st !== 'head'), hit = real.filter(r => r.name.length < 40 && (/\d+\s*(%|€)/.test(r.deal) || shop(r.name))).length;
    if (real.length > 1 && hit / real.length > .65) return { kind: 'shops', rows: enrich(rows), known: real.filter(r => shop(r.name)).length };
    return { kind: 'text', ...toMessage(s) };
  }
  return { detect, toMessage, shop, enrich, byCategory };
});
