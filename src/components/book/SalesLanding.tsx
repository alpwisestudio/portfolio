import type { CSSProperties } from 'react';
import Image from 'next/image';
import { Accordion, Button, Head, Kicker } from '@alpwisestudio/ui';
import { Scene, ScrollRead, Words } from '@/components/motion';
import { d } from '@/components/motion/delay';
import { faqs, features, flow, shots, tabs, tour, trust } from '@/content/sales';
import { photos } from '@/content/site';
import { ProductTour } from './BookTour';
import { LaptopShot, PhoneShot, ShotTabs } from './Shots';
import '@/styles/book.css';

/** Apertura: foto del sentiero con il velo Notte e la griglia, titolo e bottoni. */
export function SalesHero() {
  return (
    <Scene as="header" className="al-photo bk-hero">
      <Image className="al-photo-img" src={photos.sentiero.src} alt="" fill priority sizes="100vw" />
      <div className="al-container bk-hero-body">
        <div data-m="fade-up" style={d(150)}><Kicker className="bk-on-hz">Alpwise sales</Kicker></div>
        <h1 style={{ '--delay': '250ms', '--hl-delay': '1100ms' } as CSSProperties}>
          <Words>Clienti seguiti, {<span key="hl" className="al-hl-x lp-hl">non</span>} fogli Excel.</Words>
        </h1>
        <p className="bk-hero-lead" data-m="fade-up" style={d(900)}>
          Il CRM per chi vende al telefono: chiamate a freddo, trattative, proposte su WhatsApp e contratti in un posto solo. Ogni agente vede il proprio lavoro, dal computer e dal telefono.
        </p>
        <div className="bk-hero-actions" data-m="fade-up" style={d(1050)}>
          <Button size="lg" href="/contatti">Chiedi una prova per la tua squadra</Button>
          <Button size="lg" variant="glass" href="#dashboard">Guarda come funziona</Button>
        </div>
      </div>
    </Scene>
  );
}

/** Il giro nel CRM, sotto l'apertura: come quello di Alpwise book e di Alpwise quota. */
export function SalesTour() {
  return <ProductTour tour={tour} phone={shots.mTrattative} id="dashboard" label="Per chi vende" title="Dalla trattativa al contratto, punto per punto." />;
}

/** Il problema, in una frase che si accende mentre scorri. */
export function SalesIntro() {
  return (
    <Scene as="section" className="al-section bk-intro" aria-label="Perché Alpwise sales">
      <div className="al-container">
        <Kicker className="lp-kicker-sub">Perché l&apos;abbiamo fatto</Kicker>
        <ScrollRead className="lp-statement" text="Chi vende al telefono lavora su tanti clienti alla volta. Con Alpwise sales sai chi chiamare, cosa gli hai proposto e a che punto è il contratto." />
      </div>
    </Scene>
  );
}

/** Il percorso di un cliente: quattro passi, ognuno nasce da quello prima. */
export function SalesFlow() {
  return (
    <Scene as="section" id="percorso" className="al-section al-anchor lp-method" aria-labelledby="sales-flow-t">
      <div className="al-container">
        <Head label="Il percorso" title={<span id="sales-flow-t"><Words>Da dove entra un cliente a dove finisce.</Words></span>} lead="Ogni passo nasce da quello prima ed è già compilato: la trattativa porta nome, telefono e offerte nel contratto." />
        <ol className="lp-steps lp-steps-4" data-m="stagger">
          {flow.map((s, i) => (
            <li key={s.title} className="lp-step" style={{ '--i': i } as CSSProperties}>
              <span className="lp-step-num" aria-hidden="true">{s.n}</span>
              <div className="lp-step-body"><h3>{s.title}</h3><p>{s.text}</p><p><strong>Risultato: {s.result}</strong></p></div>
            </li>
          ))}
        </ol>
      </div>
    </Scene>
  );
}

/** Le schermate vere, con le linguette. */
export function SalesScreens() {
  return (
    <Scene as="section" id="schermate" className="al-section al-anchor bk-settings" aria-labelledby="sales-screens-t">
      <div className="al-container">
        <div className="al-head">
          <Kicker>Le schermate</Kicker>
          <h2 id="sales-screens-t"><Words>Tutto il lavoro di un agente, pagina per pagina.</Words></h2>
          <p>Dalla prima chiamata al contratto attivo, passando per proposte e appuntamenti.</p>
        </div>
        <ShotTabs label="Schermate di Alpwise sales" tabs={tabs} />
        <p className="bk-note">Schermate vere di Alpwise sales, con clienti, telefoni e offerte inventati.</p>
      </div>
    </Scene>
  );
}

/** Cosa fa da solo, in quattro punti. */
export function SalesFeatures() {
  return (
    <Scene as="section" className="al-section bk-portal" aria-labelledby="sales-feat-t">
      <div className="al-container">
        <div className="al-head">
          <Kicker>Meno copia e incolla</Kicker>
          <h2 id="sales-feat-t"><Words>Quello che prima si riscriveva a mano.</Words></h2>
        </div>
        <ul className="bk-features" data-m="stagger">
          {features.map((f, i) => (
            <li key={f.title} style={{ '--i': i } as CSSProperties}>
              <span className="bk-num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Scene>
  );
}

/** La proposta su WhatsApp, dal telefono e dal computer. */
export function SalesProposal() {
  return (
    <Scene as="section" className="al-section bk-mobile" aria-labelledby="sales-proposta-t">
      <div className="al-container bk-split bk-split-rev">
        <div className="quota-portal-shots">
          <PhoneShot shot={shots.mProposta} className="quota-phone" />
          <LaptopShot shot={shots.proposta} className="quota-desk" />
        </div>
        <div className="bk-split-text">
          <Kicker className="lp-kicker-sub">La proposta</Kicker>
          <h2 id="sales-proposta-t" className="bk-h2"><Words>Dal catalogo al PDF, pronto per WhatsApp.</Words></h2>
          <p className="bk-lead">Scegli una o più offerte del catalogo e il CRM crea il PDF per il cliente. Dal telefono si apre il menu Condividi con il file già allegato.</p>
          <ul className="bk-checks">
            <li>Una o più offerte nella stessa proposta</li>
            <li>Dal computer il PDF si scarica e si apre la chat del cliente</li>
            <li>L’invio resta un tuo gesto: nessun messaggio parte da solo</li>
          </ul>
        </div>
      </div>
    </Scene>
  );
}

/** Chi vede cosa, in tre colonne. */
export function SalesTrust() {
  return (
    <Scene as="section" className="al-section bk-trust" aria-labelledby="sales-trust-t">
      <div className="al-container">
        <div className="al-head">
          <Kicker>Chi vede cosa</Kicker>
          <h2 id="sales-trust-t"><Words>Le regole stanno nel database, non solo nelle pagine.</Words></h2>
        </div>
        <ul className="bk-trust-grid">
          {trust.map((it, i) => (
            <li key={it.t} style={{ '--i': i } as CSSProperties}><h3>{it.t}</h3><p>{it.p}</p></li>
          ))}
        </ul>
      </div>
    </Scene>
  );
}

export function SalesFaq() {
  return (
    <Scene as="section" className="al-section bk-faq" aria-labelledby="sales-faq-t">
      <div className="al-container">
        <Head label="Domande" title={<span id="sales-faq-t"><Words>Prima di provarlo.</Words></span>} />
        <Accordion size="lg" openFirst items={faqs} />
      </div>
    </Scene>
  );
}

export function SalesCta() {
  return (
    <Scene as="section" className="al-photo al-photo-mid bk-cta" aria-labelledby="sales-cta-t">
      <Image className="al-photo-img" src={photos.paese.src} alt="" fill sizes="100vw" />
      <div className="al-container bk-cta-body">
        <h2 id="sales-cta-t"><Words>Proviamolo sulla tua squadra.</Words></h2>
        <p data-m="fade-up" style={d(400)}>Ci racconti come vendi oggi e quali offerte proponi, e ti mostriamo come sarebbe il tuo CRM. Trenta minuti, senza impegno.</p>
        <div className="bk-hero-actions" data-m="fade-up" style={d(550)}>
          <Button size="lg" href="/contatti">Prenota una prova</Button>
          <Button size="lg" variant="glass" href="#percorso">Rivedi il percorso</Button>
        </div>
      </div>
    </Scene>
  );
}
