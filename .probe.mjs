import fs0 from 'node:fs'; import path from 'node:path'; import puppeteer from '/home/user/sciencebook/tools/node_modules/puppeteer/lib/esm/puppeteer/puppeteer.js';
const b = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || (fs0.existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : '/opt/pw-browsers/chromium-1194/chrome-linux/chrome'), args: ['--no-sandbox'] });
const p = await b.newPage();
await p.setViewport({ width: 1280, height: 900 });
await p.goto('file://' + path.resolve(process.argv[2]), { waitUntil: 'load' });
await new Promise(r=>setTimeout(r,1000));
const out = await p.evaluate(() => {
  const f = document.querySelector('figure.sim[data-sim=mj-thymic-selection-window]');
  const r = f.getBoundingClientRect();
  return [...f.children].map(c => ({tag:c.tagName, cls:c.className, top:Math.round(c.getBoundingClientRect().top-r.top), h:Math.round(c.getBoundingClientRect().height), pos:getComputedStyle(c).position}));
});
console.log(JSON.stringify(out,null,1));
await b.close();
