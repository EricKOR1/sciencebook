import fs0 from 'node:fs';
import puppeteer from 'puppeteer';
const [,,simName, outPrefix, theme, width] = process.argv;
const b = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || (fs0.existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : '/opt/pw-browsers/chromium-1194/chrome-linux/chrome'), args:['--no-sandbox'] });
const p = await b.newPage();
const errs=[];
p.on('pageerror', e=>errs.push('pageerror: '+e.message));
p.on('console', m=>{ if(m.type()==='error'||m.type()==='warning') errs.push(m.type()+': '+m.text()); });
await p.setViewport({ width: +width, height: 1000 });
await p.emulateMediaFeatures([{name:'prefers-color-scheme', value: theme}]);
await p.goto('file:///home/user/sciencebook/docs/evol-3.html', {waitUntil:'load'});
await new Promise(r=>setTimeout(r,600));
const sel = `figure.sim[data-sim="${simName}"]`;
const info = await p.evaluate((sel)=>{
  const f=document.querySelector(sel); if(!f) return null;
  return {
    sliders:[...f.querySelectorAll('input[type=range]')].map(i=>({id:i.id,min:i.min,max:i.max,step:i.step,value:i.value})),
    buttons:[...f.querySelectorAll('button')].map(b=>b.textContent.trim()),
    readouts:[...f.querySelectorAll('.sim-readout, .sim-readouts *')].map(e=>e.textContent.trim()).filter(Boolean).slice(0,12),
  };
}, sel);
console.log(JSON.stringify(info,null,1));
async function setSlider(id,val){
  await p.evaluate((id,val)=>{const i=document.getElementById(id); i.value=val; i.dispatchEvent(new Event('input',{bubbles:true}));},id,val);
  await new Promise(r=>setTimeout(r,250));
}
async function shot(name){
  const el=await p.$(sel); await el.screenshot({path: outPrefix+'-'+name+'.png'});
}
await shot('default');
// readouts after default
const ro0 = await p.evaluate((sel)=>[...document.querySelectorAll(sel+' .sim-readouts')].map(e=>e.textContent.trim()), sel);
console.log('READOUT default:', JSON.stringify(ro0));
// each slider to min and max, one at a time (others default)
for(const s of info.sliders){
  for(const v of [s.min, s.max]){
    await setSlider(s.id, v);
    const ro = await p.evaluate((sel)=>[...document.querySelectorAll(sel+' .sim-readouts')].map(e=>e.textContent.trim()), sel);
    console.log('SLIDER',s.id,'=',v,'->',JSON.stringify(ro).slice(0,300));
    await shot(s.id.replace(/^.*bench-/,'')+'-'+(v===s.min?'min':'max'));
  }
  await setSlider(s.id, s.value);
}
// all sliders to max simultaneously
for(const s of info.sliders) await setSlider(s.id, s.max);
await shot('allmax');
console.log('ALLMAX', JSON.stringify(await p.evaluate((sel)=>[...document.querySelectorAll(sel+' .sim-readouts')].map(e=>e.textContent.trim()), sel)).slice(0,400));
for(const s of info.sliders) await setSlider(s.id, s.min);
await shot('allmin');
console.log('ALLMIN', JSON.stringify(await p.evaluate((sel)=>[...document.querySelectorAll(sel+' .sim-readouts')].map(e=>e.textContent.trim()), sel)).slice(0,400));
for(const s of info.sliders) await setSlider(s.id, s.value);
// buttons
for(let i=0;i<info.buttons.length;i++){
  for(let k=0;k<4;k++){
    const txt = await p.evaluate((sel,i)=>{const bs=[...document.querySelectorAll(sel+' button')]; bs[i].click(); return bs[i].textContent.trim();}, sel, i);
    await new Promise(r=>setTimeout(r,250));
    const ro = await p.evaluate((sel)=>[...document.querySelectorAll(sel+' .sim-readouts')].map(e=>e.textContent.trim()), sel);
    console.log('BTN',i,'click',k,'label='+txt,'->',JSON.stringify(ro).slice(0,260));
  }
  await shot('btn'+i);
}
console.log('ERRORS:', errs.length?errs.join(' | '):'없음');
await b.close();
