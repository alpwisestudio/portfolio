'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Button, cx, Kicker } from '@alpwisestudio/ui';
import { Scene, Words } from '@/components/motion';
import { SHOT_QUALITY } from '@/components/book/Shots';
import { cases } from '@/content/cases';
import { macFrames, macRect, Phone } from './Devices';

const LAST = macFrames - 1;
const src = (i: number) => `/devices/mac-${String(i).padStart(2, '0')}.webp`;
const OPEN_AT = 0.62; // parte dello scorrimento che serve ad aprire il portatile: il resto lo lascia fermo, aperto

/**
 * I prodotti: il MacBook si apre con lo scroll (fotogrammi resi in Blender, disegnati su canvas), poi l'iPhone gli si affianca
 * e si sceglie il prodotto. Senza JS o con meno movimento c'è subito l'ultimo fotogramma, già aperto.
 */
export function MacScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);
  const [open, setOpen] = useState(true);
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const c = cases[i];
  const show = (k: number) => { if (k !== i) { setPrev(i); setI(k); } };

  useEffect(() => {
    const el = wrap.current, cv = canvas.current, ctx = cv?.getContext('2d');
    if (!el || !cv || !ctx || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const frames: (HTMLImageElement | undefined)[] = [];
    let raf = 0, drawn = -1, dead = false;
    const draw = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - innerHeight)));
      const want = Math.round(Math.min(1, p / OPEN_AT) * LAST);
      setOpen(want === LAST);
      // il fotogramma pronto più vicino: durante il caricamento il movimento resta fluido
      let f = -1;
      for (let k = 0; k <= LAST && f < 0; k++) f = frames[want - k] ? want - k : frames[want + k] ? want + k : -1;
      if (f < 0 || f === drawn) return;
      drawn = f;
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.drawImage(frames[f]!, 0, 0, cv.width, cv.height);
      setLive(true);
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(draw); };
    const load = async () => {
      // prima uno ogni otto, poi gli altri
      const order = [...Array(LAST + 1).keys()].sort((a, b) => Number(a % 8 !== 0) - Number(b % 8 !== 0) || a - b);
      const next = async () => {
        while (order.length && !dead) {
          const k = order.shift()!, im = new window.Image();
          im.src = src(k);
          try { await im.decode(); frames[k] = im; drawn = -1; ask(); } catch { /* fotogramma mancante: si usa il più vicino */ }
        }
      };
      await Promise.all([next(), next(), next(), next()]);
    };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); load(); } }, { rootMargin: '1800px 0px' });
    io.observe(el);
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    return () => { dead = true; io.disconnect(); cancelAnimationFrame(raf); removeEventListener('scroll', ask); removeEventListener('resize', ask); };
  }, []);

  const onKey = (e: React.KeyboardEvent) => {
    const to = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
    if (to === null) return;
    const k = (to + cases.length) % cases.length;
    show(k);
    document.getElementById(`mac-tab-${cases[k].id}`)?.focus();
  };

  return (
    <div ref={wrap} className="lp-mac">
      <Scene as="section" id="prodotti" className={cx('lp-mac-pin', open && 'is-open')} aria-labelledby="mac-t">
        <div className="lp-mac-head">
          <Kicker className="lp-kicker-sub">Prodotti</Kicker>
          <h2 id="mac-t"><Words>Tre gestionali, già pronti.</Words></h2>
        </div>
        <div className="lp-mac-stage" id="mac-panel" role="tabpanel" aria-labelledby={`mac-tab-${c.id}`}>
          <div className="lp-mac-device">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={cx('lp-mac-still', live && 'is-off')} src={src(LAST)} alt="" width={1600} height={1080} loading="lazy" />
            <canvas ref={canvas} width={1600} height={1080} aria-hidden="true" />
            <div className="lp-mac-screen" style={macRect}>
              {cases.map((p, k) => (
                <Image
                  key={p.id} src={p.shot.src} alt={k === i ? p.shot.alt : ''} aria-hidden={k !== i} width={p.shot.w} height={p.shot.h} quality={SHOT_QUALITY} sizes="(max-width: 860px) 70vw, 780px"
                  className={cx('lp-screen', k === i && 'is-on', k === i && prev !== null && 'is-opening', k === prev && 'is-prev')}
                />
              ))}
            </div>
          </div>
          <Phone className="lp-mac-phone">
            <div className="lp-phone-shots">
              {cases.map((p, k) => (
                <Image
                  key={p.id} src={p.phone.src} alt={k === i ? p.phone.alt : ''} aria-hidden={k !== i} width={p.phone.w} height={p.phone.h} quality={SHOT_QUALITY} sizes="260px"
                  className={cx('lp-screen', k === i && 'is-on', k === i && prev !== null && 'is-opening', k === prev && 'is-prev')}
                />
              ))}
            </div>
          </Phone>
        </div>
        <div className="lp-mac-foot">
          <div className="lp-mac-tabs" role="tablist" aria-label="Prodotti Alpwise" onKeyDown={onKey}>
            {cases.map((p, k) => (
              <button key={p.id} id={`mac-tab-${p.id}`} type="button" role="tab" aria-selected={k === i} aria-controls="mac-panel" tabIndex={k === i ? 0 : -1} className={cx('lp-mac-tab', k === i && 'is-on')} onClick={() => show(k)}>
                <span>{p.product}</span><small>{p.sector}</small>
              </button>
            ))}
          </div>
          <Button variant="glass" size="lg" href={c.href} arrow>{c.cta}</Button>
        </div>
      </Scene>
    </div>
  );
}
