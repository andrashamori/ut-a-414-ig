// A heti díjkiosztó díjai. Mind valós adatból jön: [név, mennyire illik rá (0 = nem kaphatja), indoklás, rajz].
// Szabály: a díj csak akkor járhat, ha tényleg kiérdemelte, ezért mindegyiknek van küszöbe.
// Új díj: egy új sor ide, és a fordítása az en.js-be.
import * as K from './core.js';
const HET = ['vasárnap', 'hétfő', 'kedd', 'szerda', 'csütörtök', 'péntek', 'szombat'], f1 = (n) => (Math.round(n * 10) / 10).toString().replace('.', ',');
const R = { plusz: 'M20 8v24M8 20h24', nap: 'M6 26h28M10 26a10 10 0 0 1 20 0M20 8v5M7 13l4 4M33 13l-4 4', villam: 'M22 5L9 22h9l-2 13 14-18h-9z', ora: 'M20 6a14 14 0 1 0 .01 0M20 12v9l6 4', oszlop: 'M8 30h6v-8H8zM17 30h6V16h-6zM26 30h6V10h-6z', egyen: 'M8 20h24M14 12v16M26 12v16', nyil: 'M6 20h22M20 10l10 10-10 10', hegy: 'M8 32L20 8l12 24z', buborek: 'M8 12h24v14H18l-8 7v-7H8z', fel: 'M10 30L30 10M18 10h12v12', pipa: 'M8 20l8 9 16-18', hold: 'M27 7a14 14 0 1 0 7 19 12 12 0 0 1-7-19', csesze: 'M8 14h19v10a7 7 0 0 1-7 7h-5a7 7 0 0 1-7-7zM27 17h3a4 4 0 0 1 0 8h-3M14 5v4M21 5v4', villa: 'M12 6v28M7 6v8a5 5 0 0 0 10 0V6M28 34V6c-5 3-6 9-6 15h6', csillag: 'M20 6l4 10 11 1-8 7 2 11-9-6-9 6 2-11-8-7 11-1z', kor: 'M20 7a13 13 0 1 0 .01 0', cel: 'M20 7a13 13 0 1 0 .01 0M20 15a5 5 0 1 0 .01 0', lepcso: 'M6 32h8v-8h8v-8h8V8h5', szet: 'M4 20h32M10 13l-6 7 6 7M30 13l6 7-6 7', ujj: 'M8 20h18M20 12l8 8-8 8M33 10v20', ketto: 'M9 9h14v14H9zM17 17h14v14H17z', szorzo: 'M10 10l20 20M30 10L10 30', szunet: 'M14 9v22M26 9v22', mosoly: 'M20 6a14 14 0 1 0 .01 0M14 16v1M26 16v1M13 23c4 6 10 6 14 0' };
export function dijak({ S, a, z, d, P, num, hm, lista }) {
  const N = Array.from({ length: z - a + 1 }, (_, i) => a + i), wd = (q) => HET[K.dateOf(q).getUTCDay()];
  // egy ember hete: minden sorozat a maga napján, órával
  const sor = new Map(P.map((p) => [p, N.flatMap((q) => (p.v.sets[q] || []).filter((s) => K.clock(s.at).day === q).map((s) => ({ n: s.n, m: s.m, d: q, h: K.hourOf(s.at), at: s.at })))])), L = (p) => sor.get(p), db = (p, f) => L(p).filter(f).length;
  const kesz = (p) => N.map((q) => [q, K.doneAt(p.v, q)]).filter((x) => x[1] !== null && x[1] < 24), teljes = (p) => N.filter((q) => K.complete(p.v, q)), legj = (X, f) => X.reduce((b, x) => (b === null || f(x) > f(b) ? x : b), null);
  const uz = (p, t) => S.msgs.filter((q) => q.uid === p.v.id && (!t || q.t === t) && K.clock(q.at).day >= a && K.clock(q.at).day <= z), szoras = (X) => { const m = X.reduce((x, y) => x + y, 0) / X.length; return Math.sqrt(X.reduce((x, y) => x + (y - m) ** 2, 0) / X.length); };
  const kozok = (p) => N.flatMap((q) => { const s = L(p).filter((x) => x.d === q).sort((x, y) => x.at - y.at); return s.slice(1).map((x, i) => ({ d: q, p: (x.at - s[i].at) / 6e4 })); }), iv = (p) => legj(N.map((q) => { const s = L(p).filter((x) => x.d === q); return { d: q, h: s.length > 1 ? Math.max(...s.map((x) => x.h)) - Math.min(...s.map((x) => x.h)) : 0 }; }), (x) => x.h);
  const roham = (p) => { const t = teljes(p).map((q) => p.v.sets[q].length); return t.length ? Math.min(...t) : 0; }, klon = (p) => { const c = {}; for (const s of L(p)) c[s.n] = (c[s.n] || 0) + 1; return Object.entries(c).sort((x, y) => y[1] - x[1])[0] || [0, 0]; }, regeny = (p) => Math.max(0, ...uz(p, 'chat').map((q) => q.text.length)), min = (n, k) => (n >= k ? n : 0), napon = (p, w) => kesz(p).find((x) => K.dateOf(x[0]).getUTCDay() === w), late = (p) => Math.max(0, ...kesz(p).map((x) => x[1])), hv = (p) => N.filter((q) => [0, 6].includes(K.dateOf(q).getUTCDay())).reduce((s, q) => s + K.done(p.v, q), 0), pont = (p) => teljes(p).filter((q) => K.done(p.v, q) === K.target(p.v, q)).length;
  // ki végzett elsőként, és ki tette teljessé a napot (csak ha mindenkinek megvolt)
  const rend = N.map((q) => { const k = P.map((p) => [p, K.doneAt(p.v, q)]).filter((x) => x[1] !== null && x[1] < 24).sort((x, y) => x[1] - y[1]); return { e: P.length > 1 && k[0]?.[0], u: P.length > 1 && k.length === P.length && k.at(-1)[0] }; }), elso = (p) => rend.filter((x) => x.e === p).length, zaro = (p) => rend.filter((x) => x.u === p).length;
  const A = [
    ['Ráadás', (p) => K.bonus(p.v, a, z).n, (p) => `+${K.bonus(p.v, a, z).n} a napi adagokon felül`, R.plusz],
    ['Hajnali madár', (p) => (p.o.first < 9 ? 24 - p.o.first : 0), (p) => `${hm(p.o.first)}-kor már nyomta`, R.nap],
    ['Egy lélegzet', (p) => p.o.max, (p) => `${p.o.max} ismétlés szünet nélkül`, R.villam],
    ['Utolsó percek embere', (p) => (late(p) >= 20 ? late(p) : 0), (p) => `${hm(late(p))}-kor lett kész, de kész lett`, R.ora],
    ['Sok kicsi', (p) => min(p.o.sets, 35), (p) => `${p.o.sets} sorozat hét nap alatt`, R.oszlop],
    ['Óramű', (p) => { const h = kesz(p).map((x) => x[1]); return h.length < 4 || szoras(h) > 2.5 ? 0 : 12 - szoras(h); }, () => 'mindig nagyjából ugyanakkor végzett', R.egyen],
    ['Gyorsvonat', (p) => (p.o.early < 15 ? 24 - p.o.early : 0), (p) => `${wd(p.o.earlyDay)} ${hm(p.o.early)}-kor már kész volt`, R.nyil],
    ['Nagy falat', (p) => (p.o.sets ? min(p.o.sum / p.o.sets, 25) : 0), (p) => `${f1(p.o.sum / p.o.sets)} egy sorozatban, átlagosan`, R.hegy],
    ['Szurkoló', (p) => min(uz(p).length, 5), (p) => `${uz(p).length} üzenettel hajtotta a többieket`, R.buborek],
    ['Egy roham', (p) => (roham(p) && roham(p) < 5 ? 40 - roham(p) : 0), (p) => `egy egész nap ${roham(p)} sorozatból`, R.fel],
    ['Akkor is', (p) => min(p.o.hard.length, 2), (p) => `${p.o.hard.length} nap kedv nélkül, mégis megvolt`, R.pipa],
    ['Éjszakai műszak', (p) => min(db(p, (s) => s.h >= 22 || s.h < 4), 3), (p) => `${db(p, (s) => s.h >= 22 || s.h < 4)} sorozat este tíz után`, R.hold],
    ['Kávé helyett', (p) => min(db(p, (s) => s.h >= 5 && s.h < 9), 4), (p) => `${db(p, (s) => s.h >= 5 && s.h < 9)} sorozat reggel kilenc előtt`, R.csesze],
    ['Ebédszünet', (p) => min(db(p, (s) => s.h >= 11.5 && s.h < 14), 5), (p) => `${db(p, (s) => s.h >= 11.5 && s.h < 14)} sorozat ebédidőben`, R.villa],
    ['Hétvégén sincs szünet', hv, (p) => `${num(hv(p))} ismétlés szombaton és vasárnap`, R.csillag],
    ['Hétfőgyilkos', (p) => (napon(p, 1)?.[1] < 12 ? 25 - napon(p, 1)[1] : 0), (p) => `hétfőn ${hm(napon(p, 1)[1])}-kor már kész volt`, R.szorzo],
    ['Péntek esti hős', (p) => min(db(p, (s) => K.dateOf(s.d).getUTCDay() === 5 && s.h >= 18), 3), (p) => `${db(p, (s) => K.dateOf(s.d).getUTCDay() === 5 && s.h >= 18)} sorozat péntek este`, R.csillag],
    ['Svájci bicska', (p) => { const n = new Set(L(p).map((s) => s.m)).size; return n > 1 ? n : 0; }, (p) => `${new Set(L(p).map((s) => s.m)).size} féle gyakorlat egy hét alatt`, R.szet],
    ['Kerek perec', (p) => (teljes(p).length === N.length && L(p).length >= 7 && L(p).every((s) => s.n % 10 === 0) ? L(p).length : 0), () => 'egész héten csak kerek számok, mindig felfelé kerekítve', R.kor], // ritka: a napi adag vége szinte sosem kerek
    ['Másolópapír', (p) => { const k = klon(p); return k[1] >= 6 && k[1] >= L(p).length * .5 ? k[1] : 0; }, (p) => `${klon(p)[1]} sorozat, mind ${klon(p)[0]} ismétlés`, R.ketto],
    ['Regényíró', (p) => min(regeny(p), 200), (p) => `${regeny(p)} karakter egyetlen üzenetben`, R.buborek],
    ['Patikamérleg', (p) => min(pont(p), 6), (p) => `${pont(p)} napon pontosan annyi, amennyi kellett`, R.cel],
    ['Nincs pihenő', (p) => { const k = kozok(p).filter((x) => x.p >= .5); const m = Math.min(99, ...k.map((x) => x.p)); return m <= 2 ? 60 - m : 0; }, (p) => `két sorozat között ${Math.max(1, Math.round(Math.min(...kozok(p).filter((x) => x.p >= .5).map((x) => x.p))))} perc`, R.ujj],
    ['Visszajött érte', (p) => { const k = legj(kozok(p), (x) => x.p); return k && k.p >= 480 ? k.p : 0; }, (p) => `${Math.floor(legj(kozok(p), (x) => x.p).p / 60)} óra szünet után is folytatta`, R.szunet],
    ['Egész napos műszak', (p) => (iv(p)?.h >= 13 ? iv(p).h : 0), (p) => `${Math.floor(iv(p).h)} óra telt el az első és az utolsó között`, R.szet],
    ['Előfutár', (p) => min(elso(p), 2), (p) => `${elso(p)} napon ő végzett először a csapatból`, R.nyil],
    ['Rekorder', (p) => (p.was && p.o.max >= p.was + 2 ? p.o.max - p.was : 0), (p) => `a régi rekordja ${p.was} volt, most ${p.o.max}`, R.lepcso],
    ['Könnyű kézzel', (p) => N.filter((q) => K.complete(p.v, q) && p.v.ends[q]?.mind === 0).length >= 4 ? N.filter((q) => K.complete(p.v, q) && p.v.ends[q]?.mind === 0).length : 0, (p) => `${N.filter((q) => K.complete(p.v, q) && p.v.ends[q]?.mind === 0).length} napon simán ment fejben`, R.mosoly],
    ['Bökdöső', (p) => min(uz(p, 'poke').length, 3), (p) => `${uz(p, 'poke').length} bökés a többieknek`, R.ujj],
    ['Ő tette teljessé', (p) => min(zaro(p), 2), (p) => `${zaro(p)} napon ő volt az utolsó láncszem, és nem engedte el`, R.pipa],
  ], POT = [['Kitartás', 0, (p) => `${teljes(p).length} nap megvolt a hétből`, R.pipa], ['Munkabírás', 0, (p) => `${num(p.o.sum)} ismétlés egy hét alatt`, R.lepcso], ['Csendes erő', 0, (p) => `${p.o.sets} sorozat, szó nélkül`, R.fel]];
  if (lista) return { A, POT }; // az áttekintőnek
  let n = 0; for (let q = 0; q < d; q++) if (K.camp(q)?.style === 'dijak') n++; // hányadik kiosztó az évben
  let r = n * 7919 + 13; const rnd = () => (r = r * 16807 % 2147483647) / 2147483647, kev = A.map((x) => [rnd(), x]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
  const jo = kev.filter((x) => A.indexOf(x) % 5 !== (n + 4) % 5), used = new Set(), W = new Map(), sorrend = P.map((_, i) => P[(i + n) % P.length]); // minden kiosztón a díjak ötöde pihen, és más választ először
  const extra = A[0], legtobb = legj(P, (p) => extra[1](p)); if (legtobb && extra[1](legtobb) >= K.target(legtobb.v, z)) { used.add(extra[0]); W.set(legtobb, extra); }
  for (const kell of [1, 2, 99]) for (const p of sorrend) { if (W.has(p) || !p.o.sets) continue; const b = jo.map((w) => [w, w[1](p)]).filter(([w, e]) => !used.has(w[0]) && e > 0 && P.filter((q) => q !== p && w[1](q) > e).length < kell)[0]; if (b) { used.add(b[0][0]); W.set(p, b[0]); } } // előbb az kap, aki tényleg első benne
  sorrend.filter((p) => p.o.sets && !W.has(p)).forEach((p, i) => W.set(p, POT[(i + n) % 3]));
  return P.filter((p) => W.has(p)).map((p) => [p, W.get(p)]);
}
