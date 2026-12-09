'use client';

import { useId, useState } from 'react';
import Image from 'next/image';
import { cx } from '@alpwisestudio/ui';

export type Shot = { src: string; alt: string; w: number; h: number };

/** Le schermate hanno testi piccoli: qualità più alta del default (75), ammessa in next.config.ts. */
const SHOT_QUALITY = 90;

/** Schermata desktop dentro un portatile: cornice scura con la telecamera, e la base sotto. Le schermate sono 16:10, come lo schermo. */
export function LaptopShot({ shot, priority, className }: { shot: Shot; priority?: boolean; className?: string }) {
  return (
    <figure className={cx('bk-laptop', className)}>
      <div className="bk-laptop-lid">
        <Image src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} priority={priority} quality={SHOT_QUALITY} sizes="(max-width: 860px) 100vw, 70vw" />
      </div>
      <div className="bk-laptop-base" aria-hidden="true" />
    </figure>
  );
}

/** Schermata del telefono dentro uno smartphone: cornice sottile, isola in alto e i tasti sul lato. */
export function PhoneShot({ shot, priority, className }: { shot: Shot; priority?: boolean; className?: string }) {
  return (
    <figure className={cx('bk-phone', className)}>
      <i className="bk-phone-island" aria-hidden="true" />
      <Image src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} priority={priority} quality={SHOT_QUALITY} sizes="(max-width: 860px) 70vw, 320px" />
    </figure>
  );
}

/** Più schermate nello stesso riquadro, scelte con le linguette. Tastiera: frecce sinistra e destra. */
export function ShotTabs({ tabs, label }: { tabs: { id: string; label: string; text: string; shot: Shot }[]; label: string }) {
  const [on, setOn] = useState(0);
  const id = useId();
  const move = (k: number) => {
    const n = (k + tabs.length) % tabs.length;
    setOn(n);
    document.getElementById(`${id}-t${n}`)?.focus();
  };
  return (
    <div className="bk-tabs">
      <div className="bk-tablist" role="tablist" aria-label={label}>
        {tabs.map((t, i) => (
          <button
            key={t.id} id={`${id}-t${i}`} type="button" role="tab" aria-selected={on === i} aria-controls={`${id}-p${i}`} tabIndex={on === i ? 0 : -1}
            className="bk-tab" onClick={() => setOn(i)}
            onKeyDown={(e) => { if (e.key === 'ArrowRight') move(i + 1); if (e.key === 'ArrowLeft') move(i - 1); }}
          >
            <span className="bk-tab-n">{String(i + 1).padStart(2, '0')}</span>
            <span className="bk-tab-l">{t.label}</span>
            <span className="bk-tab-t">{t.text}</span>
          </button>
        ))}
      </div>
      <div className="bk-tabpanels">
        {tabs.map((t, i) => (
          <div key={t.id} id={`${id}-p${i}`} role="tabpanel" aria-labelledby={`${id}-t${i}`} hidden={on !== i} className="bk-tabpanel">
            <LaptopShot shot={t.shot} />
          </div>
        ))}
      </div>
    </div>
  );
}
