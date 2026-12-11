const p=require('puppeteer-core');
(async()=>{
 const b=await p.launch({executablePath:'/opt/google/chrome/chrome',args:['--no-sandbox']});
 const pg=await b.newPage();
 await pg.setViewport({width:390,height:844,deviceScaleFactor:2});
 const errs=[];pg.on('pageerror',e=>errs.push(String(e)));
 await pg.goto('http://localhost:8099/index.html',{waitUntil:'networkidle2',timeout:60000});
 await new Promise(r=>setTimeout(r,7000));
 const info=await pg.evaluate(()=>{
   const tab=[...document.querySelectorAll('#tabbar button')].find(b=>b.dataset.view==='rooms'); if(tab)tab.click();
   return {cards:document.querySelectorAll('#rl .card').length, first:(document.querySelector('#rl .card')||{}).innerText||'', btns:[...document.querySelectorAll('#rl .go')].map(b=>b.textContent.trim())};
 });
 console.log(JSON.stringify({info,errs:errs.slice(0,3)}));
 await pg.screenshot({path:'/downloads/rooms-cards.png'});
 await b.close();
})();
