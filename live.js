/* Travail à plusieurs. Yjs fusionne, deux relais MQTT publics transportent, tout est chiffré avec la clé du lien. */
(function (root, f) { const L = f(root.Y || (typeof require === 'function' ? (0, eval)(require('fs').readFileSync(__dirname + '/vendor/yjs.js', 'utf8') + ';Y') : null)); if (typeof module === 'object' && module.exports) module.exports = L; else root.Live = L; })(typeof self !== 'undefined' ? self : this, function (Y) {
  'use strict';
  const RELAYS = ['wss://broker.hivemq.com:8884/mqtt', 'wss://broker.emqx.io:8084/mqtt'], FRAME = 48000, BLOB = 4e6;
  const COLORS = ['#ff7ab6', '#5ad1ff', '#ffd166', '#7ee787', '#c4a1ff', '#ff9f6b'];
  const enc = new TextEncoder(), dec = new TextDecoder(), cat = (...a) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { o.set(x, i); i += x.length; } return o; };
  const b64 = u => btoa(String.fromCharCode(...u)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), unb64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  const rnd = n => crypto.getRandomValues(new Uint8Array(n));

  /* ---------- message <-> document partagé ---------- */
  const stable = v => Array.isArray(v) ? '[' + v.map(stable) + ']' : v && typeof v === 'object' ? '{' + Object.keys(v).sort().map(k => k + ':' + stable(v[k])) + '}' : JSON.stringify(v);
  const plain = v => v && typeof v === 'object' && !Array.isArray(v);
  const make = (v, k) => { if (k === 'md') return new Y.Text(v); if (Array.isArray(v)) { const a = new Y.Array(); a.push(v.map(x => make(x))); return a; } if (plain(v)) { const m = new Y.Map(); for (const i in v) if (v[i] !== undefined) m.set(i, make(v[i], i)); return m; } return v; };
  function putText(t, s) {
    const o = t.toString(); if (o === s) return; let a = 0, b = 0; const n = Math.min(o.length, s.length);
    while (a < n && o[a] === s[a]) a++; while (b < n - a && o[o.length - 1 - b] === s[s.length - 1 - b]) b++;
    // Ne jamais couper un emoji en deux.
    const lo = c => c >= '\udc00' && c <= '\udfff'; if (a && (lo(o[a] || '') || lo(s[a] || ''))) a--; if (b && (lo(o[o.length - b] || '') || lo(s[s.length - b] || ''))) b--;
    if (o.length - a - b > 0) t.delete(a, o.length - a - b); if (s.length - a - b > 0) t.insert(a, s.slice(a, s.length - b));
  }
  function putMap(m, v, skip = []) {
    for (const k in v) { if (skip.includes(k) || v[k] === undefined) continue; const c = m.get(k), x = v[k]; if (c instanceof Y.Text && typeof x === 'string') putText(c, x); else if (c instanceof Y.Array && Array.isArray(x)) putArr(c, x); else if (c instanceof Y.Map && plain(x)) putMap(c, x); else if (c !== x) m.set(k, make(x, k)); }
    for (const k of [...m.keys()]) if (!(k in v) && !skip.includes(k)) m.delete(k);
  }
  function putArr(a, v) {
    const o = a.toJSON().map(stable), n = v.map(stable); let i = 0, j = 0; while (i < o.length && i < n.length && o[i] === n[i]) i++; while (j < o.length - i && j < n.length - i && o[o.length - 1 - j] === n[n.length - 1 - j]) j++;
    const mo = o.length - i - j, mn = n.length - i - j;
    if (mo === mn) for (let k = i; k < i + mo; k++) { const c = a.get(k); if (c instanceof Y.Map && plain(v[k])) putMap(c, v[k]); else { a.delete(k); a.insert(k, [make(v[k])]); } }
    else { if (mo) a.delete(i, mo); if (mn) a.insert(i, v.slice(i, i + mn).map(x => make(x))); }
  }
  // Position de chaque bloc : un nombre. Déplacer un bloc ne touche pas à son contenu, donc rien ne se perd si l'autre écrit dedans.
  function orders(olds) {
    const n = olds.length, best = Array(n).fill(0), prev = Array(n).fill(-1); let end = -1;
    for (let i = 0; i < n; i++) { if (olds[i] == null) continue; best[i] = 1; for (let j = 0; j < i; j++) if (olds[j] != null && olds[j] < olds[i] && best[j] + 1 > best[i]) { best[i] = best[j] + 1; prev[i] = j; } if (end < 0 || best[i] > best[end]) end = i; }
    const out = Array(n).fill(null); for (let i = end; i >= 0; i = prev[i]) out[i] = olds[i];
    for (let i = 0; i < n; i++) if (out[i] == null) { let j = i; while (j < n && out[j] == null) j++; const lo = i ? out[i - 1] : j < n ? out[j] - (j - i + 1) : 0, hi = j < n ? out[j] : lo + (j - i + 1), st = (hi - lo) / (j - i + 1); if (st < 1e-9) return olds.map((_, k) => k + 1); for (let k = i; k < j; k++) out[k] = lo + st * (k - i + 1); }
    return out;
  }
  const META = ['name', 'channel', 'silent', 'ping'];
  function write(doc, m, origin = 'moi') {
    doc.transact(() => {
      const M = doc.getMap('meta'), B = doc.getMap('b'), seen = new Set(); putMap(M, { ...Object.fromEntries(META.map(k => [k, m[k]])), whoName: m.who.name, whoAvatar: m.who.avatar });
      const level = (list, p) => {
        const ord = orders(list.map(b => { const y = B.get(b.id); return y && y.get('p') === p ? y.get('o') : null; }));
        list.forEach((b, i) => { seen.add(b.id); const { id, items, ...rest } = b, v = { ...rest, ...(b.type === 'card' ? {} : items ? { items } : {}), p, o: ord[i] }; const y = B.get(id); if (y instanceof Y.Map) putMap(y, v); else B.set(id, make(v)); if (b.type === 'card') level(items, id); });
      };
      level(m.blocks, ''); for (const id of [...B.keys()]) if (!seen.has(id)) B.delete(id);
    }, origin);
  }
  function read(doc) {
    const M = doc.getMap('meta').toJSON(), all = Object.entries(doc.getMap('b').toJSON()).map(([id, b]) => ({ ...b, id })), at = p => all.filter(b => b.p === p).sort((a, b) => a.o - b.o || (a.id < b.id ? -1 : 1)).map(({ p: _, o, ...b }) => b.type === 'card' ? { ...b, items: at(b.id) } : b);
    return { name: M.name, channel: M.channel, silent: M.silent, ping: M.ping, who: { name: M.whoName, avatar: M.whoAvatar }, blocks: at('') };
  }

  /* ---------- transport chiffré ---------- */
  function Net(room, secret, onMsg, onState) {
    const topic = 'enseigne/1/' + room, up = new Set(), mine = new Set(), done = new Set(), parts = new Map(); let key, last, stop = false, socks = [];
    const S = s => { const b = enc.encode(s); return cat(new Uint8Array([b.length >> 8, b.length & 255]), b); }, pack = (t, b) => { const l = []; let n = b.length; do { let q = n % 128; n = Math.floor(n / 128); l.push(n ? q | 128 : q); } while (n); return cat(new Uint8Array([t, ...l]), b); };
    const state = () => onState(up.size);
    async function got(b) {
      if (b.length < 40) return; const id = b64(b.subarray(0, 8)), i = b[8] << 8 | b[9], n = b[10] << 8 | b[11]; if (mine.has(id) || done.has(id) || !n || n > 200 || i >= n) return;
      let p = parts.get(id); if (!p) { if (parts.size > 40) parts.delete(parts.keys().next().value); parts.set(id, p = { n, a: new Map() }); } p.a.set(i, b.slice(12)); if (p.a.size < p.n) return; parts.delete(id); done.add(id); if (done.size > 800) done.delete(done.values().next().value);
      const w = cat(...Array.from({ length: p.n }, (_, k) => p.a.get(k)));
      try { const u = new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: w.subarray(0, 12) }, key, w.subarray(12))), h = u[0] << 8 | u[1]; onMsg(JSON.parse(dec.decode(u.subarray(2, 2 + h))), u.slice(2 + h)); } catch { /* pas pour nous, ou abîmé : ignoré */ }
    }
    function link(url, wait = 1000) {
      if (stop) return; let ws, ping, seen = Date.now(); try { ws = new WebSocket(url, 'mqtt'); } catch { return; } ws.binaryType = 'arraybuffer'; socks = socks.filter(s => s.url !== url).concat({ url, ws }); let buf = new Uint8Array(0);
      ws.onopen = () => ws.send(pack(0x10, cat(S('MQTT'), new Uint8Array([4, 2, 0, 40]), S('ens' + b64(rnd(9)).replace(/[-_]/g, 'x')))));
      ws.onmessage = e => {
        seen = Date.now(); buf = cat(buf, new Uint8Array(e.data));
        while (buf.length > 1) {
          let n = 0, s = 0, i = 1, q; do { if (i >= buf.length) return; q = buf[i++]; n += (q & 127) << s; s += 7; } while (q & 128); if (buf.length < i + n) return;
          const t = buf[0] >> 4, b = buf.slice(i, i + n); buf = buf.slice(i + n);
          if (t === 2) { if (b[1]) return ws.close(); ws.send(pack(0x82, cat(new Uint8Array([0, 1]), S(topic), new Uint8Array([0])))); }
          if (t === 9) { up.add(ws); wait = 1000; ping = setInterval(() => { if (Date.now() - seen > 45000) return ws.close(); ws.send(new Uint8Array([0xc0, 0])); }, 15000); state(); }
          if (t === 3) got(b.subarray(2 + (b[0] << 8 | b[1])));
        }
      };
      ws.onclose = () => { clearInterval(ping); if (up.delete(ws)) state(); if (!stop) setTimeout(() => link(url, Math.min(30000, wait * 2)), wait); };
    }
    return {
      async start() { key = await crypto.subtle.importKey('raw', secret, 'AES-GCM', false, ['encrypt', 'decrypt']); RELAYS.forEach(u => link(u)); },
      async send(head, body = new Uint8Array(0)) {
        if (!up.size) return false; const h = enc.encode(JSON.stringify(head)), iv = rnd(12), w = cat(iv, new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, cat(new Uint8Array([h.length >> 8, h.length & 255]), h, body)))), id = rnd(8), n = Math.ceil(w.length / FRAME); mine.add(b64(id)); if (mine.size > 800) mine.delete(mine.values().next().value);
        for (let i = 0; i < n; i++) { const f = pack(0x30, cat(S(topic), id, new Uint8Array([i >> 8, i & 255, n >> 8, n & 255]), w.subarray(i * FRAME, (i + 1) * FRAME))); for (const ws of up) if (ws.readyState === 1) ws.send(f); if (n > 2) await new Promise(r => setTimeout(r, 60)); }
        return true;
      },
      async bye(head) { const h = enc.encode(JSON.stringify(head)), iv = rnd(12), w = cat(iv, new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, cat(new Uint8Array([h.length >> 8, h.length & 255]), h)))); last = pack(0x30, cat(S(topic), rnd(8), new Uint8Array([0, 0, 0, 1]), w)); },
      drop() { for (const ws of up) if (last && ws.readyState === 1) ws.send(last); },
      close() { stop = true; for (const s of socks) s.ws.close(); up.clear(); },
      get on() { return up.size; },
    };
  }

  /* ---------- séance ----------
     A : message() le message local, applied(m) reçoit la version fusionnée, who() mon nom et mon bloc, change() redessine, image(ref) et gotImage(ref, blob), persist(octets). */
  function Session(room, keyText, A, saved) {
    const doc = new Y.Doc(), me = b64(rnd(6)), peers = new Map(), asked = new Map(); let ready = false, timer, dirty = false, queue = [], beat, last = '', closed = false;
    if (saved) { Y.applyUpdate(doc, saved, 'disque'); ready = doc.getMap('meta').size > 0; }
    const um = new Y.UndoManager([doc.getMap('meta'), doc.getMap('b')], { trackedOrigins: new Set(['moi']), captureTimeout: 900 });
    const sv = () => Y.encodeStateVector(doc), sum = () => { let a = 7; for (const c of stable(read(doc))) a = (a * 31 + c.charCodeAt(0)) >>> 0; return a; };
    const p = () => { const w = A.who(); return { n: String(w.name || 'Invité').slice(0, 24), b: w.sel || '', t: !!w.typing }; };
    // Négatif : il me manque quelque chose. Positif : il lui manque quelque chose.
    const cmp = v => { const a = Y.decodeStateVector(sv()), b = Y.decodeStateVector(v); let up = false, down = false; for (const [k, n] of a) if (n > (b.get(k) || 0)) up = true; for (const [k, n] of b) if (n > (a.get(k) || 0)) down = true; return { up, down }; };
    const net = Net(room, unb64(keyText), onMsg, n => { if (n) net.send({ k: 'hi', s: me, p: p() }, sv()); A.change(); });
    const see = (s, q) => { if (!q) return; const o = peers.get(s), fresh = !o; peers.set(s, { name: String(q.n || 'Invité').slice(0, 24), sel: String(q.b || '').slice(0, 40), typing: !!q.t, at: Date.now(), color: o ? o.color : COLORS.find(c => ![...peers.values()].some(x => x.color === c)) || COLORS[peers.size % COLORS.length] }); if (fresh && ready) A.hello(peers.get(s).name); if (fresh || o.sel !== q.b || o.name !== q.n || o.typing !== !!q.t) A.change(); };
    function onMsg(h, body) {
      if (closed || !h || h.s === me) return; see(h.s, h.p);
      try {
        if (h.k === 'hi') { if (ready) net.send({ k: 'up', s: me, p: p() }, Y.encodeStateAsUpdate(doc, body)); if (cmp(body).down || !ready) net.send({ k: 'sv', s: me, p: p() }, sv()); }
        else if (h.k === 'sv') { if (ready && cmp(body).up) net.send({ k: 'up', s: me }, Y.encodeStateAsUpdate(doc, body)); }
        else if (h.k === 'beat') { const c = cmp(body); if (c.up && ready) net.send({ k: 'up', s: me }, Y.encodeStateAsUpdate(doc, body)); else if (!c.up && !c.down && ready && h.h !== sum()) net.send({ k: 'up', s: me }, Y.encodeStateAsUpdate(doc)); if (c.down) net.send({ k: 'sv', s: me }, sv()); }
        else if (h.k === 'up') { Y.applyUpdate(doc, body, 'net'); show(); }
        else if (h.k === 'bye') { peers.delete(h.s); A.change(); }
        else if (h.k === 'want') setTimeout(async () => { if ((asked.get('fait' + h.r) || 0) > Date.now() - 4000) return; const b = await A.image(h.r); if (b && b.size < BLOB) { asked.set('fait' + h.r, Date.now()); net.send({ k: 'img', s: me, r: h.r, t: b.type }, new Uint8Array(await b.arrayBuffer())); } }, Math.random() * 300);
        else if (h.k === 'img') { asked.set('fait' + h.r, Date.now()); if (asked.has(h.r) && body.length < BLOB && /^image\/(png|jpeg|gif|webp)$/.test(h.t)) { asked.delete(h.r); A.gotImage(h.r, new Blob([body], { type: h.t })); } }
      } catch { /* un paquet abîmé ne doit rien casser : le prochain battement resynchronise */ }
    }
    doc.on('update', (u, origin) => {
      if (origin !== 'net' && origin !== 'disque') { queue.push(u); clearTimeout(timer); timer = setTimeout(flush, 45); }
      if (origin === 'net' && !ready && doc.getMap('meta').size) ready = true;
      if (origin !== 'moi' && origin !== 'debut') dirty = true; A.persist(() => Y.encodeStateAsUpdate(doc));
    });
    // Jamais d'affichage à l'intérieur d'un évènement Yjs : une erreur là-bas bloquerait la synchro pour de bon.
    const show = () => { if (!dirty || !ready) return; dirty = false; try { A.applied(read(doc)); } catch (e) { console.error(e); } };
    const flush = () => { if (!queue.length) return; const u = queue.length > 1 ? Y.mergeUpdates(queue) : queue[0]; queue = []; net.send({ k: 'up', s: me, p: p() }, u); };
    const api = {
      peers, room, key: keyText, get ready() { return ready; }, get on() { return net.on; }, get undos() { return um.undoStack.length; }, get redos() { return um.redoStack.length; },
      async start(first) { if (first) { write(doc, first, 'debut'); ready = true; } else if (ready) A.applied(read(doc)); await net.start(); net.bye({ k: 'bye', s: me }); beat = setInterval(() => { for (const [k, v] of peers) if (Date.now() - v.at > 17000) { peers.delete(k); A.change(); } net.send({ k: 'beat', s: me, p: p(), h: ready ? sum() : 0 }, sv()); }, 6000); },
      push() { if (ready && !closed) write(doc, A.message()); },
      here() { const q = p(), j = JSON.stringify(q); if (j !== last) { last = j; net.send({ k: 'here', s: me, p: q }); } },
      undo() { um.undo(); show(); }, redo() { um.redo(); show(); },
      gone() { net.drop(); },
      want(ref) { if ((asked.get(ref) || 0) < Date.now() - 9000) { asked.set(ref, Date.now()); net.send({ k: 'want', s: me, r: ref }); } },
      stop() { closed = true; clearInterval(beat); flush(); net.send({ k: 'bye', s: me }); setTimeout(() => net.close(), 400); },
    };
    return api;
  }
  const fresh = () => ({ room: b64(rnd(12)).replace(/[-_]/g, 'x'), key: b64(rnd(16)) });
  const parse = h => { const m = /^#direct=([\w]{10,24})\.([\w-]{22})$/.exec(h); return m ? { room: m[1], key: m[2] } : null; };
  return { Session, fresh, parse, write, read, orders, RELAYS, Y };
});
