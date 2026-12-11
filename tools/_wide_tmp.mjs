import puppeteer from 'puppeteer'; import fs from 'fs';
const b=await puppeteer.launch({executablePath: fs.existsSync('/opt/pw-browsers/chromium')?'/opt/pw-browsers/chromium':'/opt/pw-browsers/chromium-1194/chrome-linux/chrome',args:['--no-sandbox']});
const p=await b.newPage(); await p.setViewport({width:390,height:800});
await p.goto('file:///home/user/sciencebook/docs/qmech-5.html'); await new Promise(r=>setTimeout(r,1500));
const r=await p.evaluate(()=>[...document.querySelectorAll('.katex')].map(e=>[Math.round(e.getBoundingClientRect().width),e.textContent.slice(0,100)]).filter(x=>x[0]>340).sort((a,b)=>b[0]-a[0]).slice(0,15));
console.log(JSON.stringify(r,null,1)); await b.close();
