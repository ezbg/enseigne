// node tests/detect.test.js
const A = require('assert'), C = require('../core.js'), D = require('../detect.js'), id = '123456789012345678';
const k = s => D.detect(s).kind;
A.equal(k(`https://discord.com/api/webhooks/${id}/${'a'.repeat(68)}`), 'webhook'); A.equal(k(`https://discord.com/channels/${id}/${id}/${id}`), 'message'); A.equal(k(`https://discord.com/channels/${id}/${id}`), 'channel');
for (const s of ['https://discord.gg/abcDEF', 'discord.gg/abc-def', 'https://discord.com/invite/xyz?event=1']) A.equal(k(s), 'invite'); A.equal(k(`<:ok:${id}>`), 'emoji'); A.equal(k('{"content":"yo"}'), 'json'); A.equal(k('{pas du json'), 'text');
A.equal(k('#ff0000 #00FF00'), 'colors'); A.equal(k('#7c5cff'), 'colors'); A.equal(k('123456'), 'text'); A.equal(k('https://a.fr/i.png?x=1'), 'image'); A.equal(k('https://a.fr/page'), 'link'); A.equal(D.detect('  '), null);
let d = D.detect('Zara 50%\nNike 40 %\napple - 20%\nMa boutique 10%'); A.equal(d.kind, 'shops'); A.equal(d.known, 3); A.deepEqual(C.parseList('Ikea en pause\nZara (bientôt)').map(r => [r.st, r.name]), [['pause', 'Ikea'], ['pause', 'Zara']]); A.equal(D.toMessage('📜 RÈGLEMENT DU SERVEUR 📜\n\nsalut').message.name, 'Règlement du serveur'); A.deepEqual(d.rows.map(r => r.icon), ['👕', '👟', '💻', '']); A.equal(k('amazon\nzara\nuber eats'), 'shops');
A.equal(D.shop('Nike Air Max').cat, 'Baskets'); A.equal(D.shop('H&M').cat, 'Mode'); A.equal(D.shop('truc'), null); A.equal(D.shop('Uber Eats').cat, 'Repas'); A.equal(D.shop('Uber').cat, 'Voyage');
const cat = D.byCategory(d.rows); A.equal(cat.filter(r => r.st !== 'head').length, 4); A.deepEqual(cat.filter(r => r.st === 'head').map(r => r.name), ['👕 Mode', '👟 Baskets', '💻 Tech', '🛍️ Autres']);
// texte en vrac : bien rangé, et aucun mot perdu
const words = s => (s.toLowerCase().match(/[\p{L}]{3,}/gu) || []), all = m => { const o = []; for (const { b } of C.walk(m)) { if (b.md) o.push(b.md); if (b.type === 'list') o.push(C.listText(b)); if (b.type === 'buttons') b.items.forEach(x => o.push(x.label, x.url)); if (b.type === 'gallery') b.items.forEach(x => o.push(x.title)); } return words(o.join(' ')); };
const T = {
  regles: `📜 RÈGLEMENT DU SERVEUR 📜\n\nMerci de lire avant de parler.\n\n1. Respect : pas d'insultes ni de moqueries\n2) Pas de pub - même en privé\n3 - Pas de spam\n━━━━━━━━━━\nSANCTIONS :\n• avertissement\n• exclusion\n• bannissement\n\nNotre site : https://exemple.fr/regles\nBonne journée à tous`,
  parrainage: `Parrainage\nInvite tes amis et gagne\n\n**Récompenses**\n3 filleuls : 5 €\n10 filleuls : 20 €\n\nhttps://discord.gg/abc`,
  boutiques: `Nos boutiques du moment\n\nZara 50 %\nNike 40 %\nIkea en pause\nApple 20%\n\nDemande en ticket si tu cherches autre chose`,
  fonctionnement: `Comment ça marche ?\n\nÉtape 1 : ouvre un ticket\nÉtape 2 : envoie ton panier\nÉtape 3 : paie et reçois ta commande\n\nDélai : 3 jours\nPaiement : PayPal`,
};
for (const [key, raw] of Object.entries(T)) {
  const { message: m, found } = D.toMessage(raw), got = new Set(all(m)), miss = words(raw).filter(w => !got.has(w) && !/^(étape|https?)$/.test(w)); A.deepEqual(miss, [], key + ' perd ' + miss); A.deepEqual(C.validate(m).filter(i => i.level === 'stop'), [], key); A(m.channel.length > 3, key); A(found.length, key);
}
let r = D.toMessage(T.regles).message.blocks[0]; A.match(JSON.stringify(r), /### 1\. Respect\\nPas d'insultes/); A.match(JSON.stringify(r), /### 2\. Pas de pub\\nMême en privé/); A.match(JSON.stringify(r), /## Sanctions/); A.equal(r.items.filter(b => b.type === 'buttons')[0].items[0].label, 'Notre site'); A(!/━/.test(JSON.stringify(r)));
A.equal(D.toMessage(T.boutiques).message.blocks[0].items.find(b => b.type === 'list').rows.length, 4);
for (const s of ['a', '\n\n---\n', '1.', '::::', '🎉', 'x'.repeat(9000), Array(300).fill('TITRE\ntexte').join('\n'), '- '.repeat(500)]) { const q = D.detect(s); if (q.message) { C.toPayload(q.message); C.count(q.message); C.cleanMessage(q.message); } }
{ const t = Date.now(); D.detect('a '.repeat(8000) + '\n' + '**b** : c '.repeat(1500)); D.detect(('mot '.repeat(40) + '\n').repeat(400)); A(Date.now() - t < 1500, 'lent ' + (Date.now() - t)); }
// mur de boutiques envoyé en image, avec une description lisible
{ const l = C.make.list(d.rows); l.view = 'image'; const p = C.toPayload(C.make.message('m', [C.make.card('#ff0000', [l, { ...l, id: 'x' }])])); A.deepEqual(p.files.map(f => f.name), ['boutiques.png', 'boutiques-2.png']); A.match(p.payload.components[0].components[0].items[0].description, /Zara : 50/); A.equal(C.count(C.make.message('m', [l])).text, 0); }
console.log('ok détection');
// identifiant de salon seul, ou posé à côté d'un texte à compléter
A.equal(k('1582099512317706432'), 'channel'); A.equal(k('<#1582099512317706432>'), 'channel');
{ const r = D.detect('## Ouvre un ticket\nVa dans [[salon tickets]] et envoie la boutique, le montant et le pays de livraison.\n\n1582099512317706432'); A.equal(r.kind, 'text'); A.equal(r.link.hole, 'salon tickets'); const j = JSON.stringify(r.message); A(j.includes('<#1582099512317706432>')); A(!j.includes('[[')); A.equal(r.message.name, 'Ouvre un ticket'); }
console.log('ok salon par identifiant');
