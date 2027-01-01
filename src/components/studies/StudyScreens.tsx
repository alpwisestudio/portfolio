'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import type { Scene } from '@/content/studies';

/**
 * Il sito su monitor, portatile, tablet e telefono, in colonna. La sezione resta ferma e lo scroll passa da uno all'altro;
 * i nomi a destra portano allo stesso punto. Con meno movimento, o su schermi bassi, non si ferma niente: restano i nomi.
 */
export function StudyScreens({ screens }: { screens: Scene[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(0);
  const last = screens.length - 1;
  const room = (el: HTMLElement) => { const r = el.offsetHeight - innerHeight; return r > innerHeight * 0.5 ? r : 0; }; // 0: la sezione non è bloccata

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = room(el);
      if (r) setOn(Math.round(Math.max(0, Math.min(1, -el.getBoundingClientRect().top / r)) * last));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, [last]);

  const go = (i: number) => {
    const el = ref.current;
    const r = el ? room(el) : 0;
    if (el && r) scrollTo({ top: el.getBoundingClientRect().top + scrollY + (r * i) / last, behavior: 'smooth' });
    else setOn(i);
  };

  return (
    <div ref={ref} className="sd-screens">
      <div className="sd-pin">
        <h2 className="sr-only">Su ogni schermo</h2>
        <p className="sd-count" aria-hidden="true">0{on + 1} / 0{screens.length}</p>
        <span className="sd-word" aria-hidden="true">Su ogni</span>
        <div className="sd-window">
          <div className="sd-track" style={{ '--on': on } as CSSProperties}>
            {screens.map((s, i) => (
              <div key={s.src} className="sd-screen" aria-hidden={i !== on}>
                <Image src={s.src} alt={s.alt} fill quality={90} sizes="(max-width: 1100px) 100vw, 760px" />
              </div>
            ))}
          </div>
        </div>
        <span className="sd-word" aria-hidden="true">schermo</span>
        <div className="sd-list" role="group" aria-label="Scegli lo schermo">
          {screens.map((s, i) => <button key={s.src} type="button" aria-pressed={i === on} onClick={() => go(i)}>{s.label}</button>)}
        </div>
      </div>
    </div>
  );
}
