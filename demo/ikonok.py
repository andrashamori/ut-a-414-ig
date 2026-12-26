# Az app ikonjai. python3 demo/ikonok.py <szám>  -> public/*.png   |   szám nélkül: áttekintő kép
import asyncio, sys, base64, shutil, os
from playwright.async_api import async_playwright
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); F=base64.b64encode(open(R+'/public/fonts/barlow.woff2','rb').read()).decode(); G=base64.b64encode(open(R+'/public/fonts/figtree.woff2','rb').read()).decode()
D='<defs><linearGradient id="k" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff9a7a"/><stop offset="1" stop-color="#ff5a45"/></linearGradient><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26323a"/><stop offset="1" stop-color="#0b0f11"/></linearGradient><linearGradient id="n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2147"/><stop offset=".55" stop-color="#d4553f"/><stop offset="1" stop-color="#ffb873"/></linearGradient></defs>'
bg=lambda c:f'<rect width="512" height="512" fill="{c}"/>'
T=lambda x,y,s,t,c,ls=-.05,a='middle':f'<text x="{x}" y="{y}" text-anchor="{a}" font-family="B" font-weight="700" font-size="{s}" letter-spacing="{ls}em" fill="{c}">{t}</text>'
I={
 1:('Csúcs',bg('url(#s)')+'<path d="M256 118L436 404H76z" fill="#fff"/><path d="M256 118L436 404H262L300 300 246 232z" fill="url(#k)"/><path d="M256 122V60" stroke="#fff" stroke-width="13" stroke-linecap="round"/><path d="M262 60l66 22-66 23z" fill="#ff6b57"/>'),
 2:('Plusz egy',bg('url(#k)')+T(262,364,330,'+1','#0f1417',-.07)),
 3:('Áthúzott kifogás',bg('url(#s)')+'<g fill="#5b6870"><rect x="96" y="140" width="250" height="44" rx="22"/><rect x="96" y="234" width="320" height="44" rx="22"/><rect x="96" y="328" width="190" height="44" rx="22"/></g><path d="M70 392L442 120" stroke="url(#k)" stroke-width="58" stroke-linecap="round"/>'),
 4:('N, mint kötél',bg('#f4efe6')+'<path d="M140 396V116M372 396V116" stroke="#0f1417" stroke-width="66" stroke-linecap="round"/><path d="M140 116L372 396" stroke="#ff5a45" stroke-width="66" stroke-linecap="round"/><path d="M140 116L372 396" stroke="#b83320" stroke-width="66" stroke-dasharray="9 27"/><circle cx="140" cy="116" r="33" fill="#ff5a45"/><circle cx="372" cy="396" r="33" fill="#ff5a45"/>'),
 5:('Teljes kör',bg('url(#s)')+'<circle cx="256" cy="256" r="156" fill="none" stroke="url(#k)" stroke-width="52"/><path d="M186 316L256 196 326 316z" fill="#fff"/>'),
 6:('Karabiner',bg('#12343f')+'<g transform="rotate(24 256 256)" fill="none" stroke-linecap="round"><path d="M322 214V160A66 66 0 0 0 256 94A66 66 0 0 0 190 160V352A66 66 0 0 0 256 418A66 66 0 0 0 322 352V336" stroke="#f4efe6" stroke-width="42"/><path d="M322 226V322" stroke="#ff6b57" stroke-width="42"/></g>'),
 7:('Láng a hegyben',bg('#0f1417')+'<path d="M256 62C270 146 402 190 402 316C402 400 338 454 256 454C174 454 110 400 110 316C110 250 146 226 166 176C184 214 206 226 224 226C210 156 222 106 256 62z" fill="url(#k)"/><path d="M256 250L346 408Q306 440 256 440T166 408z" fill="#0f1417"/><path d="M256 250L286 302 266 292 252 312 238 290 226 303z" fill="#fff"/>'),
 8:('365',bg('url(#k)')+T(256,318,216,'365','#0f1417',-.06)+'<path d="M96 372H416" stroke="#0f1417" stroke-width="26" stroke-linecap="round"/>'),
 9:('Naplemente (mostani)',bg('url(#n)')+'<circle cx="150" cy="205" r="42" fill="#ffe2ae"/><path d="M-20 420L70 330 130 372 210 300 512 420V520H-20z" fill="#8f3b34"/><path d="M96 520L276 172 456 520z" fill="#5b1d2a"/><path d="M276 172L250 330 292 420 262 520H96z" fill="#b8503c"/><path d="M276 172L238 246l16-10 12 26 14-30 16 24 20-8z" fill="#fff6ee"/><path d="M276 176V92" stroke="#fff" stroke-width="12" stroke-linecap="round"/><path d="M281 92l78 24-78 26z" fill="#fff"/>'),
}
svg=lambda k,z:f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="{z}" height="{z}">{D}{I[k][1]}</svg>'
C=f'<style>@font-face{{font-family:B;src:url(data:font/woff2;base64,{F})}}@font-face{{font-family:F;font-weight:300 900;src:url(data:font/woff2;base64,{G})}}body{{margin:0;font-family:F}}svg{{display:block}}</style>'
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    if len(sys.argv)>1:
      k=int(sys.argv[1])
      for n,z in (('icon-192',192),('icon-512',512),('icon-180',180)):
        g=await b.new_page(viewport={'width':z,'height':z}); await g.set_content(C+svg(k,z)); await g.wait_for_timeout(200); await g.screenshot(path=f'{R}/public/{n}.png')
      for n in ('apple-touch-icon','apple-touch-icon-precomposed'): shutil.copy(f'{R}/public/icon-180.png',f'{R}/public/{n}.png')
      shutil.copy(f'{R}/public/icon-192.png',f'{R}/public/favicon.ico')
    else:
      cell=''.join(f'<div style="text-align:center"><div style="width:168px;height:168px;border-radius:38px;overflow:hidden;margin:auto;box-shadow:0 10px 30px rgba(0,0,0,.35)">{svg(k,168)}</div><div style="color:#fff;font-size:22px;font-weight:600;margin-top:12px">NMW</div><div style="color:#ffffffb0;font-size:19px;font-weight:600;margin-top:4px">{k}. {I[k][0]}</div></div>' for k in I)
      small=''.join(f'<div style="width:60px;height:60px;border-radius:14px;overflow:hidden">{svg(k,60)}</div>' for k in I)
      nev=''.join(f'<div style="text-align:center;width:150px"><div style="width:120px;height:120px;border-radius:27px;overflow:hidden;margin:auto">{svg(2,120)}</div><div style="color:#fff;font-size:21px;font-weight:600;margin-top:10px;white-space:nowrap">{t}</div></div>' for t in ('NMW','No Matter…','NoMatterWhat'))
      g=await b.new_page(viewport={'width':900,'height':1180}); await g.set_content(C+f'<div style="background:linear-gradient(160deg,#4d6f8c,#1d2b3a 60%,#3a2a4a);padding:44px 40px;box-sizing:border-box;height:1180px"><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:38px 0">{cell}</div><div style="display:flex;gap:20px;justify-content:center;margin:40px 0 34px">{small}</div><div style="display:flex;justify-content:space-around;border-top:1px solid #ffffff40;padding-top:28px">{nev}</div></div>'); await g.wait_for_timeout(300); await g.screenshot(path='/home/claude/ut-test/ikonok.png')
asyncio.run(m())
