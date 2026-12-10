// Screenshots of Alpwise sales (the sales CRM) for the portfolio (public/sales/*.webp). LOCAL ONLY, with invented data.
// Dimensioni: scrivania 1600x1000 a 2.7x (4320x2700: il gestionale a 1080 di larghezza taglia le tabelle) e telefono 390x844 a 4x (1560x3376).
// Needs the CRM repo (sky_crm) cloned somewhere, with its local database and dev server:
//   npm install && npm run db:start   (Supabase locale su 563xx; se Studio non parte: npx supabase start -x imgproxy,vector,logflare,edge-runtime,studio)
//   .env.development.local che punta al database locale (npx supabase status -o env), poi npm run dev   (porta 3300)
//   dati inventati (catalogo di 10 offerte generiche, 8 chiamate, 6 trattative, 5 contratti, 3 appuntamenti, 1 proposta, 2 note) inseriti via SQL nel container supabase_db_sky_crm (docker exec -i ... psql -U postgres): non versionati; il SQL usato sta in /tmp/claude-1000/s/557280831449/scratchpad/work/demo.sql
// Accesso come admin del seed (admin@crm.test, password in cima a supabase/seed.sql del repo CRM, passata con SALES_PASSWORD).
// Paths to playwright and sharp point at ../alpwise-book (sibling repo)/node_modules.
// Run from alpwise-portfolio: SALES_PASSWORD=... node scripts/sales-shots.mjs [outdir]
import { chromium } from '../../alpwise-book/node_modules/@playwright/test/index.mjs';
import { createRequire } from 'node:module'; const sharp = createRequire(import.meta.url)('../../alpwise-book/node_modules/sharp/dist/index.cjs');
import { launchEnv, WEBP, prepare, fakePhones } from './shot-helpers.mjs';
const APP = 'http://localhost:3300', OUT = process.argv[2] ?? 'public/sales', SCALE = 4, DESK = [1600, 1000, 4320 / 1600];
const EMAIL = 'admin@crm.test', PASSWORD = process.env.SALES_PASSWORD;
if (!PASSWORD) throw new Error('SALES_PASSWORD missing (see supabase/seed.sql of the CRM repo)');
const b = await chromium.launch({ env: launchEnv });
async function ctx(w, h, f = SCALE) { return (await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: f, locale: 'it-IT', timezoneId: 'Europe/Rome' })).newPage(); }
async function login(p) {
  await p.goto(APP + '/login'); await p.fill('input[name=email]', EMAIL); await p.fill('input[name=password]', PASSWORD);
  await p.waitForTimeout(1500); await p.click('button[type=submit]'); await p.waitForURL((u) => !u.pathname.startsWith('/login'), { timeout: 60000 });
}
async function save(p, name) {
  await fakePhones(p); // niente numeri che sembrano veri
  // Il prodotto si chiama Alpwise sales: nel gestionale accanto al lettering c'è CRM.
  await p.evaluate(() => {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) if (/^\s*CRM\s*$/.test(n.nodeValue)) n.nodeValue = 'SALES';
  });
  const r = await prepare(p); // niente overlay, focus o hover; niente righe tagliate a metà dal bordo
  const png = await p.screenshot({ animations: 'disabled' });
  await sharp(png).webp(WEBP).toFile(`${OUT}/${name}.webp`); console.log(name, r.hidden.length ? `(nascosto al bordo: ${r.hidden.join(' | ')})` : '');
}
async function go(p, u) { await p.goto(APP + u, { waitUntil: 'load' }); await p.waitForLoadState('networkidle').catch(() => {}); await p.waitForTimeout(1500); }
const href = async (p, sel) => p.locator(sel).first().getAttribute('href');

const p = await ctx(...DESK); await login(p);
await go(p, '/chiamate'); await save(p, 'chiamate');
await go(p, '/trattative'); await save(p, 'trattative');
// trattativa: quella di Giulia Ferraris (due offerte + luce, proposta già inviata, «Crea contratto»)
await go(p, '/trattative');
const dealHref = await p.locator('a[href^="/trattative/"]', { hasText: 'Giulia Ferraris' }).first().getAttribute('href');
await go(p, dealHref); await save(p, 'trattativa');
const propHref = await href(p, 'a[href^="/proposte/"]:not([href*="nuova"]):not([href*="pdf"])');
console.log('proposta', propHref);
await go(p, '/offerte');
// catalogo: Mobile › Solo SIM › Mobile Prospect, con un'offerta già messa nella proposta
await p.locator('button', { hasText: /^Mobile/ }).first().click(); await p.locator('button', { hasText: 'Solo SIM' }).first().click();
await p.locator('button', { hasText: 'Mobile Prospect' }).first().click(); await p.waitForTimeout(500);
await p.getByRole('button', { name: /Aggiungi alla proposta/ }).first().click(); await p.waitForTimeout(500);
await save(p, 'offerte');
await go(p, propHref); await save(p, 'proposta');
await go(p, '/contratti'); await save(p, 'contratti');
const cHref = await p.locator('a[href^="/contratti/"]', { hasText: 'Marina Colombi' }).first().getAttribute('href').catch(() => null);
console.log('contratto', cHref);
if (cHref) { await go(p, cHref); await save(p, 'contratto'); }
await go(p, '/appuntamenti'); await save(p, 'appuntamenti');
await go(p, '/documentazione'); await save(p, 'documentazione');
// telefono
const m = await ctx(390, 844); await login(m);
await go(m, '/trattative'); await save(m, 'm-trattative');
await go(m, propHref); await save(m, 'm-proposta');
await b.close();
