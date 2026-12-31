// Tűzijáték vászonra, a csapat színeivel. Csak akkor fut, ha van látható vászon: <canvas data-tuz="ritka|suru" data-szin="#f00,#0f0">
let R = [], S = [], raf = 0, utolso = 0, kov = 0, kezd = 0, vaszon = null;
const v = (a, b) => a + Math.random() * (b - a), egy = (L) => L[Math.floor(Math.random() * L.length)];
const lassu = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
function robban(x, y, c, m) {
  const n = Math.round(46 * m), gomb = Math.random() < .35, V = v(95, 150) * m; // m: méret
  for (let i = 0; i < n && S.length < 620; i++) { const a = i / n * 6.283 + v(-.05, .05), s = V * (gomb ? 1 : Math.sqrt(Math.random())); S.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, e: v(.9, 1.7), t: 0, c: Math.random() < .16 ? '#ffffff' : c, r: v(1.1, 2.1) }); }
  S.push({ x, y, vx: 0, vy: 0, e: .28, t: 0, c, r: 26 * m, f: 1 });
}
function kep(t) {
  const cv = document.querySelector('canvas[data-tuz]'); if (!cv || document.hidden || lassu()) { raf = 0; R = []; S = []; return; }
  const W = cv.clientWidth, H = cv.clientHeight, q = Math.min(2, devicePixelRatio || 1), g = cv.getContext('2d'), dt = Math.min(.04, (t - utolso) / 1000 || .016), suru = cv.dataset.tuz === 'suru', hat = +cv.dataset.hatra || 1e6; utolso = t;
  if (cv !== vaszon || cv.width !== Math.round(W * q)) { if (cv !== vaszon && suru) { kezd = t; kov = 0; } vaszon = cv; cv.width = Math.round(W * q); cv.height = Math.round(H * q); }
  g.setTransform(q, 0, 0, q, 0, 0);
  if (!R.length && !S.length) g.clearRect(0, 0, W, H); else { g.globalCompositeOperation = 'destination-out'; g.fillStyle = `rgba(0,0,0,${Math.min(.5, dt * 11)})`; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'lighter'; }
  if (t > kov) {
    const C = (cv.dataset.szin || '#ffd98a').split(','), egyszerre = suru && t - kezd < 9000 ? 2 : 1;
    for (let i = 0; i < egyszerre; i++) { const y = v(.12, suru ? .5 : .4) * H; R.push({ x: v(.12, .88) * W, y: H * .78, cy: y, vy: -v(1.05, 1.3) * (H * .78 - y), vx: v(-14, 14), c: egy(C), m: suru ? v(.9, 1.45) : v(.55, .95) }); }
    kov = t + (suru ? (t - kezd < 12000 ? v(260, 480) : v(600, 1100)) : hat < 60 ? v(700, 1200) : hat < 3600 ? v(1400, 2400) : v(2600, 4600));
  }
  R = R.filter((r) => { const x0 = r.x, y0 = r.y; r.x += r.vx * dt; r.y += r.vy * dt; if (r.y <= r.cy) { robban(r.x, r.y, r.c, r.m); return false; } g.globalAlpha = .9; g.strokeStyle = '#ffe9c4'; g.lineWidth = 1.8; g.beginPath(); g.moveTo(x0, y0); g.lineTo(r.x, r.y); g.stroke(); return true; });
  S = S.filter((s) => {
    s.t += dt; const k = 1 - s.t / s.e; if (k <= 0) return false; g.fillStyle = g.strokeStyle = s.c;
    if (s.f) { g.globalAlpha = k * .22; g.beginPath(); g.arc(s.x, s.y, s.r * (2 - k), 0, 7); g.fill(); return true; }
    const x0 = s.x, y0 = s.y, f = Math.exp(-1.5 * dt); s.vx *= f; s.vy = s.vy * f + 46 * dt; s.x += s.vx * dt; s.y += s.vy * dt; g.globalAlpha = Math.min(1, k * 1.5); g.lineWidth = s.r; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(s.x, s.y + .1); g.stroke(); return true;
  });
  g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; raf = requestAnimationFrame(kep);
}
/** Elindítja, ha van mit rajzolni, és még nem fut. */
export const gyujt = () => { if (!raf && !document.hidden && document.querySelector('canvas[data-tuz]')) { utolso = performance.now(); raf = requestAnimationFrame(kep); } };
