// Egyfájlos, kipróbálható minta: node demo/build.mjs -> demo/dist/index.html
import { readFileSync as r, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
process.chdir(new URL('..', import.meta.url).pathname); mkdirSync('demo/dist', { recursive: true });
execFileSync('npx', ['esbuild', 'demo/demo.js', '--bundle', '--format=esm', '--minify', '--target=es2022', '--outfile=demo/dist/a.js', '--log-level=error'], { stdio: 'inherit' });
const b64 = (p) => r(p).toString('base64'), js = r('demo/dist/a.js', 'utf8').replace(/<\/script/g, '<\\/script'), css = r('public/style.css', 'utf8').replace(/url\((\/fonts\/[^)]+)\)/g, (_, p) => `url(data:font/woff2;base64,${b64('public' + p)})`);
const fulek = 'body{display:flex;flex-direction:column}#fulek{flex:none;display:flex;gap:6px;overflow-x:auto;padding:8px 10px;background:#000;justify-content:safe center;scrollbar-width:none}#fulek button{flex:none;height:38px;padding:0 14px;border-radius:19px;background:rgba(255,255,255,.12);font-weight:600;font-size:14px}#fulek [aria-pressed=true]{background:#fff;color:#0f1417}#app{width:100%;height:calc(100dvh - 54px)!important}';
const h = r('public/index.html', 'utf8').replace(/<link rel="(manifest|icon|apple-touch-icon|stylesheet)" href="\/[^>]*>\n?/g, '').replace('</head>', () => `<style>${css}\n${fulek}</style></head>`).replace('<body>', () => `<body><script>window.IKON="data:image/png;base64,${b64('public/icon-180.png')}"</script>`).replace(/<script type="module"[^>]*><\/script>/, () => `<script type="module">${js}</script>`);
writeFileSync('demo/dist/index.html', h); rmSync('demo/dist/a.js');

// Áttekintő oldal: demo/dist/attekinto/index.html
mkdirSync('demo/dist/attekinto', { recursive: true }); execFileSync('npx', ['esbuild', 'demo/attekinto.js', '--bundle', '--format=esm', '--target=es2022', '--charset=utf8', '--outfile=demo/dist/b.js', '--log-level=error'], { stdio: 'inherit' });
writeFileSync('demo/dist/attekinto/index.html', `<!DOCTYPE html>
<html lang="hu"><head><meta charset="utf-8"><title>No Matter What, áttekintő</title>
<meta name="claude:search" content="Egy 365 napos közös kihívás appjának áttekintője. Megmutatja az összes levelet, díjat, érmet és értesítést, és azt, mikor és kinek járnak. Szimulátorral állítható a csapat létszáma és a nap, és látszik, hogyan alkalmazkodnak a kártyák. Sötét, telefonkeretes képekkel.">
<meta name="viewport" content="width=device-width,initial-scale=1"><style>${css}\n${r('demo/attekinto.css', 'utf8')}</style></head><body><div id="oldal"></div><script type="module">${r('demo/dist/b.js', 'utf8').replace(/<\/script/g, '<\\/script')}</script></body></html>`); rmSync('demo/dist/b.js');

// Kezdőlap-változatok: demo/dist/koncepcio/index.html
mkdirSync('demo/dist/koncepcio', { recursive: true }); execFileSync('npx', ['esbuild', 'demo/koncepcio.js', '--bundle', '--format=esm', '--target=es2022', '--charset=utf8', '--outfile=demo/dist/b.js', '--log-level=error'], { stdio: 'inherit' });
writeFileSync('demo/dist/koncepcio/index.html', `<!DOCTYPE html>
<html lang="hu"><head><meta charset="utf-8"><title>Kezdőlap, három új változat</title>
<meta name="claude:search" content="Három változat egy közös napi kihívás appjának kezdőlapjára. A saját szám óriási, a csapat vékony, egyforma sorban áll alatta: nagy gyűrűvel és kötéllel, a hegyek közé állított számmal vagy felkelő nappal. Állítható a létszám és a nap.">
<meta name="viewport" content="width=device-width,initial-scale=1"><style>${css}\n${r('demo/koncepcio.css', 'utf8')}</style></head><body><div id="oldal"></div><script type="module">${r('demo/dist/b.js', 'utf8').replace(/<\/script/g, '<\\/script')}</script></body></html>`); rmSync('demo/dist/b.js');
