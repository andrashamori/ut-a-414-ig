#!/bin/sh
# Egyfájlos, kipróbálható minta: demo/dist/index.html
cd "$(dirname "$0")/.." && mkdir -p demo/dist
npx esbuild demo/demo.js --bundle --format=esm --minify --target=es2022 --outfile=demo/dist/a.js --log-level=error
node -e "const f=require('fs');let h=f.readFileSync('public/index.html','utf8');h=h.replace(/<link rel=\"(manifest|icon|apple-touch-icon|stylesheet)\" href=\"\/[^>]*>/g,'').replace('</head>',()=>'<style>'+f.readFileSync('public/style.css','utf8').replace(/url\((\/fonts\/[^)]+)\)/g,(_,p)=>'url(data:font/woff2;base64,'+f.readFileSync('public'+p).toString('base64')+')')+'</style></head>').replace(/<script type=\"module\"[^>]*><\/script>/,()=>'<script type=\"module\">'+f.readFileSync('demo/dist/a.js','utf8').replace(/<\/script/g,'<\\\\/script')+'</script>');f.writeFileSync('demo/dist/index.html',h)"
rm demo/dist/a.js
