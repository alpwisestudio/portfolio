'use client';

import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import { cx, Head } from '@alpwisestudio/ui';
import { shots, tour, type TourScreen } from '@/content/book';
import { Laptop } from './Laptop';
import { PhoneShot, type Shot } from './Shots';
import '@/styles/book.css';
import '@/styles/prodotti.css';

/** Da computer e con il movimento attivo la finestra si allarga e i punti si accendono; altrimenti la sezione è ferma (book.css). */
const LIVE = '(min-width: 1024px) and (prefers-reduced-motion: no-preference)';

/** Su telefono e tablet il portatile resta in alto e la sua schermata si avvicina al punto che stai leggendo sotto. */
const CAM = '(max-width: 1023px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)';

type FlatPoint = TourScreen['points'][number] & { screen: number };
// Punti numerati di fila su tutte le schermate: ogni punto sa a quale schermata appartiene.
const flatten = (tour: TourScreen[]): FlatPoint[] => tour.flatMap((t, screen) => t.points.map((p) => ({ ...p, screen })));
const num = (i: number) => String(i + 1).padStart(2, '0');

/** Una schermata con i suoi punti. `upTo`: fino a quale punto (numero globale) sono accesi; `active`: quello con l'etichetta aperta. */
function Screen({ tour, points, screen, upTo, active, onPick, hidden }: { tour: TourScreen[]; points: FlatPoint[]; screen: number; upTo: number; active: number; onPick: (i: number) => void; hidden?: boolean }) {
  const t = tour[screen];
  return (
    <>
      {/* Testi piccoli, nitidi anche sui retina: il file originale (4320px, webp leggero), senza ridimensionarlo. */}
      <Image src={t.shot.src} alt={t.shot.alt} fill unoptimized priority={screen === 0} className="bk-tour-shot" />
      {points.map((p, i) => p.screen === screen && (
        <div
          key={i} aria-hidden={hidden ? 'true' : undefined}
          className={cx('bk-pt', `is-${p.side}`, p.y > 70 && 'is-up', i <= upTo && 'is-shown', i === active && 'is-active')}
          style={{ left: `${p.x}%`, top: `${p.y}%` } as CSSProperties}
        >
          <button type="button" className="bk-pt-n" onClick={() => onPick(i)} tabIndex={hidden ? -1 : undefined} aria-label={`Vai al punto ${i + 1}: ${p.title}`}>{i + 1}</button>
          <span className="bk-pt-card"><b>{p.title}</b>{p.text}</span>
        </div>
      ))}
    </>
  );
}

/**
 * Sotto l'apertura: il portale in una finestra del browser, con il telefono davanti.
 * Da computer la sezione è alta e il contenuto resta fermo: scorrendo la finestra sale dalla foto e si allarga dritta
 * (--z da 0 a 1) fin quasi a riempire lo schermo; poi sulle schermate si accendono uno alla volta dei punti numerati
 * sopra le parti vere del portale, con un'etichetta breve: la schermata si avvicina al punto e il resto si scurisce. Con meno movimento: ogni schermata
 * ferma con i suoi punti e, sotto, le spiegazioni numerate. Su telefono e tablet il portatile resta in alto e la schermata
 * si avvicina al punto che stai leggendo.
 */
export function ProductTour({ tour, phone, id, label, title }: { tour: TourScreen[]; phone: Shot; id: string; label: string; title: string }) {
  const points = useMemo(() => flatten(tour), [tour]);
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(-1);
  const [note, setNote] = useState(-1);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = matchMedia(LIVE), cam = matchMedia(CAM);
    const notes = [...el.querySelectorAll('.bk-tour-notes li')];
    let raf = 0;
    const update = () => {
      raf = 0;
      // Il punto letto è l'ultimo la cui spiegazione ha passato il 60% dello schermo.
      setNote(cam.matches ? notes.findLastIndex((n) => n.getBoundingClientRect().top < innerHeight * 0.6) : -1);
      if (!mq.matches) return;
      const top = el.getBoundingClientRect().top, vh = innerHeight;
      // Si allarga da quando la cima della sezione è al 70% dello schermo fino a mezzo schermo dopo che si è fermata.
      el.style.setProperty('--z', Math.min(1, Math.max(0, (vh * 0.7 - top) / (vh * 1.2))).toFixed(4));
      // Poi un punto ogni 60% di schermo.
      setActive(Math.min(points.length - 1, Math.max(-1, Math.floor((-top - vh * 0.5) / (vh * 0.6)))));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    mq.addEventListener('change', onScroll);
    return () => {
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
      mq.removeEventListener('change', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [points.length]);

  // Il numero riporta a quel punto: da computer con il movimento si scorre fino al momento in cui il punto è acceso,
  // altrimenti si va alla sua spiegazione nell'elenco.
  const goTo = (i: number) => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia(LIVE).matches) {
      const vh = innerHeight;
      scrollTo({ top: el.getBoundingClientRect().top + scrollY + vh * 0.5 + vh * 0.6 * (i + 0.5), behavior: 'smooth' });
    } else {
      document.getElementById(`${id}-n${i}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const screen = active < 0 ? 0 : points[active].screen;
  // La telecamera si avvicina al punto attivo e il resto della schermata si scurisce.
  const focus = active < 0 ? null : points[active];
  return (
    <section ref={ref} id={id} className="bk-tour al-anchor" style={{ '--n': points.length } as CSSProperties} aria-labelledby={`${id}-t`}>
      <div className="bk-tour-sticky" aria-hidden="true">
        <div className="bk-tour-stage">
          <Laptop className="bk-tour-frame">
            <div className="bk-tour-screens">
              {tour.map((t, s) => (
                <div
                  key={t.label}
                  className={cx('bk-tour-screen', s === screen && 'is-on', s === screen && focus && 'is-focus')}
                  style={s === screen && focus ? ({ '--px': `${focus.x}%`, '--py': `${focus.y}%` } as CSSProperties) : undefined}
                >
                  <Screen tour={tour} points={points} screen={s} upTo={active} active={active} onPick={goTo} hidden />
                </div>
              ))}
            </div>
          </Laptop>
          <PhoneShot shot={phone} priority className="bk-tour-phone" />
        </div>
      </div>

      {/* Versione ferma: ogni schermata con i suoi punti e le spiegazioni. Da computer con il movimento resta per i lettori di schermo. */}
      <div className="al-container bk-tour-static">
        <Head label={label} title={<span id={`${id}-t`}>{title}</span>} />
        {tour.map((t, s) => (
          <div key={t.label} className="bk-tour-block">
            <div className="bk-tour-pin">
              <Laptop>
                <div
                  className={cx('bk-tour-screens', points[note]?.screen === s && 'is-focus')}
                  style={points[note]?.screen === s ? ({ '--px': `${points[note].x}%`, '--py': `${points[note].y}%` } as CSSProperties) : undefined}
                >
                  <Screen tour={tour} points={points} screen={s} upTo={points.length} active={note} onPick={goTo} />
                </div>
              </Laptop>
            </div>
            <ol className="bk-tour-notes">
              {points.map((p, i) => p.screen === s && (
                <li key={i} id={`${id}-n${i}`} value={i + 1} className={cx(i === note && 'is-on')}><span className="bk-num">{num(i)}</span><h3>{p.title}</h3><p>{p.text}</p></li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Il giro nel portale di Alpwise book, sotto l'apertura di /book. */
export function BookTour() {
  return <ProductTour tour={tour} phone={shots.mOggi} id="portale" label="Per te, durante il servizio" title="Il portale, punto per punto." />;
}
