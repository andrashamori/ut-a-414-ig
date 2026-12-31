import { dijak } from '../public/dijak.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import crypto from 'node:crypto';
import * as ece from 'http_ece';
import { DatabaseSync } from 'node:sqlite';
import worker, { tick } from '../src/worker.js';
import { stilus } from '../public/levelek.js';
import { ERT, PUSH } from '../public/uzenetek.js';
import { en } from '../public/en.js';
import { rejt, NAPOK, LELET, PROBAK, leletek } from '../public/rejtett.js';
import { nyelve } from '../public/nyelv.js';
import * as K from '../public/core.js';

// A Cloudflare D1 helyett ugyanaz az SQLite, helyben
const sq = new DatabaseSync(':memory:'), st = (q, a = []) => ({ bind: (...x) => st(q, x), first: async () => sq.prepare(q).get(...a) ?? null, all: async () => ({ results: sq.prepare(q).all(...a) }), run: async () => ({ meta: { changes: Number(sq.prepare(q).run(...a).changes) } }) });
const DB = { prepare: (q) => st(q), batch: async (L) => { const o = []; for (const x of L) o.push(await x.run()); return o; } }, waits = [], ctx = { waitUntil: (p) => waits.push(p) }, env = { DB, DEV: 1, ASSETS: { fetch: () => new Response('{"name":"x"}') } };
const real = Date.now; let T = Date.UTC(2026, 11, 28, 12); Date.now = () => T;
// budapesti idő (télen UTC+1, nyáron UTC+2)
const at = (d, h, m = 0) => { let t = K.START + d * K.DAY + h * 36e5 + m * 6e4 - 36e5; if (K.clock(t).h !== h) t -= 36e5; T = t; return t; };
const got = [], box = http.createServer((q, r) => { const b = []; q.on('data', (x) => b.push(x)).on('end', () => { got.push({ who: q.url.slice(1), h: q.headers, b: Buffer.concat(b) }); r.statusCode = q.url === '/dead' ? 410 : 201; r.end(); }); });
await new Promise((r) => box.listen(0, r)); const base = `http://127.0.0.1:${box.address().port}/`, keys = {};
const call = async (path, tok, body) => { const r = await worker.fetch(new Request('https://x.dev/api/' + path, { method: body ? 'POST' : 'GET', headers: tok ? { authorization: 'Bearer ' + tok } : {}, body: body && JSON.stringify(body) }), env, ctx); await Promise.all(waits.splice(0)); return { s: r.status, ...(await r.json()) }; };
const sub = (who) => { const e = crypto.createECDH('prime256v1'); e.generateKeys(); const a = crypto.randomBytes(16); keys[who] = [e, a]; return { endpoint: base + who, keys: { p256dh: e.getPublicKey('base64url'), auth: a.toString('base64url') } }; };
const inbox = () => got.splice(0).map((g) => ({ who: g.who, ...JSON.parse(ece.decrypt(g.b, { version: 'aes128gcm', privateKey: keys[g.who][0], authSecret: keys[g.who][1].toString('base64url') })), h: g.h }));
const state = async (t) => K.reduce(K.blank(), (await call('events', t)).events);
let A, D, C;

test('belépés, meghívó, foglalt szín', async () => {
  assert.equal((await call('info')).open, true);
  A = await call('join', null, { name: 'Andris', color: 0, move: 0, start: 50 }); assert.equal(A.s, 200);
  assert.equal((await call('join', null, { name: 'Dani', color: 3, move: 0, start: 50 })).s, 403);
  assert.equal((await call('join', null, { name: 'Dani', color: 0, move: 0, start: 50, code: A.invite })).s, 409);
  D = await call('join', null, { name: 'Dani', color: 3, move: 0, start: 50, code: A.invite }); C = await call('join', null, { name: 'Koni', color: 4, move: 1, start: 70, code: A.invite.toLowerCase() });
  assert.equal(C.s, 200); assert.equal((await state(A.token)).users[C.uid].start, 50); // a többi próbához más számról indul
  sq.prepare('UPDATE users SET start=70 WHERE id=?').run(C.uid); sq.prepare("INSERT INTO events (uid,t,d,at) VALUES (?,'edit','{\"start\":70}',1)").run(C.uid); assert.equal((await call('events', 'ROSSZTOKEN')).s, 401);
});
test('titkosított értesítés, aláírással', async () => {
  assert.equal((await call('sub', A.token, sub('A'))).ok, true); await call('sub', D.token, sub('D')); await call('sub', C.token, sub('C'));
  const m = inbox(); assert.equal(m.length, 3); assert.equal(m[0].title, 'Működik az értesítés');
  const [, t, k] = m[0].h.authorization.match(/^vapid t=(.+), k=(.+)$/), [h, p, sg] = t.split('.'), raw = Buffer.from(k, 'base64url');
  const pub = crypto.createPublicKey({ key: { kty: 'EC', crv: 'P-256', x: raw.subarray(1, 33).toString('base64url'), y: raw.subarray(33).toString('base64url') }, format: 'jwk' });
  assert.ok(crypto.verify('sha256', Buffer.from(h + '.' + p), { key: pub, dsaEncoding: 'ieee-p1363' }, Buffer.from(sg, 'base64url')));
});
test('sorozat, javítás, a többiek értesítése', async () => {
  at(0, 7, 30); await call('do', A.token, { t: 'set', day: 0, n: 30 }); await call('do', A.token, { t: 'set', day: 0, n: -30 }); assert.equal(inbox().length, 0);
  assert.equal((await call('do', A.token, { t: 'set', day: 0, n: -5 })).s, 400); assert.equal((await call('do', A.token, { t: 'set', day: 3, n: 5 })).s, 400);
  await call('do', A.token, { t: 'set', day: 0, n: 50 }); const m = inbox(); assert.deepEqual(m.map((x) => x.who).sort(), ['C', 'D']); assert.match(m.find((x) => x.who === 'C').body, /70/);
  const S = await state(A.token); assert.equal(K.done(S.users[A.uid], 0), 50); assert.equal(S.users[A.uid].max, 50);
});
test('esti emlékeztető csak annak megy, aki nem végzett, és csak egyszer', async () => {
  at(0, 18, 0); await tick(env, T); await tick(env, T); let m = inbox(); assert.deepEqual(m.map((x) => x.who).sort(), ['C', 'D']); at(0, 21, 15); await tick(env, T); assert.equal(inbox().length, 2);
});
test('elszakadás, visszaút, visszatérés', async () => {
  at(0, 22); await call('do', D.token, { t: 'set', day: 0, n: 50 }); await call('do', C.token, { t: 'set', day: 0, n: 40 }); inbox();
  at(1, 9); await call('do', C.token, { t: 'set', day: 0, n: 10 }); at(1, 12); await tick(env, T); let S = await state(A.token);
  assert.deepEqual(S.users[C.uid].miss, { day: 0, m: 20 }); assert.equal((await call('do', C.token, { t: 'set', day: 0, n: 20 })).s, 400);
  assert.equal((await call('do', C.token, { t: 'plan', days: 3, slot: 6, place: 'konyha' })).s, 200);
  for (let d = 1; d <= 3; d++) { at(d, 20); await call('do', A.token, { t: 'set', day: d, n: 50 + d }); await call('do', D.token, { t: 'set', day: d, n: 50 + d }); await call('do', C.token, { t: 'set', day: d, n: 70 + d + K.share(20, 3, d - 1) }); at(d + 1, 12); await tick(env, T); }
  S = await state(A.token); assert.equal(S.users[C.uid].backs, 1); assert.equal(S.users[C.uid].miss, null); inbox();
});
test('nincs kiesés: többször is elszakadhat, és mindig van visszaút', async () => {
  for (const x of [A, D]) await call('do', x.token, { t: 'set', day: 4, n: 60 }); at(5, 12); await tick(env, T); let u = (await state(A.token)).users[C.uid];
  assert.equal(K.active(u), false); assert.equal(u.breaks, 2); assert.ok(inbox().some((x) => /elszakadt/.test(x.title)));
  await call('do', A.token, { t: 'set', day: 5, n: 60 }); at(6, 12); await tick(env, T); u = (await state(A.token)).users[C.uid]; assert.equal(u.breaks, 2); assert.equal(u.miss.day, 5); inbox();
  assert.equal((await call('do', C.token, { t: 'plan', days: 3, slot: 6, place: 'konyha' })).s, 200); assert.equal(K.active((await state(A.token)).users[C.uid]), true); assert.equal((await call('do', C.token, { t: 'plan', days: 3, slot: 6, place: 'konyha' })).s, 400);
  for (const d of [6, 7, 8]) { at(d, 20); await call('do', C.token, { t: 'set', day: d, n: 70 + d }); at(d + 1, 12); await tick(env, T); } u = (await state(A.token)).users[C.uid]; assert.equal(u.miss.m, 75); assert.equal(u.plan, null); inbox();
});
test('cseregyakorlat beleszámít, de a rekordba nem', async () => {
  at(8, 12, 5); const b = (await state(A.token)).users[A.uid]; await call('do', A.token, { t: 'set', day: 8, n: 200, m: 2 }); const u = (await state(A.token)).users[A.uid]; assert.equal(K.done(u, 8), K.done(b, 8) + 200); assert.equal(u.max, b.max); assert.equal(u.sets[8].at(-1).m, 2); assert.equal((await call('do', A.token, { t: 'set', day: 8, n: 5, m: 99 })).s, 400); inbox();
});
test('net nélkül írt nap utólag megérkezik, és a kötél mégsem szakadt el', async () => {
  const F = await (async () => { at(20, 9); return call('join', null, { name: 'Feri', color: 9, move: 0, code: A.invite }); })(); const T20 = at(20, 19); at(21, 12); await tick(env, T); assert.equal((await state(A.token)).users[F.uid].breaks, 1);
  at(21, 13); assert.equal((await call('do', F.token, { t: 'set', day: 20, n: 50 })).s, 400); assert.equal((await call('do', F.token, { t: 'set', day: 20, n: 50, at: T20 })).s, 200); await call('do', F.token, { t: 'set', day: 20, n: 50, at: T20 }); const u = (await state(A.token)).users[F.uid]; assert.equal(u.miss, null); assert.equal(u.breaks, 0); assert.equal(K.clock(u.sets[20][0].at).day, 20); assert.equal(K.done(u, 20), 50);
  sq.prepare('DELETE FROM users WHERE id=?').run(F.uid); sq.prepare('DELETE FROM events WHERE uid=?').run(F.uid); inbox();
});
test('levelek: havonta egy személyes, a közös csak akkor nyílik, ha mindenki megérkezett', () => {
  const L = Array.from({ length: 365 }, (_, d) => K.camp(d)).filter(Boolean); assert.deepEqual([L.length, L.filter((x) => x.own).length, L.filter((x) => x.gate).length], [59, 12, 12]);
  const ev = (id, uid, t, o) => ({ id, uid, t, at: K.START + 36e5 * 10, ...o }), S = K.reduce(K.blank(), [ev(1, 'a', 'join', { d: { name: 'A', color: 0, move: 0, start: 50 } }), ev(2, 'b', 'join', { d: { name: 'B', color: 1, move: 1, start: 50 } }), ev(3, 'a', 'set', { day: 6, n: 56 })]);
  assert.equal(K.camp(6).own, false); assert.equal(K.unlocked(S, 'a', 6, 6), false); K.reduce(S, [ev(4, 'b', 'set', { day: 6, n: 56 })]); assert.equal(K.unlocked(S, 'a', 6, 6), true);
  assert.equal(K.camp(20).own, true); K.reduce(S, [ev(5, 'a', 'set', { day: 20, n: 70 })]); assert.equal(K.unlocked(S, 'a', 20, 20), true); assert.equal(K.unlocked(S, 'b', 20, 20), false);
});
test('ha valaki abbahagyja, a közös levelek akkor is kinyílnak a többieknek', () => {
  const ev = (id, uid, t, o) => ({ id, uid, t, at: K.START + 36e5 * 10, ...o }), S = K.reduce(K.blank(), [ev(1, 'a', 'join', { d: { name: 'A', color: 0, move: 0, start: 50 } }), ev(2, 'b', 'join', { d: { name: 'B', color: 1, move: 1, start: 50 } })]); let id = 2;
  for (let d = 0; d < 40; d++) K.reduce(S, [ev(++id, 'a', 'set', { day: d, n: 50 + d })]); for (let d = 0; d < 12; d++) K.reduce(S, [ev(++id, 'b', 'set', { day: d, n: 50 + d })]);
  const k = [13, 27, 30].filter((d) => K.camp(d) && !K.camp(d).own); assert.ok(k.length === 3);
  assert.equal(K.unlocked(S, 'a', 13, 14), false); assert.equal(K.unlocked(S, 'a', 13, 20), true); // egy hétig vár rá
  assert.equal(K.unlocked(S, 'a', 27, 27), true); assert.equal(K.unlocked(S, 'b', 27, 40), false); // aztán már nem, de neki zárva marad
});
test('chat fordítása: egyszer fordít, aztán a mentettet adja', async () => {
  let hivas = 0; env.AI = { run: async (m, o) => { hivas++; if (m.includes('gemma')) throw new Error('elfogyott'); assert.match(o.messages[0].content, /English/); return { response: ' No matter what. ' }; } };
  await call('do', A.token, { t: 'chat', text: 'Akármi van.' }); const id = sq.prepare("SELECT max(id) i FROM events WHERE t='chat'").get().i;
  assert.equal((await call('tr', A.token, { id, lang: 'en' })).text, 'No matter what.'); assert.equal(hivas, 2); assert.equal((await call('tr', A.token, { id, lang: 'en' })).text, 'No matter what.'); assert.equal(hivas, 2); inbox();
});
test('fordítás gomb: csak az idegen nyelvű üzenetnél', () => {
  for (const x of ['Akármi van.', 'Megvan a mai', 'na megyek edzeni', 'meg 20 van hatra', 'hol vagytok']) assert.equal(nyelve(x), 'hu', x);
  for (const x of ['No matter what.', "Let's go!", 'your turn', "I'm done for today"]) assert.equal(nyelve(x), 'en', x);
  for (const x of ['ok', '100', '💪', 'Dani']) assert.equal(nyelve(x), null, x);
});
test('díjak: a Regényíró csak tényleg hosszú üzenetért jár, és mindenki kap valamit', () => {
  const A = Array.from({ length: 365 }, (_, d) => d).filter((d) => K.camp(d)?.style === 'dijak'), num = String, hm = String, kap = (hossz) => A.filter((d) => {
    let id = 0; const a = d - 6, E = ['a', 'b'].map((u) => ({ id: ++id, uid: u, t: 'join', at: K.START, d: { name: u, color: 0, move: 0, start: 50 } }));
    for (let q = a; q <= d; q++) for (const u of ['a', 'b']) E.push({ id: ++id, uid: u, t: 'set', day: q, n: 50 + q, at: K.START + q * K.DAY + 36e5 * 14 });
    E.push({ id: ++id, uid: 'a', t: 'chat', day: d, at: K.START + d * K.DAY + 36e5 * 15, d: { text: 'x'.repeat(hossz) } });
    const S = K.reduce(K.blank(), E), P = ['a', 'b'].map((u) => ({ v: S.users[u], was: 0, o: { sum: 7 * (50 + d), sets: 7, max: 50 + d, first: 15, early: 15, earlyDay: a, hard: [] } })), W = dijak({ S, a, z: d, d, P, num, hm });
    assert.equal(W.length, 2); return W.some(([p, w]) => w[0] === 'Regényíró' && p.v.id === 'a');
  }).length;
  assert.equal(kap(60), 0); assert.equal(kap(199), 0); assert.ok(kap(250) > 0);
});
test('díjak: a Kerek perec ritka, és egy díjat egyszerre csak egy ember kap', () => {
  const A = Array.from({ length: 365 }, (_, d) => d).filter((d) => K.camp(d)?.style === 'dijak'), U = ['a', 'b', 'c', 'e'], kap = (sorozatok) => A.map((d) => {
    let id = 0; const a = d - 6, E = U.map((u) => ({ id: ++id, uid: u, t: 'join', at: K.START, d: { name: u, color: 0, move: 0, start: 50 } }));
    for (let q = a; q <= d; q++) for (const u of U) sorozatok(50 + q).forEach((n, i) => E.push({ id: ++id, uid: u, t: 'set', day: q, n, at: K.START + q * K.DAY + 36e5 * 14 + i * 6e5 }));
    const S = K.reduce(K.blank(), E), W = dijak({ S, a, z: d, d, num: String, hm: String, P: U.map((u) => ({ v: S.users[u], was: 0, o: { sum: 700, sets: 7, max: 20, first: 15, early: 15, earlyDay: a, hard: [] } })) }).map((x) => x[1][0]);
    return W.filter((x) => x === 'Kerek perec').length;
  });
  const tizes = (n) => { const o = []; for (; n >= 10; n -= 10) o.push(10); if (n) o.push(n); return o; }, fel = (n) => Array(Math.ceil(n / 10)).fill(10);
  assert.equal(Math.max(...kap(tizes)), 0); assert.equal(Math.max(...kap(fel)), 1);
});
test('elveszett kulcs: a csapattárs egyszer használható kódot kér, és ő újra bejut', async () => {
  const q = await call('do', A.token, { t: 'kod', to: C.uid }); assert.match(q.kod, /^[A-Z2-9]{8}$/); assert.ok(inbox().some((x) => x.who === 'C' && /belépőkód/.test(x.title)));
  const n = await call('relog', null, { code: q.kod.toLowerCase() }); assert.equal(n.uid, C.uid); assert.equal((await call('events', C.token)).s, 401); assert.equal((await call('events', n.token)).s, 200); assert.equal((await call('relog', null, { code: q.kod })).s, 401); C.token = n.token; await call('sub', C.token, sub('C')); inbox();
});
test('angol nyelv: az értesítés is angolul megy, a chat szövege marad', async () => {
  await call('do', C.token, { t: 'edit', lang: 'en' }); assert.equal((await call('events?after=0', C.token)).lang, 'en'); await call('do', A.token, { t: 'chat', text: 'Akármi van' }); await call('do', A.token, { t: 'share', title: 'egyben, új rekord', big: '40' }); const m = inbox(), c = m.filter((x) => x.who === 'C').map((x) => x.body), d = m.filter((x) => x.who === 'D').map((x) => x.body);
  assert.deepEqual(c, ['Akármi van', 'in one go, new record']); assert.deepEqual(d, ['Akármi van', 'egyben, új rekord']);
});
test('kihívás, bökés, chat, lap', async () => {
  at(8, 13); const E = await call('join', null, { name: 'Edit', color: 6, move: 2, code: A.invite });
  const q = await call('do', A.token, { t: 'duel', to: E.uid, n: 40 }), ref = q.events.at(-1).id; assert.equal((await call('do', A.token, { t: 'duelr', ref, ok: true })).s, 400); await call('do', E.token, { t: 'duelr', ref, ok: true });
  await call('do', E.token, { t: 'set', day: 8, n: 31 }); const S = await state(A.token); assert.equal(S.duels[ref].st, 'on'); assert.deepEqual(K.duelScore(S, S.duels[ref]), [0, 31]); assert.equal(K.target(S.users[E.uid], 9), 51);
  assert.equal((await call('do', A.token, { t: 'poke', to: E.uid })).s, 200); assert.equal((await call('do', A.token, { t: 'poke', to: E.uid })).s, 400);
  const w = K.weekOf(8), h = K.hand(A.uid, w); assert.equal(new Set(h).size, 3); assert.equal((await call('do', A.token, { t: 'card', c: h[0] })).s, 200); assert.equal((await call('do', A.token, { t: 'card', c: h[1] })).s, 200); assert.equal((await call('do', A.token, { t: 'card', c: h[2] })).s, 400);
  assert.equal(K.bingo(S.users[A.uid], 0, 8).length, 9);
});
test('ráadás: nem visz előrébb, de számít az ismétlésbe és a pontba', () => {
  const ev = (id, uid, t, o) => ({ id, uid, t, at: K.START + 36e5 * 10, ...o }), S = K.reduce(K.blank(), [ev(1, 'a', 'join', { d: { name: 'A', color: 0, move: 0, start: 50 } }), ev(2, 'a', 'set', { day: 0, n: 40 }), ev(3, 'a', 'set', { day: 0, n: 30 }), ev(4, 'a', 'set', { day: 0, n: 5, d: { m: 1 } }), ev(5, 'a', 'set', { day: 1, n: 51 }), ev(6, 'a', 'miss', { day: 2, n: 52 }), ev(7, 'a', 'plan', { day: 3, n: 52, d: { days: 3 } }), ev(8, 'a', 'set', { day: 3, n: 53 + 18 + 4 })]), b = K.bonus(S.users.a);
  assert.deepEqual([b.n, b.p, b.best, b.day], [20 + 5 + 4, 20 * 3 + 5 * 2 + 4 * 3, 25, 0]); assert.equal(K.target(S.users.a, 1), 51); assert.equal(K.points(S.users.a, 0, 0), 70 * 3 + 5 * 2);
});
test('naptár: hónapok, hetek, óraátállítás', () => {
  assert.deepEqual([K.monthOf(73).m, K.monthOf(73).dom, K.dname(364)], [2, 15, 'december 31.']); assert.equal(K.dateOf(K.sundayOf(0)).getUTCDay(), 0); assert.equal(K.dateOf(K.weekOf(80) * 7 - 4).getUTCDay(), 1);
  assert.deepEqual([K.clock(Date.UTC(2027, 6, 1, 21, 59)).day, K.clock(Date.UTC(2027, 6, 1, 22, 1)).day], [181, 182]);
});
test.after(async () => { Date.now = real; box.close(); });

test('indulás: december 31-én 16 órakor üzenet, az első nap végén közös üzenet, a fő fiók választ változatot', async () => {
  const sq2 = new DatabaseSync(':memory:'), st2 = (q, a = []) => ({ bind: (...x) => st2(q, x), first: async () => sq2.prepare(q).get(...a) ?? null, all: async () => ({ results: sq2.prepare(q).all(...a) }), run: async () => ({ meta: { changes: Number(sq2.prepare(q).run(...a).changes) } }) });
  const mod = await import('../src/worker.js?uj'), e2 = { ...env, DB: { prepare: (q) => st2(q), batch: async (L) => { const o = []; for (const x of L) o.push(await x.run()); return o; } } };
  const hiv = async (path, tok, body) => { const r = await mod.default.fetch(new Request('https://x.dev/api/' + path, { method: body ? 'POST' : 'GET', headers: tok ? { authorization: 'Bearer ' + tok } : {}, body: body && JSON.stringify(body) }), e2, ctx); await Promise.all(waits.splice(0)); return { s: r.status, ...(await r.json()) }; };
  at(-4, 12); inbox(); const U = []; for (const [i, n] of ['Andris', 'Dani', 'Koni', 'Zsuzsa', 'Bence'].entries()) { const q = await hiv('join', null, { name: n, color: i, move: 0, code: U[0]?.invite }); U.push(q); await hiv('sub', q.token, sub('E' + i)); } inbox();
  const [a, b, c, d, e] = U; assert.equal((await hiv('events', a.token)).adm, true); assert.equal((await hiv('events', b.token)).adm, false);
  assert.equal((await hiv('flag', b.token, { k: 'v:holnap', v: 'D' })).s, 403); assert.equal((await hiv('flag', a.token, { k: 'v:holnap', v: 'Z' })).s, 400); assert.deepEqual((await hiv('flag', a.token, { k: 'v:holnap', v: 'D' })).fl, { 'v:holnap': 'D' }); assert.equal((await hiv('events', b.token)).fl['v:holnap'], 'D');
  assert.equal((await hiv('ertproba', a.token, { k: 'r2' })).ok, true); assert.deepEqual(inbox().map((x) => x.who), ['E0']);
  at(-1, 15, 45); await mod.tick(e2, T); assert.equal(inbox().length, 0); at(-1, 16, 0); await mod.tick(e2, T); await mod.tick(e2, T); let m = inbox(); assert.equal(m.length, 5); assert.equal(m[0].title, 'Holnap kezdünk'); assert.match(m[0].body, /tűzhöz/);
  assert.equal((await hiv('events', a.token)).fl['v:indul'], 'A'); await hiv('flag', a.token, { k: 'v:indul', v: 'C' }); await mod.tick(e2, T); assert.equal((await hiv('events', a.token)).fl['v:indul'], 'C'); // a későbbi választást nem írja felül
  assert.equal((await hiv('latta', b.token, { k: ['holnap', 'hamis'] })).ok, true); await hiv('latta', b.token, { k: ['ora'] }); assert.equal((await hiv('kik', b.token)).s, 403); const kik = (await hiv('kik', a.token)).L; assert.deepEqual(kik[b.uid], ['holnap', 'ora', 'ert']); assert.deepEqual(kik[c.uid], ['ert']);
  assert.equal((await hiv('sub', c.token, { ...sub('E2'), quiet: true, regi: true })).ok, true); assert.equal((await hiv('sub', c.token, { ...sub('E9'), quiet: true, regi: true })).ismeretlen, true); assert.equal((await e2.DB.prepare('SELECT COUNT(*) c FROM subs WHERE uid=?').bind(c.uid).first()).c, 1); await e2.DB.prepare('DELETE FROM subs WHERE uid=?').bind(c.uid).run(); await hiv('latta', c.token, { k: [], h: 'telefon: AbortError' }); assert.equal((await hiv('kik', a.token)).H[c.uid], 'telefon: AbortError'); await hiv('latta', c.token, { k: [], h: '' }); assert.deepEqual((await hiv('kik', a.token)).H, {}); await hiv('sub', c.token, sub('E2'));
  inbox(); assert.equal((await hiv('szolj', b.token, {})).s, 403); const sz = await hiv('szolj', a.token, {}); assert.deepEqual([sz.n, sz.fl['uj:szilveszter']], [5, 'be']); assert.deepEqual(inbox().map((x) => x.title), Array(5).fill('Megy a visszaszámlálás')); assert.equal((await hiv('szolj', a.token, {})).s, 400); assert.equal(inbox().length, 0); assert.equal((await hiv('kik', a.token)).szolt, true);
  at(0, 9); await mod.tick(e2, T); assert.equal(inbox().length, 5); const kesz = async (u) => { await hiv('do', u.token, { t: 'set', day: 0, n: 50 }); return inbox(); };
  m = await kesz(b); assert.equal(m.length, 4); assert.match(m[0].body, /első ma/); assert.equal((await kesz(c)).length, 0); assert.equal((await kesz(d)).length, 0); // öt embernél sem jön öt üzenet
  m = await kesz(e); assert.deepEqual(m.map((x) => [x.who, x.title]), [['E0', 'Már csak te hiányzol']]); m = await kesz(a); assert.equal(m.length, 4); assert.equal(m[0].title, 'Szép volt, csapat');
});
test('ráadás: ha valaki egy teljes napi adaggal többet csinál a héten, a közös levél erről szól', () => {
  const E = [], ev = (u, t, d, o = {}) => E.push({ id: E.length + 1, uid: u, t, day: d, at: K.START + Math.max(0, d) * K.DAY + 36e5 * 12, ...o }); for (const u of ['a', 'b']) ev(u, 'join', 0, { d: { name: u, color: 0, move: 0, start: 50 } });
  const q = Array.from({ length: 60 }, (_, d) => d).filter((d) => K.camp(d) && !K.camp(d).own && !K.camp(d).gate && K.camp(d).style !== 'raadas'); for (let d = 0; d < 60; d++) for (const u of ['a', 'b']) ev(u, 'set', d, { n: 50 + d + (u === 'a' && q.slice(1, 3).some((x) => d <= x && d > x - 3) ? 60 : 0) });
  const S = K.reduce(K.blank(), E); assert.equal(stilus(S, q[0]), K.camp(q[0]).style); assert.equal(stilus(S, q[1]), 'raadas'); assert.equal(stilus(S, q[2]), K.camp(q[2]).style); // kétszer egymás után nem
});
test('a szerver saját értesítésszövegei is angolul mennek', () => {
  const L = ['Zsuzsi kötélre lépett', 'Zsuzsi megcsinálta a mait', 'Zsuzsi visszakapaszkodik', 'Zsuzsi új belépőkódot kért neked', 'Zsuzsi állja', 'Zsuzsi most kihagyja', 'Zsuzsi kötele elszakadt', '4 nap alatt utolér titeket. Bökd meg, ha elakad.', 'Ha nem te kérted tőle, szólj neki.', 'Szép volt ma.', 'Indul a párbaj, vasárnap estig tart.', 'Hívd ki máskor.', 'Még visszahúzhatjátok. Bökd meg.', 'Még 12 hiányzik', 'Nem értél vissza a kötélhez. Tervezd meg újra.', 'Működik az értesítés', 'Innentől szólunk, ha kell. Akármi van.', 'Megy a visszaszámlálás', 'Nézd meg, mennyi van még éjfélig. A bevezetőt is újra megnézheted.'];
  for (const x of L) { const y = en(x); assert.notEqual(y, x); assert.ok(!/[áéíóöőúüű]/i.test(y), x + ' -> ' + y); }
});
test('minden értesítésminta szövege ismerős az angol változatnak is', () => { for (const [, , , , c, s] of ERT) for (const x of [c, s]) if (/[áéíóöőúüű]/i.test(x) && !/garázsban/.test(x)) assert.ok(!/[íóöőúüű]/i.test(en(x)), x + ' -> ' + en(x)); for (const e of Object.values(PUSH)) for (const v of Object.values(e)) for (const x of v) assert.notEqual(en(x), x); });

test('rejtett próbák: 24 nap, 24 lelet, mindegyik teljesíthető, és csak aznap', () => {
  assert.equal(NAPOK.length, 24); assert.equal(LELET.length, 24); assert.equal(new Set(NAPOK.map((d) => rejt(d).i)).size, 24); assert.equal(PROBAK.length, 12);
  const jatek = (kesobb) => { let id = 0; const E = [], ev = (t, d, h, o = {}) => E.push({ id: ++id, uid: 'a', t, day: d, at: K.START + (d + kesobb) * K.DAY + (h - 1) * 36e5, ...o }); E.push({ id: ++id, uid: 'a', t: 'join', at: K.START, d: { name: 'a', color: 0, move: 0, start: 50 } });
    for (const d of NAPOK) { const g = 50 + d, i = rejt(d).i % 12, q = Math.floor(g / 3); ev('chat', d, 9, { d: { text: 'Megvan a mai nap is.' } }); ev('poke', d + kesobb, 9 - 24 * kesobb, { d: { to: 'b' } }); const S = i === 9 ? [q, q, g - 2 * q] : i === 0 ? Array(6).fill(Math.ceil(g / 6)) : i === 7 ? Array(4).fill(Math.ceil(g / 4)) : [q, q, g - 2 * q + 12]; S.forEach((n, j) => ev('set', d, 5 + j * .3, { n, d: j === 1 ? { m: 2 } : undefined })); } return leletek(K.reduce(K.blank(), E), K.reduce(K.blank(), E).users.a, 364).length; };
  T = K.START + 400 * K.DAY; assert.equal(jatek(0), 24); assert.equal(jatek(1), 0); // másnap beírva már nem jár
});
