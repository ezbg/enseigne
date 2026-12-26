// node tests/core.test.js
const A = require('assert'), C = require('../core.js'), T = require('../templates.js');
const id = '123456789012345678';
const has = (h, ...x) => x.forEach(y => A(h.includes(y), `${y}\nabsent de\n${h}`));
// modèles : valides une fois complétés, sous les limites
for (const t of T) { const m = t.build(); A(m.blocks.length); for (const i of C.validate(m)) A(i.level === 'warn' || /lien|À compléter/.test(i.text), t.key + ' ' + i.text); A.equal(JSON.stringify(m).match(/[–—]/), null); }
// markdown
const md = C.markdown;
has(md('**a *b* c**'), '<strong>a <em>b</em> c</strong>'); has(md('***x***'), 'x</'); has(md('snake_case_name'), 'snake_case_name'); has(md('\\*pas gras\\*'), '*pas gras*');
has(md('<img src=x onerror=alert(1)>'), '&lt;img');
A(!md('[<b>x</b>](https://a.fr)').includes('<b>')); has(md('[x](javascript:alert(1))'), 'javascript'); A(!md('[x](javascript:alert(1))').includes('d-link'));
has(md(`<@${id}> <@&${id}> <#${id}>`, { book: [{ id, kind: 'role', name: '<b>', color: '#ff0000' }] }), '@membre', '@&lt;b&gt;', '# salon');
has(md('1️⃣ ok 12'), '31-20e3', ' ok 12'); has(md('<t:0:R>', { now: 86400000 }), 'hier'); has(md('- a\n  - b\n- c'), '<li>a<ul><li>b</li></ul></li><li>c</li>');
has(md('>>> a\nb'), '<blockquote>'); has(md('```js\na<b\n```'), 'a&lt;b'); has(md('#pas un titre'), '#pas un titre'); has(md('[[trou]]'), 'd-hole');
{ const t = Date.now(); md('*'.repeat(3000) + '_'.repeat(3000) + '|'.repeat(2000)); md('[['.repeat(2000)); md('**a '.repeat(1000)); md('[a'.repeat(2000)); md('[a](http'.repeat(500)); md('*a _b '.repeat(700)); md('||a'.repeat(1300)); md('`'.repeat(4000)); md('- '.repeat(2000)); md('```a'.repeat(1000)); A(Date.now() - t < 1500, 'markdown trop lent ' + (Date.now() - t)); }
// contrôle
const M = (...b) => C.make.message('m', b), lv = m => C.validate(m).map(i => i.level + ' ' + i.text).join('\n');
A.match(lv(M()), /stop.*vide/); A.match(lv(M(C.make.text('a'.repeat(4001)))), /1 caractères en trop/); A.equal(lv(M(C.make.text('ok'))), '');
A.match(lv(M(...Array(41).fill(0).map(() => C.make.sep()))), /1 éléments en trop/); A.match(lv(M(C.make.text(':tada: yo'))), /:tada:/); A.equal(lv(M(C.make.text('à 12:30:45 https://a.fr:80:x `:a:`'))), '');
A.match(lv(M(C.make.text('va dans #règles'))), /#règles/); A.match(lv(M(C.make.buttons([C.make.button('x', 'discord.gg/x')]))), /https/); A.equal(lv(M(C.make.buttons([C.make.button('x', 'discord://-/channels/1/2')]))), '');
A.match(lv(M(C.make.text(`<:ok:${id}> [[prix]]`))), /^stop À compléter : prix\.$/);
{ const m = M(C.make.text('x')); m.who.name = 'Mon Discord'; A.match(lv(m), /discord/); }
{ const long = Array.from({ length: 150 }, (_, i) => `### Règle ${i}\nTexte de la règle numéro ${i}, assez long pour remplir la ligne.`).join('\n'), m = M(C.make.text('haut'), C.make.card('#ff0000', [C.make.gallery([C.banner('x')]), C.make.text(long), C.make.sep(), ...Array(45).fill(0).map(() => C.make.text('z'))])), parts = C.split(m);
  A(parts.length >= 3); for (const b of parts) { const x = M(...b); A.equal(lv(x), ''); const n = C.count(x); A(n.text <= 4000 && n.comps <= 40); } const all = parts.flat().flatMap(b => b.items || [b]).filter(b => b.md).map(b => b.md).join('\n'); A.equal(all.replace(/\s+/g, ''), ('haut' + long + 'z'.repeat(45)).replace(/\s+/g, '')); A(parts.flat().filter(b => b.type === 'card').every(b => b.color === '#ff0000')); A.equal(C.split(M(C.make.text('a'.repeat(9000)))).length, 3); }
// aller, retour, noms de fichiers uniques, chemins
const full = M(C.make.text('haut'), C.make.card('#00ff00', [C.make.gallery([C.banner('Été !'), C.banner('Été !'), { kind: 'file', ref: 'r', name: 'Mon image.PNG', alt: 'a', spoiler: true }]), C.make.section('s', 'button', C.make.button('b', 'https://a.fr', `<a:x_y:${id}>`)), C.make.section('t', 'image', C.link('https://a.fr/i.png')), C.make.sep(false, true), C.make.buttons([C.make.button('', 'https://a.fr', '🎉')])]));
const p = C.toPayload(full); A.deepEqual(p.files.map(f => f.name), ['banniere-ete.png', 'banniere-ete-2.png', 'mon-image.png']); A.equal(p.payload.components[1].accent_color, 65280); A.equal(p.payload.flags, 32768); A.equal(p.paths['1.1'], full.blocks[1].items[1].id);
A.equal(C.count(full).comps, 12);
const back = C.fromJSON(JSON.stringify(p.payload)).messages[0], q = C.toPayload(back).payload; A.deepEqual(q.components, p.payload.components);
// imports
const e = C.fromJSON({ content: 'yo', embeds: [{ title: 'T', url: 'https://a.fr', description: 'D', color: 255, fields: [{ name: 'a', value: 'b', inline: true }], image: { url: 'https://a.fr/a.png' }, thumbnail: { url: 'https://a.fr/t.png' }, footer: { text: 'f' }, timestamp: '2026-01-01T00:00:00Z', author: { name: 'moi' } }] });
A.equal(e.messages[0].blocks[1].color, '#0000ff'); A.equal(e.messages[0].blocks[1].items.length, 4); A.match(e.notes[0], /colonnes/);
A.equal(C.fromJSON({ messages: [{ data: { content: 'a' } }, { data: { content: 'b' } }] }).messages.length, 2); A.equal(C.fromJSON([{ description: 'x' }]).messages[0].blocks[0].type, 'card');
for (const bad of ['', '{', '[]', 'null', '3', '{"a":1}', '{"components":[null,{"type":17}]}', '{"embeds":[null]}']) { try { C.fromJSON(bad).messages.forEach(m => C.toPayload(m)); } catch (x) { A.match(x.message, /JSON/); } }
for (const bad of [null, {}, { blocks: 3 }, { blocks: [null, 1, { type: 'card' }, { type: 'section' }, { type: 'gallery', items: [null] }, { type: 'buttons', items: [null] }, { type: 'card', items: [{ type: 'card' }] }], who: 3, sent: 'x' }]) { const m = C.cleanMessage(bad); if (m) { C.toPayload(m); C.validate(m); } }
// adresses et erreurs
A(C.parseWebhook(`https://canary.discord.com/api/v10/webhooks/${id}/${'a'.repeat(68)}`)); A(!C.parseWebhook(`https://discord.com.evil.fr/api/webhooks/${id}/${'a'.repeat(68)}`)); A(!C.parseWebhook(`https://evil.fr/?https://discord.com/api/webhooks/${id}/${'a'.repeat(68)}`));
A.equal(C.explain(400, { code: 50035, message: 'Invalid Form Body', errors: { components: { 1: { components: { 1: { accessory: { url: { _errors: [{ message: 'Not a well formed URL.' }] } } } } } } } }, false, p.paths).id, full.blocks[1].items[1].id);
console.log('ok');
// liste de boutiques et cases à compléter
{ const r = C.parseList('Mode :\nZara : 50%\nAmazon 30 %\n- Nike - 40 € offerts\n🆕 Shein\n🟠 Ikea\nApple : bientôt'); A.deepEqual(r.map(x => x.st), ['head', 'ok', 'ok', 'ok', 'new', 'pause', 'pause']); A.deepEqual([r[2].name, r[2].deal, r[3].name, r[3].deal], ['Amazon', '30 %', 'Nike', '40 € offerts']);
  const b = C.make.list(r); A.deepEqual(C.parseList(C.listText(b)), r); A.deepEqual(C.parseList(C.mdOf(b)).map(x => x.name), r.map(x => x.name));
  const big = C.split(M(C.make.card('#ff0000', [C.make.list(Array.from({ length: 200 }, (_, i) => ({ st: 'ok', name: 'Boutique numéro ' + i, deal: '30 % sur tout le site' })))]))); A(big.length > 1); A.equal(big.flat().flatMap(x => x.items).flatMap(x => x.rows).length, 200); big.forEach(x => A.equal(lv(M(...x)), ''));
  for (const k of ['fonctionnement', 'boutiques', 'gratuite']) { const m = T.find(t => t.key === k).build(), H = C.holes(m); A(H.length); const ans = Object.fromEntries(H.map(h => [h, h.startsWith('salon') ? `https://discord.com/channels/${id}/${id}` : 'Zara 50 %'])); C.fill(m, ans); A.deepEqual(C.holes(m), [], k); A.equal(lv(m), '', k); A(JSON.stringify(C.toPayload(m).payload).includes(`https://discord.com/channels/${id}/${id}`)); }
  const m = T.find(t => t.key === 'gratuite').build(); C.fill(m, { 'salon tickets': id }); A(JSON.stringify(m).includes(`<#${id}>`)); A(C.holes(m).includes('salon tickets'), 'sans serveur, le bouton reste à compléter'); C.fill(m, { 'salon tickets': id }, id); A(!C.holes(m).includes('salon tickets')); }
console.log('ok liste et cases');
// vitrine : chaque exemple est complet avec les réponses de démonstration
for (const t of T) { const m = t.build(), a = { ...T.demo, ...Object.fromEntries(Object.keys(T.salons).map(k => [k, `<#${id}>`])) }; C.fill(m, a, id); A.deepEqual(C.holes(m), [], t.key); A.deepEqual(C.validate(m), [], t.key + JSON.stringify(C.validate(m))); const c = C.count(m); A(c.comps <= 40 && c.text < 2500, t.key); A.deepEqual(C.toPayload(C.cleanMessage(m)).payload, C.toPayload(m).payload, t.key); }
console.log('ok vitrine');
// bouton vers un salon écrit en mention ou en identifiant
{ const m = M(C.make.buttons([C.make.button('a', `<#${id}>`), C.make.button('b', id), C.make.button('c', 'https://a.fr')])); A.match(lv(m), /il manque juste ton serveur/); A(!/https:\/\//.test(lv(m))); A.equal(C.fixUrls(m, ''), 0); A.equal(C.fixUrls(m, '999999999999999999'), 2); A.equal(lv(m), ''); A.equal(m.blocks[0].items[0].url, `https://discord.com/channels/999999999999999999/${id}`); A.equal(m.blocks[0].items[2].url, 'https://a.fr'); }
{ const m = C.cleanMessage({ blocks: [{ type: 'text', md: 'a' }, { type: 'card', items: [{ type: 'text', md: 'b' }] }] }); for (const { b } of C.walk(m)) A.equal(typeof b.id, 'string', 'bloc importé sans identifiant'); }
{ const m = C.cleanMessage(T.find(t => t.key === 'rayons').build()), R = [...C.walk(m)].filter(w => w.b.type === 'list').flatMap(w => w.b.rows.map(r => r.name)); A.equal(R.length, 72, 'la description annonce 72'); A.equal(new Set(R).size, 72, 'aucune boutique en double'); A(!C.validate(m, {}).some(i => i.level === 'stop' && !i.text.startsWith('À compléter') && !/serveur/i.test(i.text)), 'dans les limites de Discord'); }
{ const go = md => C.toPayload(C.cleanMessage({ blocks: [{ type: 'text', md }] })).payload.components[0].content;
  A.equal(go('-# * = un client'), '-# \\* = un client', "l'astérisque d'une note reste un astérisque"); A.equal(go('texte\n-# - note'), 'texte\n-# \\- note');
  for (const t of ['* une puce\n- une autre', '-# **gras** puis *italique*', '-# \\* déjà protégé', '```\n-# * code\n```', '-# *italique*']) A.equal(go(t), t); A(/\*/.test(C.markdown('-# \\* = un client')) && !/\\|<li/.test(C.markdown('-# \\* = un client')), 'relu tel quel'); }
console.log('ok boutons vers un salon');
