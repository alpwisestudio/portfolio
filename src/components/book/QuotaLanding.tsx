import type { CSSProperties } from 'react';
import Image from 'next/image';
import { Accordion, Button, Head, Kicker } from '@alpwisestudio/ui';
import { Scene, ScrollRead, Words } from '@/components/motion';
import { d } from '@/components/motion/delay';
import { faqs, features, shots, steps, tour } from '@/content/quota';
import { photos } from '@/content/site';
import { ProductTour } from './BookTour';
import { LaptopShot, PhoneShot, ShotTabs } from './Shots';
import '@/styles/book.css';


/** Apertura: foto del sentiero con il velo Notte e la griglia, titolo e bottoni. */
export function QuotaHero() {
  return (
    <Scene as="header" className="al-photo bk-hero">
      <Image className="al-photo-img" src={photos.sentiero.src} alt="" fill priority sizes="100vw" />
      <div className="al-container bk-hero-body">
        <div data-m="fade-up" style={d(150)}><Kicker className="bk-on-hz">Alpwise quota</Kicker></div>
        <h1 style={{ '--delay': '250ms', '--hl-delay': '1100ms' } as CSSProperties}>
          <Words>Le quote della tua scuola, {<span key="hl" className="al-hl-x lp-hl">senza</span>} rincorrere nessuno.</Words>
        </h1>
        <p className="bk-hero-lead" data-m="fade-up" style={d(900)}>
          Il gestionale di iscrizioni, rate e pagamenti per scuole e associazioni. La segreteria vede chi deve cosa, i genitori pagano dal telefono e i soldi arrivano direttamente alla scuola.
        </p>
        <div className="bk-hero-actions" data-m="fade-up" style={d(1050)}>
          <Button size="lg" href="/contatti">Chiedi una prova per la tua scuola</Button>
          <Button size="lg" variant="glass" href="#dashboard">Guarda come funziona</Button>
        </div>
      </div>
    </Scene>
  );
}

/** Il giro nella segreteria, sotto l'apertura: come quello del portale di Alpwise book. */
export function QuotaTour() {
  return <ProductTour tour={tour} phone={shots.mChiDeveCosa} id="dashboard" label="Per la segreteria" title="Chi deve cosa, punto per punto." />;
}

/** Il problema, in una frase che si accende mentre scorri. */
export function QuotaIntro() {
  return (
    <Scene as="section" className="al-section bk-intro" aria-label="Perché Alpwise quota">
      <div className="al-container">
        <Kicker className="lp-kicker-sub">Perché l&apos;abbiamo fatto</Kicker>
        <ScrollRead className="lp-statement" text="A fine mese la segreteria ricontrolla fogli, bonifici e messaggi per capire chi ha pagato. Con Alpwise quota ogni quota ha il suo stato." />
      </div>
    </Scene>
  );
}

/** La segreteria: le schermate vere, con le linguette. */
export function QuotaOffice() {
  return (
    <Scene as="section" id="segreteria" className="al-section al-anchor bk-settings" aria-labelledby="segreteria-t">
      <div className="al-container">
        <div className="al-head">
          <Kicker>Per la segreteria</Kicker>
          <h2 id="segreteria-t"><Words>Una schermata sola per sapere chi deve cosa.</Words></h2>
          <p>Incassato, da incassare e scadute. Cerchi un allievo, un pagante o una causale, e segni un pagamento in due clic.</p>
        </div>
        <ShotTabs
            label="Schermate della segreteria"
           
            tabs={[
              { id: 'chi', label: 'Chi deve cosa', text: 'I numeri della scuola, i filtri per corso e mese e il sollecito alle scadute.', shot: shots.chiDeveCosa },
              { id: 'quota', label: 'Una quota', text: 'Contanti, POS o bonifico, con IBAN e causale da copiare, e i solleciti già inviati.', shot: shots.quota },
              { id: 'iscrizione', label: 'Nuova iscrizione', text: 'Allievo, corso e piano: le quote che nasceranno si vedono prima di confermare.', shot: shots.iscrizione },
              { id: 'persone', label: 'Allievi e paganti', text: 'Ogni allievo ha il suo pagante. Importi l’elenco da Excel.', shot: shots.persone },
              { id: 'corsi', label: 'Corsi e quote', text: 'Stagioni, corsi e piani di quota, con rate e scadenze.', shot: shots.corsi },
            ]}
          />
        <p className="bk-note">Schermate vere di Alpwise quota, con una scuola di esempio e nomi inventati.</p>
      </div>
    </Scene>
  );
}

/** Cosa fa da solo, in quattro punti. */
export function QuotaFeatures() {
  return (
    <Scene as="section" className="al-section bk-portal" aria-labelledby="quota-feat-t">
      <div className="al-container">
        <div className="al-head">
          <Kicker>Il lavoro noioso</Kicker>
          <h2 id="quota-feat-t"><Words>Quello che prima si faceva a mano.</Words></h2>
          <p>Rate, scadenze e ricevute le calcola il sistema, la segreteria segue le persone.</p>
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

/** Per i genitori: il portale, dal telefono e dal computer. */
export function QuotaPortal() {
  return (
    <Scene as="section" className="al-section bk-mobile" aria-labelledby="quota-portale-t">
      <div className="al-container bk-split bk-split-rev">
        <div className="quota-portal-shots">
          <PhoneShot shot={shots.mPortale} className="quota-phone" />
          <LaptopShot shot={shots.portale} className="quota-desk" />
        </div>
        <div className="bk-split-text">
          <Kicker className="lp-kicker-sub">Per i genitori</Kicker>
          <h2 id="quota-portale-t" className="bk-h2"><Words>Pagare una quota è questione di un minuto.</Words></h2>
          <p className="bk-lead">Il genitore entra con un link ricevuto per email, senza password. Vede le quote di ogni figlio, scadute e in arrivo, sceglie quali pagare e scarica le ricevute.</p>
          <ul className="bk-checks">
            <li>Carta, Apple Pay, Google Pay o addebito SEPA</li>
            <li>Oppure bonifico, con IBAN e causale già pronti</li>
            <li>Lo stato cambia solo quando il pagamento è confermato</li>
          </ul>
        </div>
      </div>
    </Scene>
  );
}

/** Tre passi, in celle che condividono il bordo. */
export function QuotaSteps() {
  return (
    <Scene as="section" className="al-section lp-method" aria-labelledby="quota-steps-t">
      <div className="al-container">
        <Head label="Come funziona" title={<span id="quota-steps-t"><Words>Iscrivi, incassa, sollecita.</Words></span>} lead="Le tre cose che la segreteria fa ogni mese." />
        <ol className="lp-steps" data-m="stagger">
          {steps.map((s, i) => (
            <li key={s.title} className="lp-step" style={{ '--i': i } as CSSProperties}>
              <span className="lp-step-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <div className="lp-step-body"><h3>{s.title}</h3><p>{s.text}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </Scene>
  );
}

/** Pagamenti e dati, in tre colonne. */
export function QuotaTrust() {
  const items = [
    { t: 'Direttamente alla scuola', p: 'Ogni scuola ha il suo account Stripe, con la sua dashboard. Alpwise non incassa e non tiene i soldi di nessuno.' },
    { t: 'Ogni scuola ha i suoi dati', p: 'Una scuola non vede mai i dati di un’altra, e il controllo è nel database, non solo nelle pagine.' },
    { t: 'Niente fogli sparsi', p: 'Quote, pagamenti, solleciti e ricevute stanno nello stesso posto, con la data e chi ha fatto cosa.' },
  ];
  return (
    <Scene as="section" className="al-section bk-trust" aria-labelledby="quota-trust-t">
      <div className="al-container">
        <div className="al-head">
          <Kicker>Pagamenti e dati</Kicker>
          <h2 id="quota-trust-t"><Words>I soldi e i dati restano alla scuola.</Words></h2>
        </div>
        <ul className="bk-trust-grid">
          {items.map((it, i) => (
            <li key={it.t} style={{ '--i': i } as CSSProperties}><h3>{it.t}</h3><p>{it.p}</p></li>
          ))}
        </ul>
      </div>
    </Scene>
  );
}

export function QuotaFaq() {
  return (
    <Scene as="section" className="al-section bk-faq" aria-labelledby="quota-faq-t">
      <div className="al-container">
        <Head label="Domande" title={<span id="quota-faq-t"><Words>Prima di provarlo.</Words></span>} />
        <Accordion size="lg" openFirst items={faqs} />
      </div>
    </Scene>
  );
}

export function QuotaCta() {
  return (
    <Scene as="section" className="al-photo al-photo-mid bk-cta" aria-labelledby="quota-cta-t">
      <Image className="al-photo-img" src={photos.paese.src} alt="" fill sizes="100vw" />
      <div className="al-container bk-cta-body">
        <h2 id="quota-cta-t"><Words>Proviamolo sulla tua scuola.</Words></h2>
        <p data-m="fade-up" style={d(400)}>Ci racconti corsi, rate e come incassi oggi, e ti mostriamo come sarebbe la tua segreteria. Trenta minuti, senza impegno.</p>
        <div className="bk-hero-actions" data-m="fade-up" style={d(550)}>
          <Button size="lg" href="/contatti">Prenota una prova</Button>
          <Button size="lg" variant="glass" href="#segreteria">Rivedi come funziona</Button>
        </div>
      </div>
    </Scene>
  );
}
