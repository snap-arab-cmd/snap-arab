const p=require('puppeteer-core');
(async()=>{
 const b=await p.launch({executablePath:'/opt/google/chrome/chrome',args:['--no-sandbox']});
 const pg=await b.newPage();
 await pg.setViewport({width:390,height:844,deviceScaleFactor:2});
 const errs=[];pg.on('pageerror',e=>errs.push(String(e)));
 await pg.goto('http://localhost:8099/index.html',{waitUntil:'networkidle2',timeout:60000});
 await new Promise(r=>setTimeout(r,7000));
 const s1=await pg.evaluate(()=>{const s=document.querySelector('#setBtn'); if(s)s.click(); return !!s;});
 await new Promise(r=>setTimeout(r,900));
 const s2=await pg.evaluate(()=>{const b=document.querySelector('#pmPz'); if(!b)return 'NO_PZ_BTN'; b.click(); return 'clicked';});
 await new Promise(r=>setTimeout(r,1500));
 const info=await pg.evaluate(()=>{const pz=document.querySelector('#pz'); return {open:!!(pz&&pz.classList.contains('on')), cols:document.querySelectorAll('#pzCols .pzsw').length, frames:document.querySelectorAll('#pzFrames .pzav').length};});
 console.log(JSON.stringify({s1,s2,info,errs:errs.slice(0,3)}));
 await pg.screenshot({path:'/downloads/pz-local.png'});
 await b.close();
})();
