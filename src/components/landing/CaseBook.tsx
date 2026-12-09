import { Button, Kicker } from '@alpwisestudio/ui';
import { Scene } from '@/components/motion';
import { d } from '@/components/motion/delay';
import { BrowserShot } from '@/components/book/Shots';
import { shots } from '@/content/book';
import { cases } from '@/content/cases';
// Cornice del browser (bk-browser), la stessa della pagina /book.
import '@/styles/book.css';

type Variant = 'portal' | 'site' | 'sales';

// `portal`: il gestionale visto dal ristoratore (home, Gestionali). `site`: il modulo dentro il sito del ristorante (Siti).
// `sales`: Alpwise sales, la segreteria di una scuola.
const book = cases.find((c) => c.id === 'book')!;
const sales = cases.find((c) => c.id === 'sales')!;
const variants = {
  portal: { ...book },
  site: {
    ...book,
    shot: shots.widgetDesk, bar: 'book.alpwise.studio/p/trattoria-esempio', caption: 'Schermata vera della pagina di prenotazione, con un locale di esempio',
    title: 'Le prenotazioni dentro il sito del ristorante.',
    text: 'Il modulo di Alpwise book entra nel sito come una sua sezione: prende l’altezza della pagina e i colori chiari o scuri. Il cliente sceglie persone, giorno e orario, e riceve la conferma per email.',
    what: 'Sito con prenotazioni',
  },
  sales: { ...sales },
};

/** Case study di un prodotto dello studio (Alpwise book o Alpwise sales): schermata vera sull'orizzonte, e a fianco il perché. */
export function CaseBook({ variant = 'portal' }: { variant?: Variant }) {
  const v = variants[variant];
  return (
    <Scene as="section" className="lp-case-wrap" aria-labelledby={`case-${variant}-t`}>
      <div className="al-container">
        <article className="al-case lp-case" data-m="fade-up">
          <div className="al-case-vis al-horizon al-grid al-grid-on-horizon lp-case-vis">
            <div className="lp-case-top"><Kicker>Case study</Kicker><Kicker>{v.product}</Kicker></div>
            <BrowserShot shot={v.shot} url={v.bar} className="lp-case-shot" />
            <span className="lp-case-cap">{v.caption}</span>
          </div>
          <div className="al-case-body lp-case-body">
            <div className="lp-case-text">
              <h3 id={`case-${variant}-t`}>{v.title}</h3>
              <p>{v.text}</p>
            </div>
            <div style={d(200)}>
              <dl className="al-spec">
                <div><dt>Settore</dt><dd>{v.sector}</dd></div>
                <div><dt>Cosa</dt><dd>{v.what}</dd></div>
              </dl>
              <div className="lp-case-cta"><Button variant="outline" size="lg" href={v.href} arrow>{v.cta}</Button></div>
            </div>
          </div>
        </article>
      </div>
    </Scene>
  );
}
