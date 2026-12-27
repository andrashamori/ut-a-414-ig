// Apró közös segédek: az app, a levelek, az események és az áttekintő is ezeket használja.
import * as K from './core.js';
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`), num = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '\u00a0'), f1 = (n) => (Math.round(n * 10) / 10).toString().replace('.', ',');
export const col = (u) => K.COLORS[u.color][1], ini = (u) => esc([...u.name][0].toUpperCase());
export const back = (n) => (n % 100 === 0 ? n % 1000 !== 0 : n % 10 === 0 ? [2, 3, 6, 8].includes(Math.floor(n / 10) % 10) : [3, 6, 8].includes(n % 10)); // mély hangrendű szám
export const onday = (d) => { const k = K.monthOf(d), m = K.MONTHS[k.m]; return `${m[0].toUpperCase() + m.slice(1)} ${k.dom}-${k.dom === 1 ? 'jén' : back(k.dom) || k.dom === 2 ? 'án' : 'én'}`; };
export const av = (u, z = 44) => `<span class="av" style="width:${z}px;height:${z}px;font-size:${Math.round(z * .44)}px;--c:${col(u)}">${ini(u)}</span>`;
export function span(u, a, b) { const o = { sum: 0, sets: 0, max: 0, maxDay: a, hard: [], early: 99, earlyDay: a, full: 0, first: 99 }; for (let d = Math.max(a, u.first); d <= b; d++) { const L = u.sets[d] || []; for (const s of L) { o.sum += s.n; o.sets++; if (s.n > o.max && s.m === u.move) { o.max = s.n; o.maxDay = d; } if (K.clock(s.at).day === d) o.first = Math.min(o.first, K.hourOf(s.at)); } if (K.complete(u, d)) { o.full++; if (u.ends[d]?.mind === 2) o.hard.push(d); const h = K.doneAt(u, d); if (h !== null && h < o.early) { o.early = h; o.earlyDay = d; } } } return o; }
export const hm = (t) => Math.floor(t) + ':' + String(Math.floor(t % 1 * 60)).padStart(2, '0');
export const hanyan = (n) => ['', 'egyedül', 'ketten', 'hárman', 'négyen', 'öten', 'hatan', 'heten', 'nyolcan', 'kilencen', 'tízen', 'tizenegyen', 'tizenketten'][n] || n + '-en';
export const mind = (n) => (n === 2 ? 'Mindketten' : n === 3 ? 'Mindhárman' : `Mind ${n === 5 ? 'az' : 'a'} ${hanyan(n)}`);
export const nagyb = (s) => s[0].toUpperCase() + s.slice(1);
