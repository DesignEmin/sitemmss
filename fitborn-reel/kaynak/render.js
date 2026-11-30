const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const FPS=30,DUR=15,only=process.argv[2];
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
await p.goto('file://'+__dirname+'/reel.html');await p.evaluate(()=>document.fonts.ready);
fs.mkdirSync('frames',{recursive:true});
const list=only?only.split(',').map(Number):[...Array(FPS*DUR).keys()];
for(const f of list){await p.evaluate(([t,f])=>render(t,f),[f/FPS,f]);
await p.screenshot({path:only?`prev_${f}.png`:`frames/f${String(f).padStart(4,'0')}.jpg`,...(only?{type:'png'}:{type:'jpeg',quality:95})});}
await b.close();})();
