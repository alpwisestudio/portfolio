import type { ReactNode } from 'react';
import { cx } from '@alpwisestudio/ui';

/** Portatile in 2D, di fronte: schermo con tacca e telecamera, cerniera e base con l'incavo. `children` va nello schermo (16:10). */
export function Laptop({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <figure className={cx('lap', className)}>
      <div className="lap-lid">
        <div className="lap-bezel">
          <div className="lap-menubar" aria-hidden="true"><i className="lap-notch"><b /></i></div>
          <div className="lap-screen">{children}</div>
        </div>
      </div>
      <div className="lap-base" aria-hidden="true"><i /></div>
    </figure>
  );
}
