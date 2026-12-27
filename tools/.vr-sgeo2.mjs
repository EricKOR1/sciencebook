import puppeteer from 'puppeteer'; import fs from 'fs';
const D='/tmp/claude-0/s/781983695218/scratchpad/vr-sgeo-2/';
const b=await puppeteer.launch({executablePath:fs.existsSync('/opt/pw-browsers/chromium')?'/opt/pw-browsers/chromium':'/opt/pw-browsers/chromium-1194/chrome-linux/chrome',args:['--no-sandbox']});
const E='mj-strength-envelope',M='mj-deformation-mechanism-map';
async function sheet(names,out,cols,w){const p=await b.newPage();await p.setViewport({width:w,height:600});await p.setContent(`<body style="display:grid;grid-template-columns:repeat(${cols},1fr);gap:6px;margin:0;background:#888;align-items:start">`+names.map(n=>`<img style="width:100%" src="data:image/png;base64,${fs.readFileSync(D+n+'.png').toString('base64')}">`).join(''));await p.screenshot({path:D+out,fullPage:true});await p.close();}
for(const [th,W] of [['light',1280],['dark',390]]){
 const p=await b.newPage(); p.on('pageerror',e=>console.log('ERR',e.message)); await p.setViewport({width:W,height:900}); await p.emulateMediaFeatures([{name:'prefers-color-scheme',value:th}]);
 await p.goto('file:///home/user/sciencebook/docs/sgeo-2.html'); await new Promise(r=>setTimeout(r,900));
 const set=(id,v)=>p.evaluate((id,v)=>{const e=document.getElementById(id);e.value=v;e.dispatchEvent(new Event('input'))},id,v);
 const click=(s,t)=>p.evaluate((s,t)=>[...document.querySelectorAll(`figure[data-sim=${s}] button`)].find(x=>x.textContent===t).click(),s,t);
 const read=s=>p.evaluate(s=>document.querySelector(`figure[data-sim=${s}] .sim-readouts`).innerText.replace(/\s+/g,' '),s);
 let N=[];const shot=async(s,n)=>{const e=await p.$(`figure[data-sim=${s}] canvas`);await e.screenshot({path:D+th+n+'.png'});N.push(th+n)};
 const ST=[['base',[]],['e-16',[['e',-16]]],['e-14',[['e',-14]]],['thr',['옆에서 민다']],['nor',['늘어난다']],['l.9',[['l',.9]]],['fs',['젖은 장석']],['ol',['마른 감람석']],['hot',[['g',40],['e',-17]]],['cold',[['g',15],['e',-12],'옆에서 민다']],['colds',[['g',15],['e',-12],['l',0],'옆에서 민다','마른 감람석']],['l.95',[['l',.95],'젖은 장석']],['g32',[['g',32]]]];
 for(const [n,ops] of ST){await click(E,'기준값으로');for(const o of ops) typeof o==='string'?await click(E,o):await set(E+'-'+o[0],o[1]);if(W>1000)console.log(n,await read(E));await shot(E,'E'+n);}
 await sheet(N,`simE-${th}.png`,W>1000?3:5,1500);N=[];
 for(const [n,T,d,s] of [['a',1200,3,1],['b',1200,2,1.4479],['c',1300,3,0],['d',800,1,-1],['e',1400,4,3],['f',1200,3,.2535]]){await set(M+'-T',T);await set(M+'-d',d);await set(M+'-s',s);if(W>1000)console.log(n,await read(M));await shot(M,'M'+n);}
 await sheet(N,`simM-${th}.png`,3,1500);
 await p.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true));
 console.log(await p.evaluate(()=>document.documentElement.scrollWidth+' / '+innerWidth));
 const ids=await p.$$eval('figure[id^=fig-sgeo-2]',f=>f.map(x=>x.id)); 
 if(W<1000){N=[];for(const id of ids){const e=await p.$('#'+id+' .fig-art')||await p.$('#'+id);await e.screenshot({path:D+'n-'+id+'.png'});N.push('n-'+id)}
 console.log(ids.join(' '));for(let i=0;i<3;i++)await sheet(N.slice(i*7,i*7+7),`narrow${i}.png`,4,1560);}
 await p.close();
}
await b.close();
