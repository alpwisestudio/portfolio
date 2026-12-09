// Portal of the payer for Alpwise sales (public/sales/portale.webp, m-portale.webp). See sales-shots.mjs.
import { chromium } from '../../alpwise-book/node_modules/@playwright/test/index.mjs';
import { createRequire } from 'node:module'; const sharp = createRequire(import.meta.url)('../../alpwise-book/node_modules/sharp/dist/index.cjs');
const APP='http://localhost:3200', MP='http://127.0.0.1:55324';
const b=await chromium.launch();
for (const [name,w,h] of [['portale',1080,675],['m-portale',390,844]]) {
  const p=await (await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:3,locale:'it-IT'})).newPage();
  await p.goto(APP+'/entra'); await p.fill('input[type=email]','laura.neri@famiglia.test'); await p.waitForTimeout(5000);
  await p.click('button[type=submit]'); await p.waitForTimeout(3000);
  const list=await (await fetch(MP+'/api/v1/messages')).json();
  const id=list.messages[0].ID; const msg=await (await fetch(MP+'/api/v1/message/'+id)).json();
  const link=(msg.Text.match(/https?:\/\/\S+/)||[])[0]; console.log(link?.slice(0,60));
  await p.goto(link,{waitUntil:'load'}); await p.waitForTimeout(3000); console.log(p.url());
  await p.addStyleTag({content:'nextjs-portal{display:none!important}'});
  await p.evaluate(()=>{document.querySelectorAll('.q-logo-product').forEach(e=>e.textContent='SALES')});
  await p.waitForTimeout(500);
  await sharp(await p.screenshot({animations:'disabled'})).webp({quality:90}).toFile(`${process.argv[2]??'public/sales'}/${name}.webp`);
  await fetch(MP+'/api/v1/messages',{method:'DELETE'});
}
await b.close();
