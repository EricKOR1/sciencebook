import fs0 from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer';
const OUT='/tmp/claude-0/s/781983695218/scratchpad/vr-evol-5';
const b = await puppeteer.launch({ executablePath: fs0.existsSync('/opt/pw-browsers/chromium')?'/opt/pw-browsers/chromium':'/opt/pw-browsers/chromium-1194/chrome-linux/chrome', args:['--no-sandbox'] });
const p = await b.newPage();
const errs=[]; p.on('console',m=>{if(m.type()==='error')errs.push(m.text())}); p.on('pageerror',e=>errs.push(String(e)));
await p.setViewport({width:1280,height:1000,deviceScaleFactor:1});
await p.emulateMediaFeatures([{name:'prefers-color-scheme',value:'light'}]);
await p.goto('file:///home/user/sciencebook/docs/evol-5.html',{waitUntil:'load'});
await new Promise(r=>setTimeout(r,1500));
const info = await p.$$eval('figure.sim',fs=>fs.map(f=>({sim:f.dataset.sim,mounted:!!f.dataset.mounted,
  btns:[...f.querySelectorAll('button')].map(x=>x.textContent),
  sliders:[...f.querySelectorAll('input[type=range]')].map(x=>({id:x.id,min:x.min,max:x.max,step:x.step,val:x.value})),
  readouts:[...f.querySelectorAll('.sim-readouts span, [class*=readout] span')].map(x=>x.textContent)})));
console.log(JSON.stringify(info,null,1));
const ro = await p.$$eval('figure.sim',fs=>fs.map(f=>f.querySelector('p, div')&&[...f.querySelectorAll('b')].map(x=>x.previousSibling?.textContent+x.textContent)));
console.log('READOUTS',JSON.stringify(ro));
for(const name of ['mj-hybrid-zone-cline','mj-dm-snowball']){
  const el = await p.$(`figure.sim[data-sim="${name}"]`);
  await el.scrollIntoView(); await new Promise(r=>setTimeout(r,500));
  await el.screenshot({path:path.join(OUT,name+'-init.png')});
}
console.log('ERRS',errs.join('\n')||'none');
await b.close();
