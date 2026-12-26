// Kipróbálható minta: ugyanaz az app, kitalált csapattal, 2027. március 15-én délután. Semmit nem ment.
import * as K from '../public/core.js';
const T0 = Date.UTC(2027, 2, 15, 15, 12), r0 = performance.now(); Date.now = () => T0 + performance.now() - r0;
let R = 11, id = 0; const rnd = () => (R = R * 16807 % 2147483647) / 2147483647, E = [], at = (d, h) => K.START + d * K.DAY + h * 36e5 - 36e5;
const ev = (uid, t, ts, o = {}) => E.push({ uid, t, at: ts, ...o });
const P = [['andris', 'Andris', 0, 0, 50, 15, [7, 7, 8, 12, 13, 15, 18, 19, 20, 21]], ['dani', 'Dani', 10, 0, 50, 14, [6, 8, 9, 11, 14, 16, 17, 21, 22]], ['connie', 'Connie', 13, 1, 50, 17, [5, 6, 6, 9, 12, 13, 19, 20]]];
if (globalThis.HET) for (const [i, n] of ['Zsuzsa', 'Bence', 'Kata', 'Alexandra'].entries()) P.push([n.toLowerCase(), n, [3, 6, 16, 20][i], i, 0, 50, 13 + i, [6 + i, 9, 12, 17, 20]].filter((_, j) => j !== 4)); // hétfős csapat próbája
for (const [u, name, color, move, start, base, H] of P) {
  ev(u, 'join', at(0, 0) + 1e3, { d: { name, color, move, start } });
  for (let d = 0; d < 73; d++) { let l = start + d; const hs = []; const L = []; while (l > 0) { let n = Math.round((base + .15 * d) * (.8 + rnd() * .4)); if (l - n < 6) n = l; L.push(n); hs.push(H[Math.floor(rnd() * H.length)] + rnd() * .9); l -= n; } if (u === 'andris' && d === 70) { L.splice(0, 2, 36); const s = L.reduce((a, b) => a + b, 0); if (s < start + d) L[1] += start + d - s; } const plus = { dani: d % 9 === 4 ? 15 : 0, connie: d % 6 === 2 ? 22 : 0, andris: d === 38 ? 90 : d % 11 === 5 ? 10 : 0 }[u]; if (plus) { L.push(plus); hs.push(21); } hs.sort((a, b) => a - b); L.forEach((n, i) => ev(u, 'set', at(d, hs[i] ?? 21.5), { day: d, n })); ev(u, 'end', at(d, 22.5), { day: d, d: { body: Math.floor(rnd() * 3), mind: rnd() < .24 ? 2 : rnd() < .5 ? 1 : 0 } }); }
}
const D = 73; if (globalThis.HET) { ev('zsuzsa', 'set', at(D, 9.2), { day: D, n: 60 }); for (const [h, n] of [[8, 60], [10, 63]]) ev('kata', 'set', at(D, h), { day: D, n }); } for (const [h, n] of [[7.4, 30], [12.6, 28], [15.2, 22]]) ev('andris', 'set', at(D, h), { day: D, n }); for (const [h, n] of [[8.3, 26], [11.4, 24], [14, 25], [15.6, 23]]) ev('dani', 'set', at(D, h), { day: D, n }); for (const [h, n] of [[5.6, 36], [6.2, 32], [6.7, 30], [6.87, 42]]) ev('connie', 'set', at(D, h), { day: D, n });
for (const [u, d, h, text] of [['dani', 7, 22.6, 'Hidegben, a garázsban, de megvan.'], ['connie', 8, 6.4, 'Gyerek még alszik, én már kész.'], ['andris', 9, 23.2, 'Buliból jöttem haza, és akkor is.'], ['dani', 40, 21.7, 'Ma semmi kedvem nem volt. Ezt most leírom, hogy emlékezzek.'], ['connie', 41, 7.1, 'Benzinkúton is lehet felülést csinálni.'], ['andris', 43, 22.9, 'Akármi van.'], ['connie', 63, 6.2, 'Ti még alszotok, ugye?'], ['andris', 64, 23.4, 'Egy perccel éjfél előtt is számít.'], ['dani', 66, 12.5, 'Irodában, zárt ajtó mögött, ingben.']]) ev(u, 'chat', at(d, h), { day: d, d: { text } });
ev('connie', 'chat', at(D, 6.95), { day: D, d: { text: 'Hajnali műszak előtt letudtam.' } }); ev('dani', 'share', at(D, 8.5), { day: D, d: { title: 'egyben, új rekord', big: '34', sub: 'március 13.' } }); ev('connie', 'chat', at(D, 12.9), { day: D, d: { text: "It's raining, 5 degrees, still got it done. Who's next?" } }); ev('andris', 'chat', at(D, 12.7), { day: D, d: { text: 'Akkor nekem sincs kifogásom.' } }); ev('dani', 'duel', at(D, 14.1), { day: D, d: { to: 'andris', n: 40, until: K.sundayOf(D) } });
E.sort((a, b) => a.at - b.at); for (const e of E) e.id = ++id;
const seen = {}; for (let d = 0; d < 72; d++) seen['l' + d] = 1; delete seen.l72; delete seen.l72; try { localStorage.removeItem('ut.seen'); localStorage.setItem('ut.seen', JSON.stringify(seen)); } catch {}
globalThis.DEMO = { uid: 'andris', async api(p, b) {
  if (p === 'join') return { token: 'DEMO', uid: 'andris', invite: 'MINTA234' };
  if (p === 'tr') return { text: b.lang === 'en' ? 'Done before my early shift.' : 'Esik az eső, 5 fok, és akkor is megvan. Ki jön még?' };
  const after = +(p.split('after=')[1] || 0); if (p.startsWith('do')) {
    const c = K.clock(), push = (uid, t, o) => E.push({ id: ++id, uid, t, at: Date.now(), ...o }), { t, day, n, ...d } = b, w = K.weekOf(c.day);
    if (t === 'set') push('andris', t, { day, n, d: { m: b.m } }); else if (t === 'end') push('andris', t, { day, d }); else if (t === 'card' || t === 'cardok') push('andris', t, { day: c.day, d: { week: w, c: b.c } }); else if (t === 'duel') push('andris', t, { day: c.day, d: { to: b.to, n, until: K.sundayOf(c.day) } }); else if (t === 'plan') push('andris', t, { day: c.day, n: E.findLast((e) => e.t === 'miss').n, d }); else push('andris', t, { day: c.day, d });
  }
  return { uid: 'andris', langs: { andris: 'hu', dani: 'hu', connie: 'en' }, now: Date.now(), events: E.filter((e) => e.id > after) };
} };
if (globalThis.SZAKAD) { for (let i = E.length; i--;) if (E[i].uid === 'andris' && E[i].day === 72 && (E[i].t !== 'set' || E[i].n > 20)) E.splice(i, 1); const m = 122 - E.filter((e) => e.uid === 'andris' && e.t === 'set' && e.day === 72).reduce((a, e) => a + e.n, 0); ev('andris', 'miss', at(73, 12), { day: 72, n: m, d: { n: m } }); E.at(-1).id = ++id; }
await import('../public/app.js');
await import('./galeria.js');
