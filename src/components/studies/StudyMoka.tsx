'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { cx } from '@alpwisestudio/ui';
import type { Moka } from './mokaScene';

/**
 * La moka in 3D al posto dell'immagine: si gira trascinando, segue un po' lo scroll e si smonta con il bottone.
 * three.js e il modello arrivano solo quando la sezione è vicina; fino ad allora, e senza WebGL, resta l'immagine.
 */
export function StudyMoka({ src, poster, alt }: { src: string; poster: string; alt: string }) {
  const box = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), moka = useRef<Moka | null>(null);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = box.current, cv = canvas.current;
    if (!el || !cv) return;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let dead = false, asked = false, seen = false, y = scrollY;
    const ro = new ResizeObserver(() => moka.current?.resize(cv.clientWidth, cv.clientHeight));
    const load = async () => {
      asked = true;
      try {
        const { createMoka } = await import('./mokaScene');
        if (dead) return;
        const m = await createMoka(cv, src, calm);
        if (dead) { m.dispose(); return; }
        moka.current = m; ro.observe(el); m.resize(cv.clientWidth, cv.clientHeight); m.run(seen); setReady(true);
      } catch { /* niente WebGL o rete: resta l'immagine */ }
    };
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting && !asked) load(); }, { rootMargin: '600px 0px' });
    const view = new IntersectionObserver(([e]) => { seen = e.isIntersecting; moka.current?.run(seen); });
    near.observe(el); view.observe(el);
    const onScroll = () => { if (!calm && seen) moka.current?.spin((scrollY - y) * .0016); y = scrollY; };
    const lost = () => setReady(false);
    addEventListener('scroll', onScroll, { passive: true }); cv.addEventListener('webglcontextlost', lost);

    // trascinamento orizzontale; in verticale il dito continua a scorrere la pagina (touch-action: pan-y)
    let x: number | null = null;
    const down = (e: PointerEvent) => { if (e.button) return; x = e.clientX; el.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => { if (x === null) return; moka.current?.spin((e.clientX - x) * .011); x = e.clientX; };
    const up = () => { x = null; };
    el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    return () => {
      dead = true; near.disconnect(); view.disconnect(); ro.disconnect(); moka.current?.dispose(); moka.current = null;
      removeEventListener('scroll', onScroll); cv.removeEventListener('webglcontextlost', lost);
      el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up);
    };
  }, [src]);

  const toggle = () => { moka.current?.setOpen(!open); setOpen(!open); };
  return (
    <div className={cx('sd-moka', ready && 'is-ready')}>
      <div ref={box} className="sd-moka-view">
        <Image src={poster} alt={alt} fill sizes="(max-width: 767px) 100vw, 360px" draggable={false} />
        <canvas ref={canvas} aria-hidden="true" />
      </div>
      <p className="sd-moka-bar"><span>Trascina per girarla</span><button type="button" disabled={!ready} onClick={toggle}>{open ? 'Rimonta' : 'Smonta'}</button></p>
    </div>
  );
}
