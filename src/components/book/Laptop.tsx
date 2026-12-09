import type { ReactNode } from 'react';
import { cx } from '@alpwisestudio/ui';

/** Tasti per riga: ogni numero è la larghezza relativa del tasto. Disposizione di una tastiera ISO a sei righe. */
const KEYS: number[][] = [
  [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.4],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.6],
  [1.55, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.45],
  [1.8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.2],
  [2.3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.7],
  [1.15, 1.15, 1.15, 5.2, 1.15, 1.15, 0.8, 0.8, 0.8],
];

/** Portatile in CSS 3D: schermo con tacca, tastiera, trackpad, altoparlanti e porte sul lato. `children` va nello schermo (16:10). */
export function Laptop({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <figure className={cx('lap', className)}>
      <div className="lap-scene">
        <div className="lap-model">
          <div className="lap-lid">
            <div className="lap-lid-back" aria-hidden="true" />
            <div className="lap-bezel">
              <div className="lap-menubar" aria-hidden="true"><i className="lap-notch"><b /></i></div>
              <div className="lap-screen">{children}</div>
              <div className="lap-glass" aria-hidden="true" />
            </div>
          </div>
          <div className="lap-base" aria-hidden="true">
            <div className="lap-deck">
              <i className="lap-hinge" />
              <i className="lap-grille is-l" />
              <i className="lap-grille is-r" />
              <div className="lap-keys">
                {KEYS.map((row, r) => (
                  <div key={r} className={cx('lap-row', r === 0 && 'is-fn')}>
                    {row.map((w, k) => <i key={k} className="lap-key" style={{ flexGrow: w }} />)}
                  </div>
                ))}
              </div>
              <i className="lap-pad" />
            </div>
            <i className="lap-front" />
            <i className="lap-side"><b /><b /><b /></i>
          </div>
        </div>
        <i className="lap-shadow" aria-hidden="true" />
      </div>
    </figure>
  );
}
