const p=require('puppeteer-core');
(async()=>{
 const b=await p.launch({executablePath:process.env.CHROME,args:['--no-sandbox']});
 const pg=await b.newPage();
 await pg.setViewport({width:390,height:844,deviceScaleFactor:2});
 const errs=[];pg.on('pageerror',e=>errs.push(String(e)));
 await pg.goto('http://localhost:8099/index.html',{waitUntil:'networkidle2',timeout:60000});
 await new Promise(r=>setTimeout(r,7000));
 const info=await pg.evaluate(()=>({
  rankFn:typeof rankInfo,
  samples:[0,100,130,800,1099,1100,250000].map(v=>{const r=rankInfo(v);return [v,r.n,r.title,r.need]}),
  boot:document.body.innerText.slice(0,160)
 }));
 console.log(JSON.stringify(info));
 console.log('errors',errs.slice(0,3));
 await pg.screenshot({path:'/downloads/ranks-local.png'});
 await b.close();
})();
