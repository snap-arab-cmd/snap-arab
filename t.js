const puppeteer=require('puppeteer');
(async()=>{
 const b=await puppeteer.launch({args:['--no-sandbox']});
 const p=await b.newPage();
 await p.setViewport({width:390,height:844,deviceScaleFactor:2});
 const errs=[];p.on('pageerror',e=>errs.push(String(e)));
 await p.goto('http://localhost:8099/index.html',{waitUntil:'networkidle2',timeout:60000});
 await new Promise(r=>setTimeout(r,6000));
 const info=await p.evaluate(()=>{
   const out={};
   out.rankFn=typeof rankInfo;
   out.samples=[0,100,130,800,1099,1100,250000].map(v=>{const r=rankInfo(v);return [v,r.n,r.title,r.need]});
   out.hasBar=!!document.querySelector('.prog,.progfill');
   out.body=document.body.innerText.slice(0,200);
   return out;
 });
 console.log(JSON.stringify(info,null,1));
 console.log('errors',errs.slice(0,3));
 await p.screenshot({path:'/downloads/ranks-local.png'});
 await b.close();
})();
