// Rejtett próbák: havonta kettő (10. és 24.), a hegyen, ködben. Aznap éjfélig lehet teljesíteni, és mindegyikért jár egy lelet meg pont.
import * as K from './core.js';
export const REJT = [10, 24], REJTPONT = 50;
const L = (u, d) => (u.sets[d] || []).filter((s) => K.clock(s.at).day === d), sum = (X) => X.reduce((q, s) => q + s.n, 0);
/** [mit kér, teljesült-e, elúszott-e már aznap]. Évente kétszer kerül sorra mindegyik. Egész nap teljesíthető legyen, ne csak reggel. */
export const PROBAK = [
  ['Csinálj ma legalább hat sorozatot.', (u, d) => K.complete(u, d) && L(u, d).length >= 6],
  ['Az utolsó sorozatod legyen a mai legnagyobb.', (u, d) => { const X = L(u, d); return K.complete(u, d) && X.length > 1 && X.at(-1).n === Math.max(...X.map((s) => s.n)); }],
  ['Írj egy mondatot a csapatnak a mai napodról.', (u, d, S) => S.msgs.some((m) => m.uid === u.id && m.t === 'chat' && m.text.length > 9 && K.clock(m.at).day === d)],
  ['Végezz legfeljebb négy sorozatból.', (u, d) => sum(L(u, d)) >= K.target(u, d) && L(u, d).length <= 4, (u, d) => L(u, d).length > 3],
  ['Csinálj legalább két különböző gyakorlatot.', (u, d) => K.complete(u, d) && new Set(L(u, d).map((s) => s.m)).size > 1],
  ['Csinálj tízzel többet a kelleténél.', (u, d) => sum(L(u, d)) >= K.target(u, d) + 10],
  ['Bökj meg valakit, aki még nem végzett.', (u, d) => u.pokes.some((p) => p.day === d)],
  ['Csinálj ma négy egyforma sorozatot.', (u, d) => { const c = {}; for (const s of L(u, d)) c[s.n] = (c[s.n] || 0) + 1; return K.complete(u, d) && Math.max(0, ...Object.values(c)) >= 4; }],
  ['Csinálj három sorozatot egy órán belül.', (u, d) => { const X = L(u, d).map((s) => s.at).sort((a, b) => a - b); return X.some((t, i) => X[i + 2] && X[i + 2] - t <= 36e5); }],
  ['Pontosan annyit csinálj, amennyi kell. Se többet, se kevesebbet.', (u, d) => sum(L(u, d)) === K.target(u, d), (u, d) => sum(L(u, d)) > K.target(u, d)],
  ['Minden sorozatod legyen legalább tíz.', (u, d) => K.complete(u, d) && L(u, d).length > 1 && L(u, d).every((s) => s.n >= 10), (u, d) => L(u, d).some((s) => s.n < 10)],
  ['Legyen egy sorozatod reggel 7 előtt vagy este 9 után.', (u, d) => L(u, d).some((s) => K.hourOf(s.at) < 7 || K.hourOf(s.at) >= 21)],
];
/** A 24 lelet, ebben a sorrendben kerül elő: [név, rajz 40×40-es mezőn]. */
export const LELET = [
  ['Iránytű', 'M20 5a15 15 0 1 0 .01 0M26 14l-4 9-8 4 4-9z'], ['Régi kulcs', 'M13 8a7 7 0 1 0 .01 0M18 20l14 14M27 29l4-4M31 33l3-3'], ['Kristály', 'M12 7h16l7 10-15 17L5 17zM5 17h30M20 34l-7-17 4-10M20 34l7-17-4-10'], ['Viharlámpás', 'M14 13h12l3 18H11zM15 13V9h10v4M16 6h8M20 18c3 4 3 6 0 8-3-2-3-4 0-8M10 34h20'],
  ['Csigakövület', 'M34 22a14 14 0 1 0-14 13h15M28 22a8 8 0 1 0-8 8M23 22a3 3 0 1 0-3 3'], ['Sastoll', 'M33 6C18 7 9 17 9 31M33 6c0 14-8 22-20 22M5 35l14-15M17 14l3 6M24 9l1 8'], ['Rézharang', 'M20 6c-7 0-9 6-9 12v7l-4 5h26l-4-5v-7c0-6-2-12-9-12M17 33a3 3 0 0 0 6 0'], ['Farkasnyom', 'M20 20c-6 0-9 5-9 8 0 4 5 5 9 3 4 2 9 1 9-3 0-3-3-8-9-8M9 13v4M16 8v5M24 8v5M31 13v4'],
  ['Karabiner', 'M11 22v4a9 9 0 0 0 18 0l3-11c1-5-2-9-7-9h-6c-5 0-8 3-8 8M11 14l6 9M8 14h6'], ['Homokóra', 'M10 5h20M10 35h20M12 5c0 9 8 10 8 15s-8 6-8 15M28 5c0 9-8 10-8 15s8 6 8 15M17 31h6'], ['Hópehely', 'M20 4v32M6 12l28 16M34 12L6 28M16 7l4 4 4-4M16 33l4-4 4 4'], ['Jégcsákány', 'M6 14C14 6 26 6 34 14M20 9v26M16 35h8M31 11l4 6'],
  ['Távcső', 'M6 24l20-14 5 8-20 13zM26 10l5-3 5 8-5 3M17 28l-5 8M20 26l6 9'], ['Patkó', 'M12 34C4 22 7 6 20 6s16 16 8 28h-5c7-9 6-21-3-21s-10 12-3 21z'], ['Amulett', 'M9 5l11 13L31 5M20 18a8 8 0 1 0 .01 0M20 23v6M17 26h6'], ['Csillagkő', 'M20 5l4 11 11 .5-8.500 7 3 11L20 28l-9.500 6.500 3-11L5 16.500 16 16z'],
  ['Térképdarab', 'M6 9l9-3 10 4 9-3v24l-9 3-10-4-9 3zM15 6v24M25 10v24M10 16l2 3 4 1'], ['Kulacs', 'M16 5h8v6M16 5v6M12 11h16a4 4 0 0 1 4 4v14a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6V15a4 4 0 0 1 4-4M8 21h24'], ['Pajzs', 'M20 5l13 5v9c0 8-5 13-13 16C12 32 7 27 7 19v-9zM20 5v30M7 18h26'], ['Holdkő', 'M27 6a15 15 0 1 0 7 22A13 13 0 0 1 27 6M29 14v.1M33 19v.1'],
  ['Aranyrög', 'M8 26l5-13 11-5 9 9-2 12-12 5zM13 13l8 6 12-2M21 19l-2 15M21 19L8 26'], ['Gyűrű', 'M20 14a10.500 10.500 0 1 0 .01 0M15 14l-3-6 4-3h8l4 3-3 6'], ['Korona', 'M6 30L4 12l9 7 7-12 7 12 9-7-2 18zM7 35h26'], ['Csúcszászló', 'M12 5v30M12 7c8-4 12 5 21 1v13c-9 4-13-5-21-1M7 35h10'],
];
/** Az adott nap rejtett próbája, vagy null. */
export function rejt(d) { if (d < 0 || d >= K.DAYS) return null; const k = K.monthOf(d), h = REJT.indexOf(k.dom); if (h < 0) return null; const i = k.m * 2 + h; return { d, i, ker: PROBAK[i % 12][0], jo: PROBAK[i % 12][1], el: PROBAK[i % 12][2], lelet: LELET[i] }; }
export const megvan = (S, u, d) => { const r = rejt(d); return !!r && d >= u.first && r.jo(u, d, S); };
/** Aznap már nem teljesíthető. */
export const elment = (S, u, d) => { const r = rejt(d); return !!r?.el && !megvan(S, u, d) && r.el(u, d); };
export const NAPOK = Array.from({ length: K.DAYS }, (_, d) => d).filter((d) => REJT.includes(K.monthOf(d).dom));
/** Megtalált leletek sorszámai. */
export const leletek = (S, u, t) => NAPOK.filter((d) => d <= t && megvan(S, u, d)).map((d) => rejt(d).i);
export const leletSvg = ([, p], z = 40, c = 'currentColor', w = 2.6) => `<svg width="${z}" height="${z}" viewBox="0 0 40 40" aria-hidden="true"><path d="${p}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
