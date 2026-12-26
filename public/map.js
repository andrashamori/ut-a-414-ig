// Térkép-kamera: húzás, csippentés, lendület, odarepülés. Csak a térképet nagyítja, a képernyőt nem.
export const cam = { x: 195, y: 400, z: 1 };
let el, W = 390, H = 844, top = 110, bot = 660, key = '', raf = 0, opt = {}, held = null, moved = false;
const world = () => el?.querySelector('.world'), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), z0 = () => Math.min(W / 400, (bot - top) / 520);
const lim = () => { cam.z = clamp(cam.z, z0() * (opt.out ? .72 : .94), 4.2); cam.x = clamp(cam.x, 0, 390); cam.y = clamp(cam.y, 120, 690); };
function apply() {
  const w = world(); if (!w) return; const x = cam.x - W / 2 / cam.z, y = cam.y - (top + bot) / 2 / cam.z;
  w.setAttribute('viewBox', `${x.toFixed(2)} ${y.toFixed(2)} ${(W / cam.z).toFixed(2)} ${(H / cam.z).toFixed(2)}`);
  const dx = (195 - cam.x) * .22, dy = (405 - cam.y) * .16, s = el.querySelector('.sky'), a = el.querySelector('.air');
  if (s) s.style.transform = `translate3d(${dx}px,${dy}px,0) scale(${1.22 + (cam.z / z0() - 1) * .05})`; if (a) a.style.transform = `translate3d(${dx * 2.4}px,${dy * 2.4}px,0)`;
  el.classList.toggle('kozel', cam.z > z0() * 1.25); el.classList.toggle('kozel2', cam.z > z0() * 1.8);
}
const stop = () => { cancelAnimationFrame(raf); raf = 0; };
export function fly(to, ms = 900, end) {
  stop(); const a = { ...cam }, t0 = performance.now(), b = { ...a, ...to }; if (matchMedia('(prefers-reduced-motion:reduce)').matches) ms = 1;
  const step = (t) => { const k = clamp((t - t0) / ms, 0, 1), e = k < .5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2; cam.x = a.x + (b.x - a.x) * e; cam.y = a.y + (b.y - a.y) * e; cam.z = a.z * (b.z / a.z) ** e; apply(); if (k < 1) raf = requestAnimationFrame(step); else { raf = 0; end?.(); } }; raf = requestAnimationFrame(step);
}
const glide = (vx, vy) => { let t = performance.now(); const step = (n) => { const d = Math.min(40, n - t); t = n; cam.x -= vx * d; cam.y -= vy * d; vx *= .994 ** d; vy *= .994 ** d; lim(); apply(); raf = Math.hypot(vx, vy) * cam.z > .02 ? requestAnimationFrame(step) : 0; }; raf = requestAnimationFrame(step); };
/** Nagyítás úgy, hogy a megadott képernyőpont alatt ugyanaz maradjon. */
function zoomAt(px, py, k) { const cy = (top + bot) / 2, wx = cam.x + (px - W / 2) / cam.z, wy = cam.y + (py - cy) / cam.z; cam.z *= k; cam.z = clamp(cam.z, z0() * (opt.out ? .72 : .94), 4.2); cam.x = wx - (px - W / 2) / cam.z; cam.y = wy - (py - cy) / cam.z; lim(); apply(); }
function settle() { if (opt.out && cam.z < z0() * .86) return opt.out(); if (cam.z < z0()) fly({ x: 195, y: 405, z: z0() }, 350); }
/** Rárepül egy pontra úgy, hogy az alul nyíló lap ne takarja. */
export function focus(x, y, sheet) { held ||= { ...cam }; bot = H - sheet; fly({ x, y: y - 14, z: 2.5 * Math.max(.9, z0()) }, 800); }
export function release() { if (!held) return; const h = held; held = null; measure(); fly(h, 650); }
function measure() { const r = el.getBoundingClientRect(), t = el.parentNode.querySelector('.top'), g = el.parentNode.querySelector('.glass'); W = r.width; H = r.height; if (!held) { top = t ? t.offsetTop + t.offsetHeight : 90; bot = g ? g.offsetTop : H - 120; } }
export const home = (ms = 900) => fly(opt.me, ms);
export const near = () => Math.hypot(cam.x - opt.me.x, cam.y - opt.me.y) < 60;

export function mount(node, o) {
  el = node; opt = o; measure(); if (o.key !== key) { key = o.key; held = null; stop(); measure(); Object.assign(cam, o.from || { x: 195, y: 405, z: z0() }); if (!o.from) cam.z = z0(); opt.me.z ||= z0() * (o.fit ? 1 : 1.45); if (o.go !== false) setTimeout(() => { if (key === o.key && !raf && !held && !moved) home(1500); }, 350); } else opt.me.z ||= z0() * (o.fit ? 1 : 1.45);
  lim(); apply(); const pts = new Map(); let gap = 0, v = [0, 0], last = 0, sx = 0, sy = 0, box;
  node.addEventListener('pointerdown', (e) => { if (e.button) return; stop(); box = node.getBoundingClientRect(); if (!pts.size) { moved = false; sx = e.clientX; sy = e.clientY; v = [0, 0]; } pts.set(e.pointerId, [e.clientX, e.clientY]); gap = 0; last = performance.now(); });
  const move = (e) => {
    if (!pts.has(e.pointerId)) return; const p = pts.get(e.pointerId), n = [e.clientX, e.clientY];
    if (pts.size === 1) { if (!moved && Math.hypot(n[0] - sx, n[1] - sy) < 7) return; if (!moved) { moved = true; try { node.setPointerCapture(e.pointerId); } catch {} } const dx = n[0] - p[0], dy = n[1] - p[1], t = performance.now(), dt = Math.max(1, t - last); last = t; cam.x -= dx / cam.z; cam.y -= dy / cam.z; v = [v[0] * .6 + dx / cam.z / dt * .4, v[1] * .6 + dy / cam.z / dt * .4]; lim(); apply(); pts.set(e.pointerId, n); return; }
    moved = true; pts.set(e.pointerId, n); const [a, b] = [...pts.values()], g = Math.hypot(a[0] - b[0], a[1] - b[1]), mx = (a[0] + b[0]) / 2 - box.left, my = (a[1] + b[1]) / 2 - box.top;
    if (gap) { cam.x -= (mx - gap[1]) / cam.z; cam.y -= (my - gap[2]) / cam.z; zoomAt(mx, my, g / gap[0]); } gap = [g, mx, my]; v = [0, 0];
  };
  const up = (e) => { if (!pts.delete(e.pointerId)) return; gap = 0; if (pts.size) return; if (!moved) return; setTimeout(() => { moved = false; }, 60); if (cam.z < z0()) settle(); else if (performance.now() - last < 60 && Math.hypot(...v) * cam.z > .05) glide(...v); };
  node.addEventListener('pointermove', move); node.addEventListener('pointerup', up); node.addEventListener('pointercancel', up);
  node.addEventListener('click', (e) => { if (moved) { e.stopPropagation(); e.preventDefault(); } }, true);
  let wt; node.addEventListener('wheel', (e) => { e.preventDefault(); stop(); const r = node.getBoundingClientRect(); if (e.ctrlKey || e.metaKey) { zoomAt(e.clientX - r.left, e.clientY - r.top, Math.exp(-e.deltaY * .012)); clearTimeout(wt); wt = setTimeout(settle, 220); } else { cam.x += e.deltaX / cam.z; cam.y += e.deltaY / cam.z; lim(); apply(); } }, { passive: false });
  node.addEventListener('dblclick', (e) => { const r = node.getBoundingClientRect(); fly({ x: cam.x + (e.clientX - r.left - W / 2) / cam.z, y: cam.y + (e.clientY - r.top - (top + bot) / 2) / cam.z, z: Math.min(4, cam.z * 1.8) }, 400); });
}
addEventListener('resize', () => { if (el?.isConnected) { measure(); lim(); apply(); } });
