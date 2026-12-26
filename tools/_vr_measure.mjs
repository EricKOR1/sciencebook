import fs0 from 'node:fs';
import puppeteer from 'puppeteer';
const b = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || (fs0.existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : '/opt/pw-browsers/chromium-1194/chrome-linux/chrome'), args: ['--no-sandbox'] });
const p = await b.newPage();
await p.setViewport({ width: 1280, height: 900 });
await p.goto('file:///home/user/sciencebook/docs/evol-3.html', { waitUntil: 'load' });
await p.evaluate(() => document.querySelectorAll('details').forEach(d=>d.open=true));
const ids = process.argv.slice(2);
const res = await p.evaluate((ids)=>{
  const out=[];
  for(const id of ids){
    const fig=document.querySelector('#fig-'+id);
    if(!fig){out.push([id,'없음']);continue;}
    const svg=fig.querySelector('svg');
    const vb=svg.viewBox.baseVal;
    const items=[];
    for(const t of svg.querySelectorAll('text')){
      const bb=t.getBBox();
      items.push({s:t.textContent.slice(0,28), x:+bb.x.toFixed(1), y:+bb.y.toFixed(1), w:+bb.width.toFixed(1), h:+bb.height.toFixed(1)});
    }
    out.push([id,{vb:[vb.width,vb.height],items}]);
  }
  return out;
},ids);
console.log(JSON.stringify(res,null,1));
await b.close();
