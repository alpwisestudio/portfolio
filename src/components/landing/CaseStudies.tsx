import type { CSSProperties } from 'react';
import Image from 'next/image';
import { Button, Glass, Kicker } from '@alpwisestudio/ui';
import { Scene, Words } from '@/components/motion';
import { d } from '@/components/motion/delay';
import { BrowserShot, PhoneShot } from '@/components/book/Shots';
import { cases } from '@/content/cases';
import { photos } from '@/content/site';
import '@/styles/book.css';

/** Apertura della pagina Case study: foto a tutta larghezza, titolo e frase. */
export function CasesHero() {
  return (
    <Scene as="header" className="al-photo lp-hero lp-hero-page lp-svc-hero">
      <Image className="al-photo-img" src={photos.sentiero.src} alt="" fill priority sizes="100vw" />
      <div className="al-container lp-page-body">
        <div data-m="fade" style={d(100)}><Kicker className="lp-hero-kicker">Case study</Kicker></div>
        <h1 style={d(200)}><Words>Quello che abbiamo costruito.</Words></h1>
        <p className="lp-hero-lead" data-m="fade-up" style={d(600)}>
          Due prodotti nati da un problema vero: le prenotazioni di un ristorante e le quote di una scuola. Le schermate sono quelle vere, con dati di esempio.
        </p>
        <div className="lp-hero-actions" data-m="fade-up" style={d(750)}>
          <Button size="lg" href="/contatti">Parliamone</Button>
        </div>
      </div>
    </Scene>
  );
}

/** I case study, uno dopo l'altro: la schermata sull'orizzonte, la storia, tre punti e il link alla pagina del prodotto. */
export function CasesList() {
  return (
    <>
      {cases.map((c, i) => (
        <Scene as="section" key={c.id} id={c.id} className="al-section al-anchor cs-case" aria-labelledby={`cs-${c.id}-t`}>
          <div className="al-container">
            <div className="cs-head" data-m="fade-up">
              <Kicker>{String(i + 1).padStart(2, '0')} · {c.product}</Kicker>
              <h2 id={`cs-${c.id}-t`} className="bk-h2">{c.title}</h2>
              <p className="bk-lead">{c.text}</p>
            </div>
            <div className="cs-vis al-horizon al-grid al-grid-on-horizon" data-m="fade-up" style={d(150)}>
              <BrowserShot shot={c.shot} url={c.bar} className="cs-desk" />
              <PhoneShot shot={c.phone} className="cs-phone" />
            </div>
            <p className="bk-note">{c.caption}</p>
            <div className="cs-foot">
              <dl className="al-spec">
                <div><dt>Settore</dt><dd>{c.sector}</dd></div>
                <div><dt>Cosa</dt><dd>{c.what}</dd></div>
              </dl>
              <ul className="bk-checks" data-m="stagger">
                {c.points.map((p, k) => <li key={p} style={{ '--i': k } as CSSProperties}>{p}</li>)}
              </ul>
              <div><Button variant="outline" size="lg" href={c.href} arrow>{c.cta}</Button></div>
            </div>
          </div>
        </Scene>
      ))}
    </>
  );
}

/** Chiusura: foto, titolo e pannello in vetro. */
export function CasesCta() {
  return (
    <Scene as="section" className="al-photo lp-studio lp-svc-cta" aria-labelledby="cs-cta-t">
      <Image className="al-photo-img" src={photos.lago.src} alt="" fill sizes="100vw" />
      <div className="al-container lp-studio-body">
        <div className="lp-studio-title">
          <Kicker className="lp-studio-kicker">Parliamone</Kicker>
          <h2 id="cs-cta-t"><Words>Hai un problema simile?</Words></h2>
        </div>
        <div data-m="fade-up" style={d(250)}>
          <Glass className="lp-studio-glass">
            <p>Raccontaci come lavori oggi. Ti diciamo se esiste già uno strumento giusto, oppure se serve costruirlo su di te. Trenta minuti, senza impegno.</p>
            <div><Button size="lg" href="/contatti" arrow>Prenota una chiacchierata</Button></div>
          </Glass>
        </div>
      </div>
    </Scene>
  );
}
