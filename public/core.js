// Közös szabályok: ezt használja a telefon és a szerver is.
export const START = Date.UTC(2027, 0, 1), DAY = 864e5, DAYS = 365, NOON = 12;
export const LEN = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
export const MONTHS = ['január', 'február', 'március', 'április', 'május', 'június', 'július', 'augusztus', 'szeptember', 'október', 'november', 'december'];
export const MOVES = [['Fekvőtámasz', 'fekvőtámasz', 3], ['Felülés', 'felülés', 2], ['Guggolás', 'guggolás', 2], ['Kitörés', 'kitörés', 2], ['Csípőemelés', 'csípőemelés', 1], ['Térdelő fekvőtámasz', 'térdelő fekvőtámasz', 2], ['Tolódzkodás', 'tolódzkodás', 3], ['Hegymászó', 'hegymászó', 1], ['Lábemelés', 'lábemelés', 2], ['Hasprés', 'hasprés', 1]]; // a szám a nehézség, ennyi pontot ér egy darab
export const FIRST = 50; // mindenki ennyiről indul január 1-jén
export const VERZIO = '2026. december 31. 14:00';
export const MAIN = MOVES.length; // ennyi közül lehet belépéskor választani
export const COLORS = [['Korall', '#ff6b57'], ['Narancs', '#ff8a3c'], ['Borostyán', '#ffb02e'], ['Nap', '#ffd84d'], ['Citrom', '#e6f04a'], ['Lime', '#b4ee3f'], ['Smaragd', '#3ddc84'], ['Menta', '#5cf0b8'], ['Türkiz', '#22d3c5'], ['Lagúna', '#2cc9f0'], ['Égbolt', '#5cb6ff'], ['Kobalt', '#5b8cff'], ['Indigó', '#8088ff'], ['Ibolya', '#a57bff'], ['Orchidea', '#cf72ff'], ['Fukszia', '#f45de0'], ['Pink', '#ff5fae'], ['Málna', '#ff5580'], ['Barack', '#ffb199'], ['Rózsa', '#ffa3c7'], ['Levendula', '#c9b6ff'], ['Jég', '#b5e3ff'], ['Pisztácia', '#c8eeb0'], ['Hó', '#f4f1ea']];

const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Budapest', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' });
/** Budapesti nap sorszáma (0 = január 1.), óra és perc. */
export function clock(ts = Date.now()) {
  const p = Object.fromEntries(fmt.formatToParts(ts).map((x) => [x.type, +x.value]));
  return { day: Math.round((Date.UTC(p.year, p.month - 1, p.day) - START) / DAY), h: p.hour, m: p.minute, t: p.hour + p.minute / 60 };
}
/** Tárgyrag számhoz: 40-et, 33-at. */
export const et = (n) => { const l = n % 10, t = Math.floor(n / 10) % 10; return n + '-' + (n % 100 === 0 ? 'at' : l === 0 ? [, 'et', 'at', 'at', 'et', 'et', 'at', 'et', 'at', 'et'][t] : [, 'et', 't', 'at', 'et', 'öt', 'ot', 'et', 'at', 'et'][l]); };
export const dateOf = (d) => new Date(START + d * DAY);
export const dname = (d) => MONTHS[dateOf(d).getUTCMonth()] + ' ' + dateOf(d).getUTCDate() + '.';
export const weekOf = (d) => Math.floor((d + 4) / 7); // hétfőtől vasárnapig; január 1. péntek
export const sundayOf = (d) => weekOf(d) * 7 + 2;
export function monthOf(d) { let m = 0, b = 0; while (m < 11 && d >= b + LEN[m]) b += LEN[m++]; return { m, first: b, dom: d - b + 1, len: LEN[m] }; }
export const target = (u, d) => (d < 0 ? u.start : u.start + Math.max(0, d - u.first));

/** A pótlás elosztása napokra. */
export const share = (m, days, i) => Math.floor(m / days) + (i < m % days ? 1 : 0);

export function blank() { return { last: 0, users: {}, order: [], msgs: [], duels: {} }; }
/** Eseménynapló -> állapot. Az események sorrendben, egyszer jönnek. */
export function reduce(S, evs) {
  for (const e of evs) {
    if (e.id <= S.last) continue; S.last = e.id;
    const d = e.d || {}; let u = S.users[e.uid];
    if (e.t === 'join') {
      if (!u) { u = S.users[e.uid] = { id: e.uid, sets: {}, ends: {}, cards: {}, pokes: [], remind: 18, max: 0, maxDay: null, breaks: 0, backs: 0, backDays: [], plans: [] }; S.order.push(e.uid); }
      Object.assign(u, { name: d.name, color: d.color, move: d.move, start: d.start, first: Math.max(0, clock(e.at).day) }); continue;
    }
    if (!u) continue;
    if (e.t === 'edit') Object.assign(u, d);
    else if (e.t === 'set') {
      const L = u.sets[e.day] || (u.sets[e.day] = []);
      if (e.n > 0) L.push({ n: e.n, at: e.at, id: e.id, m: d.m ?? u.move });
      else { let i = L.length - 1; while (i >= 0 && L[i].n !== -e.n) i--; if (i >= 0) L.splice(i, 1); }
      if (e.n > 0) { if (e.day >= 0 && (d.m ?? u.move) === u.move && e.n > u.max) { u.max = e.n; u.maxDay = e.day; } } // gyors út: év végén sok ezer sorozat lesz
      else if (e.day >= 0) { u.max = 0; for (const k in u.sets) if (+k >= 0) for (const s of u.sets[k]) if (s.n > u.max && s.m === u.move) { u.max = s.n; u.maxDay = +k; } }
    } else if (e.t === 'end') u.ends[e.day] = { body: d.body, mind: d.mind };
    else if (e.t === 'miss') { if (!u.miss || u.plan) u.breaks++; u.miss = { day: e.day, m: e.n }; u.plan = null; }
    else if (e.t === 'plan') u.plans.push(u.plan = { ...d, from: e.day, m: e.n });
    else if (e.t === 'back') { u.backs++; u.backDays.push(e.day); u.miss = null; u.plan = null; }
    else if (e.t === 'heal') { u.breaks = Math.max(0, u.breaks - 1); u.miss = null; u.plan = null; }
    else if (e.t === 'card') u.cards[d.week] = { c: d.c, redraw: (u.cards[d.week]?.redraw || 0) + (u.cards[d.week] ? 1 : 0), ok: false };
    else if (e.t === 'cardok') { if (u.cards[d.week]) u.cards[d.week].ok = true; }
    else if (e.t === 'poke') { u.pokes.push({ to: d.to, day: e.day }); S.msgs.push({ id: e.id, uid: e.uid, t: 'poke', to: d.to, at: e.at }); }
    else if (e.t === 'chat') S.msgs.push({ id: e.id, uid: e.uid, t: 'chat', text: d.text, at: e.at });
    else if (e.t === 'share') S.msgs.push({ id: e.id, uid: e.uid, t: 'share', ...d, at: e.at });
    else if (e.t === 'duel') S.duels[e.id] = { id: e.id, from: e.uid, to: d.to, n: d.n, start: e.at, until: d.until, st: 'wait' };
    else if (e.t === 'duelr' && S.duels[d.ref] && S.duels[d.ref].to === e.uid) S.duels[d.ref].st = d.ok ? 'on' : 'no';
  }
  return S;
}
export const done = (u, d) => (u.sets[d] || []).reduce((q, s) => q + s.n, 0);
export const complete = (u, d) => done(u, d) >= target(u, d);
export const active = (u) => !u.miss || !!u.plan; // elszakadt, amíg el nem indul visszafelé
export function longest(u, today) { let b = 0, s = 0; for (let d = u.first; d <= today; d++) { if (complete(u, d)) b = Math.max(b, ++s); else if (d < today) s = 0; } return b; }
/** Mai cél a pótlással együtt. */
export function goal(u, d) { const p = u.plan, x = p && d >= p.from && d < p.from + p.days ? share(p.m, p.days, d - p.from) : 0; return { base: target(u, d), extra: x, all: target(u, d) + x }; }
export function streak(u, today) { let s = 0; for (let d = today - 1; d >= u.first && complete(u, d); d--) s++; return s + (today >= 0 && complete(u, today) ? 1 : 0); }
export const hourOf = (at) => clock(at).t;
/** Mikor érte el a napi adagot (óra), vagy null. */
export function doneAt(u, d) { let q = 0; for (const s of u.sets[d] || []) { q += s.n; if (q >= target(u, d)) return clock(s.at).day === d ? hourOf(s.at) : 24; } return null; }

/** Heti lapok. A mennyiség az aktuális adaghoz és a saját szinthez igazodik, így decemberben is teljesíthető. */
export const CARDS = [
  { k: 'hajnal', t: 'Hajnali negyed', lv: 'Közepes', d: (u, x) => `Egyik nap reggel 8 előtt legyen meg az adagod negyede, most ${x.quarter} darab.` },
  { k: 'csend', t: 'Csendpróba', lv: 'Nehéz', d: () => 'Egy napi adag zene és számláló nélkül. Az app elsötétül, a végén írod be.' },
  { k: 'egyben', t: 'Egy lélegzet', lv: 'Nehéz', d: (u, x) => `Csinálj meg egyben ${x.big} darabot.` },
  { k: 'ora', t: 'Egy óra', lv: 'Nehéz', d: (u, x) => `Az adagod fele, ${x.half} darab, legyen meg hatvan percen belül.` },
  { k: 'korai', t: 'Naplemente előtt', lv: 'Közepes', d: () => 'Egyik nap végezz 16 óra előtt.' },
  { k: 'negy', t: 'Négy felvonás', lv: 'Könnyű', d: () => 'Egyik nap oszd négy külön alkalomra, legalább egy óra szünettel.' },
];
export function hand(uid, week) { // három lap, mindenkinek más, de mindig ugyanaz
  let h = week * 7919 + 17; for (const c of uid) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const L = CARDS.map((_, i) => i), o = []; while (o.length < 3) { h = (h * 1103515245 + 12345) >>> 0; o.push(L.splice((h >>> 8) % L.length, 1)[0]); } return o;
}
export function cardInfo(u, week) { const d = Math.max(0, week * 7 - 4), t = target(u, d); return { quarter: Math.ceil(t / 4), half: Math.ceil(t / 2), big: Math.max(10, Math.round((maxBefore(u, d) || 20) * .95)) }; }
export function maxBefore(u, day) { let m = 0; for (const k in u.sets) if (+k >= 0 && +k < day) for (const s of u.sets[k]) m = Math.max(m, s.n); return m; }
export function cardDone(u, week, today) {
  const c = u.cards[week]; if (!c) return false; if (c.ok) return true; const k = CARDS[c.c].k, x = cardInfo(u, week);
  for (let d = Math.max(0, week * 7 - 4); d <= Math.min(today, week * 7 + 2); d++) {
    const L = (u.sets[d] || []).filter((s) => clock(s.at).day === d);
    if (k === 'hajnal' && L.filter((s) => hourOf(s.at) < 8).reduce((q, s) => q + s.n, 0) >= x.quarter) return true;
    if (k === 'egyben' && L.some((s) => s.n >= x.big)) return true;
    if (k === 'ora') for (const a of L) if (L.filter((s) => s.at >= a.at && s.at <= a.at + 36e5).reduce((q, s) => q + s.n, 0) >= x.half) return true;
    if (k === 'korai') { const h = doneAt(u, d); if (h !== null && h < 16) return true; }
    if (k === 'negy' && complete(u, d)) { let q = 0, last = 0; for (const s of L) if (s.at - last >= 36e5) { q++; last = s.at; } if (q >= 4) return true; }
  }
  return false;
}
/** Havi bingó: kilenc mező, mind magától pipálódik. */
export function bingo(u, m, today) {
  const a = LEN.slice(0, m).reduce((x, y) => x + y, 0), b = Math.min(today, a + LEN[m] - 1), big = Math.max(15, Math.round((maxBefore(u, a) || 25) * .9)), rec = maxBefore(u, a);
  const any = (f) => { for (let d = a; d <= b; d++) if (f(d, (u.sets[d] || []).filter((s) => clock(s.at).day === d))) return true; return false; };
  return [
    ['Sorozat reggel 7 előtt', any((d, L) => L.some((s) => hourOf(s.at) < 7))],
    [`${big} egyben`, any((d, L) => L.some((s) => s.n >= big))],
    ['Kész délig', any((d) => { const h = doneAt(u, d); return h !== null && h < 12; })],
    ['Kész 22 óra után', any((d) => { const h = doneAt(u, d); return h !== null && h >= 22 && h < 24; })],
    ['Kedv nélkül is megvolt', any((d) => u.ends[d]?.mind === 2 && complete(u, d))],
    ['Megböktél valakit', u.pokes.some((p) => p.day >= a && p.day <= b)],
    ['Három sorozatból kész', any((d, L) => L.length > 0 && L.length <= 3 && complete(u, d))],
    ['Hét nap egyben', any((d) => d - a >= 6 && [0, 1, 2, 3, 4, 5, 6].every((i) => complete(u, d - i)))],
    ['Új egyéni rekord', any((d, L) => rec > 0 && L.some((s) => s.n > rec))],
  ];
}
export function duelScore(S, D) { const f = (u) => { let m = 0; if (u) for (const k in u.sets) for (const s of u.sets[k]) if (s.at >= D.start && +k <= D.until && s.m === u.move) m = Math.max(m, s.n); return m; }; return [f(S.users[D.from]), f(S.users[D.to])]; }

/** Állomások: 7., 14., 21., 28. nap és a hónap vége. Havonta egy levél személyes, a többi és a kapu közös. */
export const camps = (m) => [7, 14, 21, 28].filter((k) => k < LEN[m]).concat(LEN[m]);
const OWN = [2, 1, 3, 0, 2, 3, 1, 0, 2, 1, 3, 0], TEAM = ['poszter', 'dijak', 'pillanatok', 'racs', 'ora', 'elso', 'idezet', 'raadas'], SELF = ['level', 'tukor', 'bizonyitek', 'meredek'];
/** Hetes blokkokban kevert sorrend: minden stílus sorra kerül, de nem kiszámítható, és egymás után nem ismétlődik. */
const KEVERT = (() => { const o = []; let h = 414; for (let b = 0; b < 6; b++) { const L = [...TEAM]; while (L.length) { h = (h * 1103515245 + 12345) >>> 0; let i = (h >>> 8) % L.length; if (L.length > 1 && L[i] === o.at(-1)) i = (i + 1) % L.length; o.push(L.splice(i, 1)[0]); } } return o; })();
export function camp(d) {
  const k = monthOf(d), i = camps(k.m).indexOf(k.dom); if (d < 0 || d >= DAYS || i < 0) return null; const gate = k.dom === k.len, own = !gate && OWN[k.m] === i; let t = 0;
  for (let m = 0; m <= k.m; m++) for (let j = 0; j < camps(m).length - 1; j++) if (j !== OWN[m] && (m < k.m || j < i)) t++;
  return { ...k, d, i, gate, own, style: gate ? 'kapu' : own ? SELF[k.m % 4] : KEVERT[t], from: gate ? k.first : d - 6 };
}
/** Megvan-e neki az a nap, vagy azóta visszakapaszkodott? */
export const arrived = (u, d) => u.first > d || complete(u, d) || u.backDays.some((b) => b >= d);
/** Vár-e még a közös levél erre az emberre? Legfeljebb egy hétig, és csak arra, aki az azelőtti héten még csinálta. Így nem akad el az év, ha valaki abbahagyja. */
export const waits = (u, d, today) => !arrived(u, d) && today - d < 7 && (u.first > d - 7 || [1, 2, 3, 4, 5, 6, 7].some((i) => d - i >= 0 && complete(u, d - i)));
/** Kinyílt-e a levél? A személyeshez a saját napod kell, a közöshöz mindenkié. */
export function unlocked(S, uid, d, today) { const c = camp(d); return !!c && d <= today && S.users[uid]?.first <= d && arrived(S.users[uid], d) && (c.own || S.order.every((i) => !waits(S.users[i], d, today))); }
export const points = (u, a = 0, b = 999) => { let p = 0; for (const k in u.sets) if (+k >= a && +k <= b) for (const s of u.sets[k]) p += s.n * MOVES[s.m][2]; return p; };

/** Ráadás: ami a napi adagon (és a pótláson) felül van. Az úton nem visz előrébb, de a statisztikában és a pontokban számít. */
export function bonus(u, a = 0, b = 999) {
  let n = 0, p = 0, best = 0, day = null, days = 0, dupla = 0;
  for (const k in u.sets) { const d = +k; if (d < Math.max(0, a, u.first) || d > b) continue; const pl = u.plans.find((x) => d >= x.from && d < x.from + x.days), kell = target(u, d) + (pl ? share(pl.m, pl.days, d - pl.from) : 0); let q = 0, x = 0;
    for (const s of u.sets[k]) { const plus = Math.max(0, q + s.n - Math.max(kell, q)); q += s.n; x += plus; p += plus * MOVES[s.m][2]; } n += x; if (x) days++; if (x > best) { best = x; day = d; } if (q >= 2 * target(u, d)) dupla++; }
  return { n, p, best, day, days, dupla };
}
