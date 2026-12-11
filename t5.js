const p=require('puppeteer-core');
(async()=>{
 const b=await p.launch({executablePath:'/opt/google/chrome/chrome',args:['--no-sandbox']});
 const pg=await b.newPage();
 await pg.setViewport({width:390,height:844,deviceScaleFactor:2});
 await pg.goto('http://localhost:8099/index.html',{waitUntil:'networkidle2',timeout:60000});
 await new Promise(r=>setTimeout(r,9000));
 const info=await pg.evaluate(()=>({
   app:document.querySelector('#app')?.className,
   rl:(document.querySelector('#rl')||{}).innerHTML?.slice(0,200),
   cards:document.querySelectorAll('#rl .card').length,
   tabs:[...document.querySelectorAll('#tabbar button')].map(b=>b.dataset.view)
 }));
 console.log(JSON.stringify(info));
 await b.close();
})();
