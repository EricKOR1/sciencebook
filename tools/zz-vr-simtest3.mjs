import path from 'node:path'; import puppeteer from 'puppeteer';
const OUT='/tmp/claude-0/s/781983695218/scratchpad/vr-evol-5';
const b=await puppeteer.launch({executablePath:'/opt/pw-browsers/chromium',args:['--no-sandbox']});
const p=await b.newPage();
await p.setViewport({width:1280,height:1000});
await p.emulateMediaFeatures([{name:'prefers-color-scheme',value:'light'}]);
await p.goto('file:///home/user/sciencebook/docs/evol-5.html',{waitUntil:'load'});
await new Promise(r=>setTimeout(r,1500));
for(const sim of ['mj-hybrid-zone-cline','mj-dm-snowball']){
  const el=await p.$(`figure.sim[data-sim="${sim}"] canvas`);
  await el.scrollIntoView(); await new Promise(r=>setTimeout(r,300));
  await el.screenshot({path:path.join(OUT,'cv-'+sim+'.png')});
  console.log(sim, await p.$eval(`figure.sim[data-sim="${sim}"] canvas`,c=>c.width+'x'+c.height+' css '+c.clientWidth+'x'+c.clientHeight));
}
await b.close();
