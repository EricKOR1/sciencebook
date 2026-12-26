import path from 'node:path'; import puppeteer from 'puppeteer';
const OUT='/tmp/claude-0/s/781983695218/scratchpad/vr-evol-5';
const b=await puppeteer.launch({executablePath:'/opt/pw-browsers/chromium',args:['--no-sandbox']});
const p=await b.newPage();
const SET=async(sim,id,v)=>{await p.evaluate((sim,id,v)=>{const i=document.querySelector(`figure.sim[data-sim="${sim}"] #${id}`);i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}));},sim,id,v);await new Promise(r=>setTimeout(r,120));};
const SHOT=async(sim,tag)=>{const el=await p.$(`figure.sim[data-sim="${sim}"] canvas`);await el.scrollIntoView();await new Promise(r=>setTimeout(r,250));await el.screenshot({path:path.join(OUT,'cv-'+sim+'-'+tag+'.png')});};
const CLICK=async(sim,label)=>{await p.evaluate((sim,label)=>{[...document.querySelectorAll(`figure.sim[data-sim="${sim}"] button`)].find(x=>x.textContent===label).click();},sim,label);await new Promise(r=>setTimeout(r,250));};
for (const [w,theme,tag] of [[1280,'light','L'],[390,'dark','D']]) {
  await p.setViewport({width:w,height:1000});
  await p.emulateMediaFeatures([{name:'prefers-color-scheme',value:theme}]);
  await p.goto('file:///home/user/sciencebook/docs/evol-5.html',{waitUntil:'load'});
  await new Promise(r=>setTimeout(r,1500));
  const C='mj-hybrid-zone-cline', D='mj-dm-snowball';
  await SHOT(C,tag+'-init'); await SHOT(D,tag+'-init');
  for(const [id,v] of [['mj-hzc-sig','5'],['mj-hzc-s','-0.301'],['mj-hzc-t','4.301'],['mj-hzc-n','20']]) await SET(C,id,v);
  await SHOT(C,tag+'-max');
  await SET(D,'mj-dms-b','1'); await SET(D,'mj-dms-k','500'); await SHOT(D,tag+'-bias1');
  await CLICK(D,'처음으로'); await SET(D,'mj-dms-p','-2'); await SET(D,'mj-dms-k','500'); await CLICK(D,'3차 상호작용 넣기'); await SHOT(D,tag+'-p3');
}
await b.close();
