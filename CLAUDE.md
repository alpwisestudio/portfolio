# Alpwise Studio — portfolio

Sito dello studio Alpwise Studio (Gallarate, VA): siti vetrina, software su misura, AI e automazioni per PMI.
Stack: Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS 3.

## Design system: regole obbligatorie

Le regole del design system sono in `design-system/`; token, classi `al-*`, componenti e preset Tailwind arrivano dal pacchetto `@alpwisestudio/ui` (repo `alpwisestudio/ui`, pubblico su npmjs.com). Leggi `design-system/README.md` prima di creare o modificare UI.

- **Valori**: ogni colore, font, spaziatura e gradiente viene dalle variabili CSS di `@alpwisestudio/ui/tokens.css`. Mai valori esadecimali o px inventati nei componenti: usa le variabili CSS o le classi Tailwind del preset (`bg-bg`, `text-ink-muted`, `border-line`, `bg-primary text-primary-fg`, `font-mono text-mono-label`…).
- **Componenti**: usa quelli di `@alpwisestudio/ui` (`import { Button, Hero, Navbar } from '@alpwisestudio/ui'`) prima di scriverne di nuovi. I componenti riusabili vanno aggiunti nel pacchetto; quelli solo del sito restano in `src/components/landing` con classi in `src/styles/landing.css` oppure Tailwind sui token.
- **Import CSS** (in `src/app/layout.tsx`, in quest'ordine): `@alpwisestudio/ui/styles.css` (font, token, componenti, movimento), `landing.css`, `movimento.css`, `home.css`, poi `globals.css` con le direttive Tailwind.
- **Movimento**: usa `Scene`, `Words` (e gli altri) da `@/components/motion` e i token `motion-*`. Tutto visibile a riposo, `prefers-reduced-motion` rispettato. I componenti con hook hanno `'use client'`.
- **Ritmo della home**: tutta sul nero Notte, senza sezioni con un fondo colorato. Vedi `design-system/README.md`.
- **Tema**: `data-theme="dark"` (Scuro, default) o `data-theme="light"` (Chiaro) su `<html>`. Ogni schermata va verificata in entrambi.
- **Colore**: nero Notte (`--night`, #06080B, fondo dello Scuro)/bianco + grigi freddi. Azzurro `primary` (`sky-700`) solo per azioni e stati attivi, e sopra l'azzurro il testo è **sempre bianco** (`on-primary`). In Chiaro i link usano `--link` (sky-700), mai `sky-500` come testo.
- **Tipografia**: due font da Fontshare, Clash Display per i titoli (`--font-display`, peso 400, mai bold) e Switzer per i testi (`--font-sans`), caricati in `layout.tsx`. Niente serif. Etichette (`Kicker`) peso 500, frase normale, senza barra finale. Numeri, orari e date con `tabular-nums`.
- **Forme**: angoli vivi (`rounded-none`); 2px solo su bottoni e campi. Niente ombre tranne modali, toast e menu.
- **Foto e vetro**: aperture e sezioni di respiro con foto a tutta larghezza (`al-photo` + `al-photo-img`, foto in `public/photos`, `photos` in `src/content/site.ts`), velo Notte e griglia; sopra, testo bianco e pannelli `Glass` con campi chiari, secondario `Button variant="glass"`. Uguali nei due temi.
- **Schermate dei prodotti** (le sezioni prodotto di home e Gestionali: Alpwise book e Alpwise quota): direttamente sul fondo della pagina, dentro il MacBook e l'iPhone resi con Blender (`Laptop` e `PhoneShot`), senza riquadro colorato, gradiente o griglia. Nessun altro motivo grafico (niente barre, blob, foto stock patinate). I render escono da `blender/devices.py`; il MacBook si apre con lo scroll solo nella home, altrove è aperto e fermo.
- **Logo**: il wordmark (`<Logo />` o `public/brand/wordmark-*.svg`); in navbar "Alpwise" senza "STUDIO" che, quando la barra si compatta, lascia il posto all'icona Snodo; nei formati piccoli, come la favicon, solo l'icona (`public/brand/icona-*.svg`), mai la A da sola. Nero su chiaro, bianco su scuro e sull'orizzonte. Mai azzurro.
- **Accessibilità**: WCAG 2.2 AA in entrambi i temi; focus visibile (`--focus`, 2px, offset 2px); stati sempre scritti a parole. Dettagli in `design-system/accessibility.md`.
- **Testi**: italiano, del tu, frasi brevi, maiuscola solo a inizio frase, niente punti esclamativi né emoji. Vedi `design-system/voice.md`. Clienti, numeri e citazioni devono essere reali: non inventarli.

## Struttura

```
design-system/   README, tokens.json, voice, accessibility (fonte di verità)
public/brand/    wordmark e icona Snodo, neri e bianchi (SVG)
public/photos/   foto del sito (lago, sentiero, quaderno, consulenza, nebbia, ponte e terrazze generati con Figma AI per le hero di Siti e Gestionali)
public/video/    video dell'apertura, primo fotogramma e profilo delle cime
public/devices/  MacBook Pro (61 fotogrammi, più quello fermo) e iPhone, resi da blender/devices.py
public/book/     schermate di Alpwise book (le rifà scripts/portfolio-shots.mjs di alpwise-book)
public/sales/    schermate di Alpwise sales, il CRM (repo sky_crm; le rifà scripts/sales-shots.mjs, con sky_crm in locale e dati inventati)
public/quota/    schermate di Alpwise quota (le rifanno scripts/quota-shots.mjs e quota-portal-shots.mjs, con quota in locale)
src/styles/      landing.css (classi delle sezioni del sito), movimento.css (scroll, testi, hover), home.css (font e scene della home), book.css e prodotti.css (pagine dei prodotti e il loro movimento), demo.css (il "video" dei prodotti)
src/components/motion/   motore di animazione (Scene, Words, Scramble…)
src/components/landing/  sezioni della home e di Contatti (classi lp-* in landing.css)
src/content/site.ts      testi e contatti (null = da fornire)
src/app/                 layout, home, book, quota, sales, servizi/[slug], contatti, privacy, cookie, api/contact
public/studies/  schermate dei case study, prese dai siti online, e render di monitor, portatile, tablet e telefono
src/components/studies/  pannelli di /studies (classi st-* in studies.css): una schermata grande e i provini, impilati allo scroll; gli schermi in colonna l'identità visiva e la moka 3D (three.js, caricato solo vicino alla sezione; modello in public/models/) delle pagine /studies/[slug] (classi sd-* in study.css)
src/content/             site.ts (servizi, prodotti, nav), studies.ts (case study: per ora progetti dimostrativi, da dichiarare sempre come tali), book.ts, quota.ts, sales.ts, cases.ts (le sezioni prodotto della home)
design-explorations/     varianti HTML esplorate per ogni sezione
tailwind.config.ts       preset di @alpwisestudio/ui
```

Token, classi `al-*`, componenti e font si cambiano nella repo `alpwisestudio/ui` (aggiorna anche `design-system/tokens.json`), si pubblica una nuova versione con Changesets e qui si aggiorna la dipendenza. Il pacchetto è pubblico su npmjs.com: l'installazione non richiede token.

## Servizi e prodotti

Restano separati: i **servizi** (siti, gestionali, AI) sono in `services` di `site.ts`, i **prodotti** (Alpwise book, Alpwise quota, Alpwise sales) in `products`. La navbar ha due menu a tendina, Servizi e Prodotti, fatti con `NavMenu` di `@alpwisestudio/ui` (`dropdown` in `nav`). Un prodotto nuovo: voce in `products`, pagina, caso in `cases.ts`, e le schermate in `public/`.

## Privacy e cookie

Le pagine `/privacy` e `/cookie` descrivono quello che il codice fa davvero, con i dati in `legal` di `src/content/site.ts`. Quando aggiungi un servizio esterno (analytics, font remoti, mappe, video, widget, un nuovo fornitore per il form), un cookie o un dato raccolto, aggiorna nella stessa modifica le due pagine e `legal.updated`. Con cookie non tecnici o embed di terzi serve anche un banner di consenso, che deve bloccarli prima della scelta dell'utente.

## Skill consigliata per l'interfaccia: modern-web-guidance

Quando modifichi l'interfaccia (CSS, Tailwind, HTML/JSX, layout, grafica, animazioni, form, JS lato client) è consigliato usare la skill `modern-web-guidance:modern-web-guidance` di Google. Non è obbligatoria: se manca o l'utente non la vuole, lavora normalmente. La skill guida le tecniche web; per aspetto, token e componenti valgono le regole di questo repo.

All'inizio di ogni sessione controlla se la skill è nel tuo elenco. Se manca, nella prima risposta consiglia di installarla, una volta sola e senza bloccare il lavoro, con questi comandi da scrivere in Claude Code:

```
/plugin marketplace add GoogleChrome/modern-web-guidance
/plugin install modern-web-guidance@googlechrome
/reload-plugins
```

Non installarla di tua iniziativa. Se c'è già, non dire niente.
