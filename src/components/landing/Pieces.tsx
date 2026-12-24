'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import Image from 'next/image';
import { cx } from '@alpwisestudio/ui';
import { Scene, Words } from '@/components/motion';
import { useSteps } from '@/components/motion/hooks';
import { photos } from '@/content/site';

/** Una card della pila: a sinistra titolo e link alla pagina del prodotto, a destra un pezzo vero dell'interfaccia, grande e animato. */
function Card({ i, className, theme = 'dark', title, href, link, photo, onReplay, children }: { i: number; className: string; theme?: 'light' | 'dark'; title: string; href?: string; link?: string; photo?: string; onReplay?: () => void; children: ReactNode }) {
  return (
    <div className="lp-slot" style={{ '--i': i } as CSSProperties}>
      <article data-theme={theme} className={cx('lp-card', className)} onPointerEnter={onReplay}>
        {photo && <Image className="lp-card-photo" src={photo} alt="" fill sizes="(max-width: 1264px) 100vw, 1200px" />}
        <div className="lp-card-text">
          <h3>{title}</h3>
          {href && <a href={href}>{link}<span aria-hidden="true"> →</span></a>}
        </div>
        <div className="lp-card-ui">{children}</div>
        <i className="lp-card-shade" aria-hidden="true" />
      </article>
    </div>
  );
}

const BOOK = [700, 900, 1500] as const;
/** Alpwise book: la prenotazione arriva, prende posto nell'elenco e viene confermata. */
function Booking() {
  const { ref, step, replay } = useSteps<HTMLDivElement>(BOOK);
  return (
    <Card i={0} className="is-book" title="La prenotazione arriva da sola." href="/book" link="Alpwise book" onReplay={replay}>
      <div ref={ref} className="ui-book">
        <div className="ui-book-head">
          <div><small>Cena, sabato 12 dicembre</small><strong className="ui-num" key={step >= 2 ? 'b' : 'a'}>{step >= 2 ? '52' : '48'} <em>persone</em></strong></div>
        </div>
        <div className={cx('ui-row is-new', step >= 1 && 'is-in')}>
          <div>
            <b>20:30</b><span><strong>Marta Riva</strong><small>4 persone, tavolo T4</small></span>
            <i className={cx('ui-tag', step >= 3 ? 'is-ok' : 'is-wait')} key={step >= 3 ? 'ok' : 'w'}>{step >= 3 ? 'Confermata' : 'Da confermare'}</i>
          </div>
        </div>
        <div className="ui-row is-in"><div><b>20:45</b><span><strong>Andrea Gatti</strong><small>2 persone, tavolo T7</small></span><i className="ui-tag is-ok">Confermata</i></div></div>
        <div className="ui-row is-in"><div><b>21:00</b><span><strong>Elena Fumagalli</strong><small>6 persone, tavolo T2</small></span><i className="ui-tag is-ok">Confermata</i></div></div>
      </div>
    </Card>
  );
}

const QUOTA = [900, 1100, 700] as const;
/** Alpwise quota: il genitore paga dal portale e lo stato cambia. */
function Payment() {
  const { ref, step, replay } = useSteps<HTMLDivElement>(QUOTA);
  return (
    <Card i={1} theme="light" className="is-quota" title="La quota pagata si segna da sola." href="/quota" link="Alpwise quota" onReplay={replay}>
      <div ref={ref} className="ui-quota">
        <small>Danza classica 2, dicembre</small>
        <strong className="ui-big">65,00 €</strong>
        <div className={cx('ui-pay', step === 1 && 'is-press', step >= 2 && 'is-paid')}>
          <span>Paga ora</span>
          <span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>Pagata</span>
        </div>
        <div className="ui-meter"><span>Quote di dicembre</span><span>{step >= 3 ? '18' : '17'} su 20</span><i style={{ scale: `${step >= 3 ? 0.9 : 0.85} 1` }} /></div>
      </div>
    </Card>
  );
}

const SALES = [1000, 700, 260, 260, 260, 500] as const;
/** Alpwise sales: dalla trattativa vinta nasce il contratto, con i campi già riempiti. */
function Contract() {
  const { ref, step, replay } = useSteps<HTMLDivElement>(SALES);
  const rows = [['Cliente', 'Officina Lombardi'], ['Telefono', '333 000 3104'], ['Offerta', 'Fibra ufficio']];
  return (
    <Card i={3} className="is-sales" title="La trattativa diventa contratto, già compilato." href="/sales" link="Alpwise sales" onReplay={replay}>
      <div ref={ref} className={cx('ui-sales', step >= 2 && 'is-made')}>
        <div data-theme="light" className="ui-card ui-deal">
          <small>Trattativa</small>
          <strong>Officina Lombardi</strong>
          <p>333 000 3104</p><p>Fibra ufficio</p>
          <span className={cx('ui-make', step === 1 && 'is-press')}>Crea contratto</span>
        </div>
        <div data-theme="light" className="ui-card ui-doc">
          <small>Contratto</small>
          <dl>{rows.map(([k, v], n) => <div key={k}><dt>{k}</dt><dd className={cx(step >= 3 + n && 'is-in')}>{v}</dd></div>)}</dl>
          <i className={cx('ui-tag is-ok', step >= 6 ? 'is-in' : 'is-hid')}>Pronto da firmare</i>
        </div>
      </div>
    </Card>
  );
}

/** Cosa succede dentro i prodotti: quattro card che si impilano scorrendo, una cosa sola ciascuna. Dati di esempio. */
export function Pieces() {
  const stack = useRef<HTMLDivElement>(null);

  // Ogni card coperta arretra e si scurisce un po' per ognuna che le sale sopra. Con meno movimento le card restano in fila.
  useEffect(() => {
    const el = stack.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const slots = [...el.children] as HTMLElement[];
    let raf = 0;
    const draw = () => {
      raf = 0;
      const tops = slots.map((s) => parseFloat(getComputedStyle(s).top));
      const cov = slots.map((_, i) => {
        const n = slots[i + 1];
        return n ? Math.max(0, Math.min(1, (innerHeight - n.getBoundingClientRect().top) / (innerHeight - tops[i + 1]))) : 0;
      });
      slots.forEach((s, i) => s.style.setProperty('--under', cov.slice(i).reduce((a, b) => a + b, 0).toFixed(3)));
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(draw); };
    draw();
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', ask); removeEventListener('resize', ask); };
  }, []);

  return (
    <Scene as="section" className="al-section lp-pieces" aria-labelledby="pieces-t">
      <div className="al-container">
        <h2 id="pieces-t" className="lp-pieces-t"><Words>Il lavoro che non fai più a mano.</Words></h2>
      </div>
      <div ref={stack} className="lp-stack">
        <Booking />
        <Payment />
        <Card i={2} className="is-phones" title="Tutto anche dal telefono." photo={photos.nuvole.src}>
          <Image className="lp-card-phones" src="/devices/iphone-duo.webp" alt="Alpwise quota e Alpwise sales aperti su due iPhone" width={1800} height={1500} sizes="(max-width: 860px) 100vw, 680px" />
        </Card>
        <Contract />
      </div>
      <p className="lp-pieces-note">Nomi e importi sono di esempio.</p>
    </Scene>
  );
}
