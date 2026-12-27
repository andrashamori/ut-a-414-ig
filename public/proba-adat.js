// Kitalált, de valószerű adatok bármekkora csapathoz és bármelyik napra. A próbaapp és az áttekintő ebből él, semmi nem kerül a szerverre.
import * as K from './core.js';
const SZOVEG = ['Hidegben, a garázsban, de megvan.', 'Buliból jöttem haza, és akkor is.', 'Ma semmi kedvem nem volt. Ezt most leírom, hogy emlékezzek.', 'Benzinkúton is lehet felülést csinálni.', 'Ti még alszotok, ugye?', 'Egy perccel éjfél előtt is számít.', 'Irodában, zárt ajtó mögött, ingben.', 'Két megbeszélés között letudtam.', 'Eső, sötét, megvan.', 'Fáradt vagyok, de ez most nem kérdés.'];
export const NEVEK = ['Andris', 'Dani', 'Koni', 'Zsuzsa', 'Bence', 'Kata', 'Alexandra', 'Máté', 'Lili', 'Gergő', 'Nóri', 'Peti'], SZINEK = [0, 10, 13, 3, 6, 16, 20, 11, 7, 1, 23, 14];
export const proba = (n) => NEVEK.slice(0, n).map((name, i) => ({ id: 'p' + i, name, color: SZINEK[i], move: [0, 0, 1, 2, 0, 5, 1, 0, 4, 6, 9, 0][i] }));
/** o: tagok, nap (melyik napon járunk), ora, nehez 0–2 (nincs, néha, sok), plusz 0–2 (nincs, néha, sok), uzenet, kesz (ma mindenki végzett) */
export function general(o) {
  const { tagok, nap, ora = 16, nehez = 1, plusz = 1, uzenet = true, kesz = false } = o, E = []; let R = 11; const rnd = () => (R = R * 16807 % 2147483647) / 2147483647, at = (d, h) => { let t = K.START + d * K.DAY + h * 36e5 - 36e5; const k = K.clock(t).t - h; return k > .5 ? t - 36e5 : t; }, ev = (uid, t, ts, x = {}) => E.push({ uid, t, at: ts, ...x });
  tagok.forEach((q, i) => {
    ev(q.id, 'join', at(-4, 10 + i * .1), { d: { name: q.name, color: q.color, move: q.move, start: 50 } }); const base = 13 + (i * 5) % 9, kezd = [7, 6, 5, 8, 9, 6, 11, 7, 6, 12, 8, 10][i % 12];
    for (let d = 0; d <= Math.min(364, nap); d++) {
      const ma = d === nap, t = 50 + d, L = []; let l = t; while (l > 0) { let n = Math.round((base + .13 * d) * (.8 + rnd() * .4)); if (l - n < 6) n = l; L.push(n); l -= n; }
      if (plusz && (d + i * 2) % (plusz === 2 ? 3 : 9) === 1) L.push(plusz === 2 ? Math.round(t * .55) : 15);
      const veg = ma && kesz ? Math.min(ora - .2, 23) : 21.8, H = L.map(() => Math.min(veg, kezd + rnd() * (veg - kezd))).sort((a, b) => a - b); if (!ma || kesz) H[H.length - 1] = Math.min(H.at(-1), 23.4);
      L.forEach((n, j) => { if (!ma || kesz || H[j] <= ora) ev(q.id, 'set', at(d, H[j]), { day: d, n }); });
      if (!ma || kesz) ev(q.id, 'end', at(d, 23), { day: d, d: { body: Math.floor(rnd() * 3), mind: nehez && rnd() < (nehez === 2 ? .5 : .16) ? 2 : rnd() < .5 ? 1 : 0 } }); else rnd();
      if (uzenet && d % 6 === (i * 2) % 6 && !(ma && !kesz)) ev(q.id, 'chat', at(d, 21 + rnd() * 2), { day: d, d: { text: SZOVEG[(d + i * 3) % SZOVEG.length] } });
    }
  });
  E.sort((a, b) => a.at - b.at); E.forEach((e, i) => { e.id = i + 1; }); return E;
}
