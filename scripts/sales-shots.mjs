// Screenshots of Alpwise sales for /sales and /case-study (public/sales/*.webp). LOCAL ONLY, with invented data.
// Dimensioni: scrivania 1080x675 e telefono 390x844, tutte e due a 4x (4320x2700 e 1560x3376). Needs quota running locally (npm run db:start, npm run dev on :3200) and the demo school: call the RPC admin_reset_demo_school as admin@alpwise.test.
// Paths to playwright and sharp point at ../alpwise-book (sibling repo)/node_modules. The logo text QUOTA is swapped for SALES (the product's new name).
// Run from alpwise-portfolio: node scripts/sales-shots.mjs && node scripts/sales-portal-shots.mjs
import { chromium } from '../../alpwise-book/node_modules/@playwright/test/index.mjs';
import { createRequire } from 'node:module'; const sharp = createRequire(import.meta.url)('../../alpwise-book/node_modules/sharp/dist/index.cjs');
import { launchEnv, WEBP, prepare, fakePhones } from './shot-helpers.mjs';
const APP='http://localhost:3200', OUT=process.argv[2]??'public/sales', SCALE=4;
const b=await chromium.launch({env:launchEnv});
async function ctx(w,h){ return (await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:SCALE,locale:'it-IT',timezoneId:'Europe/Rome'})).newPage(); }
async function login(p,email){ await p.goto(APP+'/accedi'); await p.fill('input[name=email]',email); await p.fill('input[name=password]','password123'); await p.waitForTimeout(5000); await p.click('button[type=submit]'); await p.waitForURL(/admin|gestione|portale/,{timeout:60000}); }
async function save(p,name){
  // Il prodotto si chiamerà Alpwise sales: il nome nel logo è quello nuovo.
  await p.evaluate(()=>{document.querySelectorAll('.q-logo-product').forEach(e=>e.textContent='SALES');document.querySelectorAll('.q-logo').forEach(e=>e.setAttribute('aria-label','Alpwise sales'));});
  await fakePhones(p); // niente numeri che sembrano veri
  const r=await prepare(p); // niente overlay, focus o hover; niente righe tagliate a metà dal bordo
  const png=await p.screenshot({animations:'disabled'});
  await sharp(png).webp(WEBP).toFile(`${OUT}/${name}.webp`); console.log(name, r.hidden.length?`(nascosto al bordo: ${r.hidden.join(' | ')})`:'');
}
async function go(p,u){ await p.goto(APP+u,{waitUntil:'load'}); await p.waitForTimeout(1500); }

const p=await ctx(1080,675); await login(p,'admin@alpwise.test');
await go(p,'/gestione/demo'); await save(p,'chi-deve-cosa');
const href=await p.locator('a[href*="/quote/"]').first().getAttribute('href'); await go(p,href); await save(p,'quota');
await go(p,'/gestione/demo/persone'); await save(p,'persone');
await go(p,'/gestione/demo/iscrizioni'); await save(p,'iscrizioni');
await go(p,'/gestione/demo/corsi'); await save(p,'corsi');
await go(p,'/gestione/demo/iscrizioni/nuova');
const sel=p.locator('select'); const opts=async i=>await sel.nth(i).locator('option').evaluateAll(o=>o.map(x=>[x.value,x.textContent]));
console.log(await opts(0).then(o=>o.slice(0,4)), await opts(1));
await sel.nth(0).selectOption({index:3}); await sel.nth(1).selectOption({index:2}); await p.waitForTimeout(800);
console.log(await opts(2));
if ((await sel.count())>2) { await sel.nth(2).selectOption({index:1}).catch(()=>{}); }
await p.waitForTimeout(1500);
await p.locator('input[type=radio]').first().check(); // il piano di quota: mostra l'anteprima delle quote
await p.waitForTimeout(1500); await save(p,'nuova-iscrizione');
// telefono
const m=await ctx(390,844); await login(m,'admin@alpwise.test');
await go(m,'/gestione/demo'); await save(m,'m-chi-deve-cosa');
await b.close();
