'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Una piccola scena a passi: parte quando il riquadro entra in vista e si ferma sull'ultimo passo.
 * A riposo (server, senza JS, meno movimento) è già all'ultimo passo, quindi completa. `replay` la fa ripartire.
 * `times` sono i ms da aspettare prima di ogni passo.
 */
export function useSteps<T extends HTMLElement>(times: readonly number[], threshold = 0.45) {
  const last = times.length;
  const ref = useRef<T>(null);
  const [step, setStep] = useState(last);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const running = useRef(false);

  const replay = useCallback(() => {
    if (running.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    running.current = true;
    timers.current.forEach(clearTimeout);
    setStep(0);
    let t = 0;
    timers.current = times.map((ms, i) => {
      t += ms;
      return setTimeout(() => { setStep(i + 1); if (i === times.length - 1) running.current = false; }, t);
    });
  }, [times]);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top > innerHeight * 0.6) setStep(0);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { replay(); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => { io.disconnect(); timers.current.forEach(clearTimeout); running.current = false; setStep(last); };
  }, [replay, threshold, last]);

  return { ref, step, replay, done: step === last };
}
