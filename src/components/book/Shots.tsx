'use client';

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import { cx } from '@alpwisestudio/ui';
import { Phone } from '@/components/landing/Devices';
import { Laptop } from './Laptop';

export type Shot = { src: string; alt: string; w: number; h: number; focus?: string };

/** Le schermate hanno testi piccoli: qualità più alta del default (75), ammessa in next.config.ts. */
export const SHOT_QUALITY = 90;
const num = (i: number) => String(i + 1).padStart(2, '0');

/** Schermata desktop dentro il MacBook. Le schermate sono 16:10, come lo schermo. */
export function LaptopShot({ shot, priority, className }: { shot: Shot; priority?: boolean; className?: string }) {
  return (
    <Laptop className={className} lens>
      <Image src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} priority={priority} quality={SHOT_QUALITY} sizes="(max-width: 860px) 100vw, 70vw" />
    </Laptop>
  );
}

/** Schermata del telefono dentro l'iPhone reso in Blender (lo stesso della home). Lo schermo taglia il fondo della schermata: `focus` sceglie un'altra parte. */
export function PhoneShot({ shot, priority, className }: { shot: Shot; priority?: boolean; className?: string }) {
  return (
    <figure className={cx('bk-phone', className)}>
      <Phone>
        <Image className="bk-phone-shot" style={shot.focus ? { objectPosition: shot.focus } : undefined} src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} priority={priority} quality={SHOT_QUALITY} sizes="(max-width: 860px) 70vw, 320px" />
      </Phone>
    </figure>
  );
}

/** Con il movimento attivo le schermate cambiano scorrendo (prodotti.css); altrimenti solo con un clic. */
const LIVE = '(min-height: 560px) and (prefers-reduced-motion: no-preference)';

/**
 * Più schermate nello stesso MacBook. Con il movimento attivo il blocco resta fermo sullo schermo e ogni tratto di scroll apre
 * la schermata dopo sopra quella prima; un clic porta al punto giusto. Tastiera: frecce sinistra e destra.
 */
export function ShotTabs({ tabs, label }: { tabs: { id: string; label: string; text: string; shot: Shot }[]; label: string }) {
  const n = tabs.length;
  const [{ on, prev }, setView] = useState({ on: 0, prev: -1 });
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const show = useCallback((k: number) => setView((v) => (v.on === k ? v : { on: k, prev: v.on })), []);

  /** Da dove parte e quanto è lungo il tratto in cui il blocco resta fermo. */
  const track = () => {
    const r = root.current!.getBoundingClientRect(), top = parseFloat(getComputedStyle(pin.current!).top) || 0;
    return { start: r.top + scrollY - top, length: r.height - pin.current!.offsetHeight };
  };

  useEffect(() => {
    const mq = matchMedia(LIVE);
    let raf = 0;
    const update = () => {
      raf = 0;
      if (!mq.matches || !root.current) return;
      const { start, length } = track();
      if (length <= 0) return;
      const p = Math.min(0.9999, Math.max(0, (scrollY - start) / length)) * n;
      root.current.style.setProperty('--tp', (p % 1).toFixed(3));
      show(Math.floor(p));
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
  }, [n, show]);

  // Su telefono le linguette scorrono di lato: quella attiva resta in vista.
  useEffect(() => {
    const l = list.current, t = l?.children[on] as HTMLElement | undefined;
    if (l && t && l.scrollWidth > l.clientWidth) l.scrollTo({ left: t.offsetLeft - l.offsetLeft - (l.clientWidth - t.offsetWidth) / 2, behavior: matchMedia(LIVE).matches ? 'smooth' : 'instant' });
  }, [on]);

  const pick = (k: number) => {
    show(k);
    if (!matchMedia(LIVE).matches) return;
    const { start, length } = track();
    if (length > 0) scrollTo({ top: start + (length * (k + 0.5)) / n, behavior: 'instant' });
  };
  const move = (k: number) => {
    const t = (k + n) % n;
    pick(t);
    document.getElementById(`${id}-t${t}`)?.focus({ preventScroll: true });
  };
  return (
    <div ref={root} className="bk-tabs" style={{ '--n': n } as CSSProperties}>
      <div ref={pin} className="bk-tabs-pin">
        <div ref={list} className="bk-tablist" role="tablist" aria-label={label}>
          {tabs.map((t, i) => (
            <button
              key={t.id} id={`${id}-t${i}`} type="button" role="tab" aria-selected={on === i} aria-controls={`${id}-p${i}`} tabIndex={on === i ? 0 : -1}
              className={cx('bk-tab', i < on && 'is-past')} onClick={() => pick(i)}
              onKeyDown={(e) => { if (e.key === 'ArrowRight') move(i + 1); if (e.key === 'ArrowLeft') move(i - 1); }}
            >
              <span className="bk-tab-n">{num(i)}</span>
              <span className="bk-tab-l">{t.label}</span>
              <span className="bk-tab-t">{t.text}</span>
            </button>
          ))}
        </div>
        <div className="bk-tabpanels">
          <Laptop lens>
            {tabs.map((t, i) => (
              <div key={t.id} id={`${id}-p${i}`} role="tabpanel" aria-labelledby={`${id}-t${i}`} className={cx('bk-tabpanel', i === on && 'is-on', i === prev && 'is-prev', prev > on && 'is-back')}>
                <Image src={t.shot.src} alt={t.shot.alt} width={t.shot.w} height={t.shot.h} quality={SHOT_QUALITY} sizes="(max-width: 1023px) 100vw, 1000px" />
              </div>
            ))}
          </Laptop>
          {/* Su telefono e tablet le linguette hanno solo il nome: la spiegazione sta qui sotto, in grande. */}
          <p key={on} className="bk-tab-big" aria-hidden="true"><b>{num(on)}</b>{tabs[on].text}</p>
        </div>
      </div>
    </div>
  );
}
