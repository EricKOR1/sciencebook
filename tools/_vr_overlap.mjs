import fs0 from 'node:fs';
import puppeteer from 'puppeteer';
const b = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || (fs0.existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : '/opt/pw-browsers/chromium-1194/chrome-linux/chrome'), args: ['--no-sandbox'] });
const p = await b.newPage();
await p.setViewport({ width: 1280, height: 900 });
await p.goto('file:///home/user/sciencebook/docs/evol-3.html', { waitUntil: 'load' });
await p.evaluate(() => document.querySelectorAll('details').forEach(d=>d.open=true));
const out = await p.evaluate(()=>{
  const res=[];
  for(const fig of document.querySelectorAll('figure.fig')){
    const svg=fig.querySelector('svg'); if(!svg) continue;
    const vb=svg.viewBox.baseVal;
    const T=[...svg.querySelectorAll('text')].map(t=>{const b=t.getBBox();return {s:t.textContent.replace(/\s+/g,' ').slice(0,30),x:b.x,y:b.y,w:b.width,h:b.height,rot:!!t.getAttribute('transform')};});
    const bad=[];
    for(let i=0;i<T.length;i++){
      const a=T[i];
      if(!a.rot && (a.x< -1 || a.y< -1 || a.x+a.w>vb.width+1 || a.y+a.h>vb.height+1)) bad.push('밖으로: "'+a.s+'" ['+a.x.toFixed(0)+','+a.y.toFixed(0)+','+(a.x+a.w).toFixed(0)+','+(a.y+a.h).toFixed(0)+'] vb '+vb.width+'x'+vb.height);
      for(let j=i+1;j<T.length;j++){
        const c=T[j]; if(a.rot||c.rot) continue;
        const ox=Math.min(a.x+a.w,c.x+c.w)-Math.max(a.x,c.x);
        const oy=Math.min(a.y+a.h,c.y+c.h)-Math.max(a.y,c.y);
        if(ox>1.5&&oy>3) bad.push('글자겹침: "'+a.s+'" x "'+c.s+'" ('+ox.toFixed(1)+'x'+oy.toFixed(1)+')');
      }
    }
    res.push([fig.id, bad]);
  }
  return res;
});
for(const [id,bad] of out){ if(bad.length){console.log('== '+id); bad.forEach(x=>console.log('   '+x));} }
console.log('검사 그림 수', out.length);
await b.close();
