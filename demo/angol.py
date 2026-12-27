# Végigmegy angolul a minta összes képernyőjén, és kiírja, melyik szöveg maradt magyarul. Előtte: node demo/build.mjs
import asyncio, os
from playwright.async_api import async_playwright
D='file://'+os.path.dirname(os.path.abspath(__file__))+'/dist/index.html'
JS='''async()=>{const U=DEMO.ui,dr=()=>DEMO.draw(),N=new Set();DEMO.setLang('en');
for(const t of ['ma','hegy','csapat','stat']){U.tab=t;U.m=null;dr();}
for(const r of [7,365]){U.tab='stat';U.range=r;dr();} U.range=30;
for(const c of ['kotel','chat']){U.tab='csapat';U.cs=c;dr();}
U.tab='hegy';U.mode='ev';dr();U.mode='ut';for(let m=0;m<12;m++){U.month=m;dr();} U.month=null;
U.tab='ma';for(let d=0;d<365;d++){U.m={k:'node',d};dr();}
for(let d=0;d<365;d++){for(const z of [6,13,20,27,30,37,41,44,58,65,72]){ if(d>72&&z!==72&&z!==58&&z!==44)continue; try{for(let p=0;p<4;p++){U.m={k:'letter',d,z:Math.min(d,z),open:true,p};dr();}}catch(e){}} }
for(const o of [{k:'letter',d:6},{k:'letter',d:20},{k:'log',day:73,v:''},{k:'log',day:73,v:'',pick:1},{k:'log',day:72,v:''},{k:'end',day:73},{k:'end',day:73,body:0,mind:0},{k:'end',day:73,body:1,mind:1},{k:'end',day:73,body:2,mind:2},{k:'who',id:'dani'},{k:'who',id:'andris'},{k:'newduel'},{k:'probak'},{k:'profil'},{k:'invite'},{k:'album'},{k:'tiltva'},{k:'kod',id:'dani',kod:'AB23CD45'},{k:'csend',at:Date.now()},{k:'csend',end:1}]){U.m=o;dr();}
const du=Object.values(DEMO.S().duels)[0]; if(du){for(const st of ['wait','on','no']){du.st=st;U.m={k:'duel',id:du.id};dr();U.m=null;dr();}}
const u=DEMO.me(); u.miss={day:72,m:80}; U.tab='ma';U.m=null;dr();U.tab='csapat';U.cs='kotel';dr(); for(const step of [0,1,2]){U.m={k:'broke',step};dr();} u.breaks=1;U.m=null;U.tab='stat';dr(); u.plan={days:5,slot:6,place:'a konyhában',from:73,m:80};U.tab='ma';dr();U.m={k:'who',id:'andris'};dr(); u.plan=null;u.miss=null;u.breaks=0;U.m=null;
for(let c=0;c<6;c++){u.cards={11:{c,redraw:0}};U.m={k:'probak'};dr();U.m=null;U.tab='ma';dr();}
DEMO.info({open:true,taken:[]}); for(const os of ['ios','android'])for(const s of ['inst','start','e1','e2','name','move','csere','pont','hiba','p0','p1','p2','p3','push','key'])for(const mv of [0,1,5]){U.on={s,os,name:'X',color:mv,move:mv,code:'MINTA234',pr:1};dr();} for(let c=0;c<24;c++){U.on={s:'name',name:'X',color:c,move:0};dr();} for(const s of ['e1','p3'])for(const must of [0,1]){U.on={s,re:1,must,name:'X',color:0,move:0};dr();} for(const os of ['ios','android'])for(const x of [{keso:1},{kint:1,keso:1},{pr:1,keso:1},{lepesek:1,keso:1},{}]){for(const kr of [0,1]){U.on={s:'inst',os,kr,varo:1,code:'MINTA234',...x};dr();}} U.on={s:'inst',inapp:1,code:''};dr();U.on=null;dr(); for(const d of [9,23,40,54,68,82,99,113,129,143,160,174,190,204,221,235,252,266,282,296,313,327,343,357]){U.m={k:'rejtett',d};dr();U.m={k:'node',d};dr();} for(const e of ['holnap','indul','elsonap'])for(const v of 'ABCD'){U.m={k:'esemeny',e,v};dr();} U.m=null; for(const f of ['stilus','ev']){U.m={k:'levelek',f};dr();} U.m={k:'widgetek'};dr();U.m=null;
return [...DEMO.hiany];}'''
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(); g=await b.new_page(viewport={'width':393,'height':906}); g.on('pageerror',lambda e:print('HIBA',e)); await g.goto(D); await g.wait_for_timeout(800); r=await g.evaluate(JS); print(len(r)); print('\n'.join(r))
asyncio.run(m())
