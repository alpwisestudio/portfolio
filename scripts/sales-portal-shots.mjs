// Portal of the payer for Alpwise sales (public/sales/portale.webp, m-portale.webp). See sales-shots.mjs.
import { chromium } from '../../alpwise-book/node_modules/@playwright/test/index.mjs';
import { createRequire } from 'node:module'; const sharp = createRequire(import.meta.url)('../../alpwise-book/node_modules/sharp/dist/index.cjs');
import { launchEnv, WEBP, prepare, fakePhones } from './shot-helpers.mjs';
const APP='http://localhost:3200', MP='http://127.0.0.1:55324'; // Mailpit di quota: il link di accesso arriva qui
const OUT=process.argv[2]??'public/sales';
const b=await chromium.launch({env:launchEnv});
for (const [name,w,h] of [['portale',1080,675],['m-portale',390,844]]) {
  const p=await (await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:4,locale:'it-IT',timezoneId:'Europe/Rome'})).newPage();
  await fetch(MP+'/api/v1/messages',{method:'DELETE'});
  await p.goto(APP+'/entra'); await p.fill('input[type=email]','laura.neri@famiglia.test'); await p.waitForTimeout(5000);
  await p.click('button[type=submit]');
  let msg; for (let i=0;i<30&&!msg;i++){ await p.waitForTimeout(500); const list=await (await fetch(MP+'/api/v1/messages')).json(); if(list.messages?.[0]) msg=await (await fetch(MP+'/api/v1/message/'+list.messages[0].ID)).json(); }
  const link=(msg.Text.match(/https?:\/\/\S+/)||[])[0];
  await p.goto(link,{waitUntil:'load'}); await p.waitForTimeout(3000); console.log(p.url());
  await p.evaluate(()=>{document.querySelectorAll('.q-logo-product').forEach(e=>e.textContent='SALES')});
  await fakePhones(p);
  const r=await prepare(p);
  // Sulla scrivania il nome del secondo figlio resterebbe solo in fondo, senza le sue quote: via anche lui.
  if (w>500) await p.getByText('Matteo Bianchi',{exact:true}).first().evaluate(e=>{e.style.visibility='hidden'});
  await sharp(await p.screenshot({animations:'disabled'})).webp(WEBP).toFile(`${OUT}/${name}.webp`);
  console.log(name, r.hidden.length?`(nascosto al bordo: ${r.hidden.join(' | ')})`:'');
  await fetch(MP+'/api/v1/messages',{method:'DELETE'});
}
await b.close();
