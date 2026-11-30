const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const FPS=30,DUR=15,only=process.argv[2];
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
await p.goto('file://'+__dirname+'/'+(process.env.PAGE||'reel2.html'));
await p.evaluate(async()=>{await document.fonts.ready;const i=document.getElementById('logoImg');if(i&&!i.complete)await new Promise(r=>i.onload=r);});
fs.mkdirSync('frames',{recursive:true});
const list=only?only.split(',').map(Number):[...Array(FPS*DUR).keys()];
for(const f of list){await p.evaluate(([t,f])=>render(t,f),[f/FPS,f]);
await p.screenshot(only?{path:`prev_${f}.png`,type:'png'}:{path:`frames/f${String(f).padStart(4,'0')}.jpg`,type:'jpeg',quality:95});}
await b.close();})();
