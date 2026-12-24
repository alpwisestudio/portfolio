'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { cx, Kicker } from '@alpwisestudio/ui';
import { Scene, Words } from '@/components/motion';
import { Phone } from '@/components/landing/Devices';
import '@/styles/demo.css';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;
const REDUCED = '(prefers-reduced-motion: reduce)';

/** Un passo della scena. `ms`: quanto aspetta prima di scattare. `tap`: il pulsante (`data-tap`) che il dito tocca per farlo scattare. */
export type Beat = { id: string; ms: number; side: 0 | 1; tap?: string };
/** Un capitolo: comincia col passo `from`. */
export type Chapter = { from: string; title: string; text: string };
/** `at('id')` è vero da quando quel passo è scattato. */
export type At = (id: string) => boolean;
export type Story = { beats: Beat[]; chapters: Chapter[]; labels: [string, string]; screens: [(at: At) => ReactNode, (at: At) => ReactNode] };

/** Testo che si scrive, lettera per lettera. */
export function Typed({ on, children }: { on: boolean; children: string }) {
  return <span className={cx('dm-typed', on && 'is-on')}>{Array.from(children).map((c, i) => <i key={i} style={{ '--c': i } as CSSProperties}>{c}</i>)}</span>;
}

/**
 * Il "video" del prodotto: due iPhone, uno per chi usa il servizio e uno per chi ci lavora, con l'interfaccia in HTML che va avanti da sola.
 * Parte quando entra in vista, si ferma se esce o con Pausa; i segmenti saltano ai capitoli.
 * A riposo (server, senza JS, meno movimento) mostra il finale.
 */
export function Demo({ story, id, label, title, lead }: { story: Story; id: string; label: string; title: string; lead: string }) {
  const { beats, chapters, labels, screens } = story;
  const last = beats.length;
  const [step, setStep] = useState(last);
  const [playing, setPlaying] = useState(false);
  const [seen, setSeen] = useState(false);
  const [dot, setDot] = useState<{ x: number; y: number; side: 0 | 1 } | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const touched = useRef(false); // chi ha premuto Pausa decide lui quando ripartire

  const index = useCallback((k: string) => beats.findIndex((b) => b.id === k), [beats]);
  const at: At = (k) => step > index(k);
  const next = beats[step];
  const side = next?.side ?? beats[last - 1].side;
  const starts = chapters.map((c) => index(c.from));
  const chapter = starts.findLastIndex((s) => step >= s);
  const done = step === last;

  useEffect(() => {
    const el = stage.current;
    if (!el || matchMedia(REDUCED).matches) return;
    setStep(0);
    const io = new IntersectionObserver(([e]) => {
      setSeen(e.isIntersecting);
      if (e.isIntersecting && !touched.current) { touched.current = true; setPlaying(true); }
    }, { threshold: 0.45 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = playing && seen && !done;
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setStep((s) => s + 1), beats[step].ms);
    return () => clearTimeout(t);
  }, [running, step, beats]);

  // Il dito va sul prossimo pulsante da toccare. Percentuali dello schermo: valgono anche mentre il telefono si sposta o cambia misura.
  useIsoLayoutEffect(() => {
    if (!next?.tap) { setDot(null); return; }
    const scr = stage.current?.querySelectorAll<HTMLElement>('.lp-phone-screen')[next.side];
    const b = scr?.querySelector<HTMLElement>(`[data-tap="${next.tap}"]`);
    if (!scr || !b) { setDot(null); return; }
    // offset*, non getBoundingClientRect: la pagina che entra sta ancora scorrendo.
    let x = b.offsetWidth / 2, y = b.offsetHeight / 2;
    for (let e: HTMLElement | null = b; e && e !== scr; e = e.offsetParent as HTMLElement | null) { x += e.offsetLeft; y += e.offsetTop; }
    setDot({ side: next.side, x: (x / scr.offsetWidth) * 100, y: (y / scr.offsetHeight) * 100 });
  }, [step, next]);

  const go = (k: number) => { setStep(k); setPlaying(!matchMedia(REDUCED).matches); };
  const length = (i: number) => beats.slice(starts[i], starts[i + 1] ?? last).reduce((t, b) => t + b.ms, 0);

  return (
    <Scene as="section" id={id} className="al-section al-anchor dm" aria-labelledby={`${id}-t`}>
      <div className="al-container">
        <div className="al-head">
          <Kicker>{label}</Kicker>
          <h2 id={`${id}-t`}><Words>{title}</Words></h2>
          <p>{lead}</p>
        </div>
        <div ref={stage} className={cx('dm-stage', side === 1 && 'is-second', running && 'is-running')}>
          {([0, 1] as const).map((n) => (
            <div key={n} className={cx('dm-side', `is-${n ? 'b' : 'a'}`, (side === n || done) && 'is-on')} aria-hidden="true">
              <p className="dm-label">{labels[n]}</p>
              <Phone>
                <div className="dm-screen">{screens[n](at)}</div>
                <span
                  key={dot?.side === n ? 'on' : 'off'} className={cx('dm-dot', dot?.side === n && 'is-on')}
                  style={dot?.side === n ? ({ left: `${dot.x}%`, top: `${dot.y}%`, '--press': `${Math.max(0, (next?.ms ?? 0) - 260)}ms` } as CSSProperties) : undefined}
                ><i key={step} /></span>
              </Phone>
            </div>
          ))}
          <div className="dm-mid">
            <ol className="dm-chapters">
              {chapters.map((c, i) => (
                <li key={c.title} className={cx(i === chapter && 'is-on', i < chapter && 'is-past')}><h3>{c.title}</h3><p>{c.text}</p></li>
              ))}
            </ol>
            <div className="dm-bar">
              <button type="button" className="dm-play" onClick={() => (done ? go(0) : setPlaying(!playing))}>
                <svg viewBox="0 0 16 16" aria-hidden="true">{done ? <path d="M8 2.5a5.5 5.5 0 1 1-5.2 3.7l1.5.5A4 4 0 1 0 8 4v2.5L4.2 3.3 8 0z" /> : playing ? <path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z" /> : <path d="M3.5 1.5v13L14 8z" />}</svg>
                {done ? 'Rivedi' : playing ? 'Pausa' : 'Riprendi'}
              </button>
              <div className="dm-segs">
                {chapters.map((c, i) => (
                  <button key={c.title} type="button" className={cx('dm-seg', (i < chapter || done) && 'is-full', i === chapter && !done && 'is-on')} style={{ '--ms': `${length(i)}ms` } as CSSProperties} onClick={() => go(starts[i])} aria-label={`Vai a: ${c.title}`} aria-current={i === chapter ? 'step' : undefined}><i /></button>
                ))}
              </div>
            </div>
            <p className="dm-note">Interfaccia vera, ricostruita con nomi e dati di esempio.</p>
          </div>
        </div>
      </div>
    </Scene>
  );
}
