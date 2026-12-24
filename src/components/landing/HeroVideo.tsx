'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Il Monte Rosa all'alba, in loop e senza audio, su due piani: il video intero e, sopra il titolo, le sole montagne
 * (stesso fotogramma su canvas, ritagliato sul profilo delle cime `rosa-cime.png`).
 * Con meno movimento resta fermo sul primo fotogramma; il bottone lo ferma sempre.
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const front = useRef<HTMLCanvasElement>(null);
  const [on, setOn] = useState(true);
  useEffect(() => {
    const v = ref.current;
    const cv = front.current;
    if (!v || !cv) return;
    const cx = cv.getContext('2d');
    let id = 0;
    const frames = 'requestVideoFrameCallback' in v;
    const paint = () => {
      if (v.readyState > 1) cx?.drawImage(v, 0, 0, cv.width, cv.height);
      id = frames ? v.requestVideoFrameCallback(paint) : requestAnimationFrame(paint);
    };
    paint();
    const sync = () => setOn(!v.paused);
    v.addEventListener('play', sync);
    v.addEventListener('pause', sync);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { v.pause(); setOn(false); }
    else v.play().catch(() => setOn(false));
    return () => {
      if (frames) v.cancelVideoFrameCallback(id); else cancelAnimationFrame(id);
      v.removeEventListener('play', sync);
      v.removeEventListener('pause', sync);
    };
  }, []);
  const toggle = () => { const v = ref.current; if (v) { if (v.paused) v.play().catch(() => {}); else v.pause(); } };
  return (
    <>
      <div className="lp-rosa" aria-hidden="true">
        <video ref={ref} poster="/video/rosa-alba.jpg" muted loop playsInline preload="auto" tabIndex={-1}>
          <source src="/video/rosa-alba.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="lp-rosa lp-rosa-front" aria-hidden="true"><canvas ref={front} width={1280} height={720} /></div>
      <button type="button" className="lp-video-btn" onClick={toggle}>{on ? 'Ferma il video' : 'Avvia il video'}</button>
    </>
  );
}
