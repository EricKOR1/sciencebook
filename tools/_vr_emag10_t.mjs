import puppeteer from 'puppeteer';
const D=process.argv[2];
const b=await puppeteer.launch({executablePath:'/opt/pw-browsers/chromium-1194/chrome-linux/chrome',args:['--no-sandbox']}).catch(async()=>puppeteer.launch({executablePath:'/opt/pw-browsers/chromium',args:['--no-sandbox']}));
const p=await b.newPage(); await p.setViewport({width:1280,height:1000});
const errs=[]; p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file:///home/user/sciencebook/docs/emag-10.html',{waitUntil:'load'});
await new Promise(r=>setTimeout(r,1500));
const S1='figure.sim[data-sim=mj-uniform-charge-frames]', S2='figure.sim[data-sim=mj-field-boost-invariants]';
async function setSlider(sel,id,v){await p.evaluate((sel,id,v)=>{const i=document.querySelector(sel+' input#'+id)||document.getElementById(id);i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}));},sel,id,v);}
async function ro(sel){return p.evaluate(s=>[...document.querySelector(s).querySelectorAll('.sim-readouts > *, .readouts > *')].map(e=>e.textContent),sel);}
async function click(sel,txt){await p.evaluate((s,t)=>{const bt=[...document.querySelector(s).querySelectorAll('button')].find(b=>b.textContent.trim().startsWith(t));bt.click();},sel,txt);await new Promise(r=>setTimeout(r,200));}
async function shot(sel,f){const e=await p.$(sel);await e.scrollIntoView();await new Promise(r=>setTimeout(r,300));await e.screenshot({path:D+'/'+f});}
console.log(await p.evaluate(s=>document.querySelector(s).innerHTML.match(/id="[^"]*"/g),S1));
for (const v of [0,0.99]){await setSlider(S1,'mj-uniform-charge-frames-beta',v);console.log(v,await ro(S1));await shot(S1,'u'+v+'.png');}
await click(S1,'전하 부호');await shot(S1,'u-neg.png');
await setSlider(S1,'mj-uniform-charge-frames-beta',0.8);
await click(S1,'지나가는');await click(S1,'멈춤');await click(S1,'한 걸음');console.log(await ro(S1));await shot(S1,'u-pulse.png');
await click(S2,'예제 7');console.log('ex7',await ro(S2));
await click(S2,'예제 8');console.log('ex8',await ro(S2), await p.evaluate(s=>[...document.querySelector(s).querySelectorAll('button')].map(b=>b.textContent+':'+b.disabled).join(' | '),S2));
await click(S2,'E′ ∥ B′');console.log('par',await ro(S2));await shot(S2,'b-par.png');
await click(S2,'교차장 E < cB');await click(S2,'자기장만');console.log('mag',await ro(S2));
await click(S2,'교차장 E > cB');console.log(await p.evaluate(s=>[...document.querySelector(s).querySelectorAll('button')].map(b=>b.textContent+':'+b.disabled).join(' | '),S2));await click(S2,'전기장만');console.log('el',await ro(S2));await shot(S2,'b-el.png');
console.log('errs',errs);await b.close();
