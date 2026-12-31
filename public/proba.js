// Próbaapp: ugyanaz az app a csapatod neveivel, kitalált adatokkal, bármelyik napon. Külön tárolót használ, és semmit nem küld a szervernek.
import * as K from './core.js';
import { general, proba } from './proba-adat.js';
const P = new URLSearchParams(location.search), g = (k, d) => (P.get(k) === null ? d : +P.get(k)), valodi = (() => { try { const S = K.reduce(K.blank(), JSON.parse(localStorage.getItem('ut.ev')) || []); return { t: S.order.map((i) => S.users[i]).map((u) => ({ id: u.id, name: u.name, color: u.color, move: u.move })), uid: JSON.parse(localStorage.getItem('ut.uid')), l: JSON.parse(localStorage.getItem('ut.lang')) }; } catch { return null; } })();
const JEL = [['dec31', 'Dec. 31., 16:05', -1, 16.1, 0], ['ejfel', 'Dec. 31., éjfél előtt', -1, 23.9945, 0], ['jan1', 'Jan. 1. reggel', 0, 7, 0], ['jan1du', 'Jan. 1., 16 óra előtt', 0, 15.9955, 0], ['jan1este', 'Jan. 1. este, kész', 0, 21, 1], ['7', '1. hét vége', 6, 21, 1], ['10', 'Rejtett próba napja', 9, 13, 0], ['31', 'Január vége', 30, 21, 1], ['53', 'Február 22.', 52, 16, 0], ['74', 'Március 15.', 73, 16, 0], ['100', '100. nap', 99, 16, 0], ['182', 'Július 1.', 181, 16, 0], ['304', 'Október 31.', 303, 21, 1], ['365', 'December 31.', 364, 21, 1]];
const j = JEL.find((x) => x[0] === P.get('nap')) || JEL[0], tagok = valodi?.t.length ? valodi.t : proba(g('n', 7)), uid = tagok.some((t) => t.id === valodi?.uid) ? valodi.uid : tagok[0].id, nehez = g('nehez', 1), plusz = g('plusz', 1);
const T0 = (() => { let t = K.START + j[2] * K.DAY + j[3] * 36e5 - 36e5; return K.clock(t).t - j[3] > .5 ? t - 36e5 : t; })(), r0 = performance.now(); Date.now = () => T0 + performance.now() - r0;
const E = general({ tagok, nap: j[2], ora: j[3], nehez, plusz, kesz: !!j[4] }); if (j[2] < 1 && !j[4]) for (let i = E.length - 1; i >= 0; i--) if (E[i].uid === uid && E[i].t === 'set') E.splice(i, 1); let id = 1e5;
try { for (const k of Object.keys(localStorage)) if (k.startsWith('proba.')) localStorage.removeItem(k); localStorage.setItem('proba.lang', JSON.stringify(valodi?.l || 'hu')); const s = {}; for (let d = 0; d < j[2] - 7; d++) s['l' + d] = 1; for (let d = 0; d < j[2]; d++) s['t' + d] = 1; if (j[2] > 0) s.holnap = s.rajt = s.indul = s.elsonap = 1; if (j[2] === 0 || j[0] === 'ejfel') s.holnap = s.rajt = 1; if (j[2] === 0) s.ujev = 1; if (j[0] === 'jan1este') s.indul = 1; localStorage.setItem('proba.seen', JSON.stringify(s)); } catch {}
let fl = {}; try { fl = JSON.parse(localStorage.getItem('ut.fl')) || {}; } catch {}
globalThis.DEMO = { uid, ls: 'proba.', esem: 1, async api(p, b) {
  const after = +(p.split('after=')[1] || 0); if (p.startsWith('do')) {
    const c = K.clock(), push = (t, o) => E.push({ id: ++id, uid, t, at: Date.now(), ...o }), { t, day, n, ...d } = b, w = K.weekOf(c.day);
    if (t === 'set') push(t, { day, n, d: { m: b.m } }); else if (t === 'end') push(t, { day, d }); else if (t === 'card' || t === 'cardok') push(t, { day: c.day, d: { week: w, c: b.c } }); else if (t === 'duel') push(t, { day: c.day, d: { to: b.to, n, until: K.sundayOf(c.day) } }); else push(t, { day: c.day, d });
  }
  return { uid, now: Date.now(), fl, events: E.filter((e) => e.id > after) };
} };
const S = (k, c, L, v) => `<label>${c}<select data-k="${k}">${L.map(([a, b]) => `<option value="${a}" ${String(v) === String(a) ? 'selected' : ''}>${b}</option>`).join('')}</select></label>`;
const sav = document.querySelector('#psav'); sav.innerHTML = S('nap', 'Mikor járunk', JEL, j[0]) + S('nehez', 'Nehéz napok', [[0, 'Nincs'], [1, 'Néha'], [2, 'Sok']], nehez) + S('plusz', 'Ráadás', [[0, 'Nincs'], [1, 'Néha'], [2, 'Sok']], plusz) + '<a href="/" aria-label="Kilépés a próbából"><svg width="20" height="20" viewBox="0 0 22 22" aria-hidden="true"><path d="M5 5l12 12M17 5L5 17" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></svg></a>';
sav.addEventListener('change', (e) => { P.set(e.target.dataset.k, e.target.value); location.search = P; });
await import('./app.js');
