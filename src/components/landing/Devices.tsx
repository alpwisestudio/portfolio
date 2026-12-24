import type { CSSProperties, ReactNode } from 'react';
import Image from 'next/image';
import { cx } from '@alpwisestudio/ui';
import rects from '../../../blender/out.json';

/** Misure dello schermo dentro il render (blender/devices.py), in percentuale. */
const box = ([left, top, width, height]: number[]): CSSProperties => ({ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` });
export const macRect = box(rects.mac.rect);
export const macFrames = rects.mac.frames;

/** iPhone di fronte reso in Blender; `children` è lo schermo, HTML vero sotto la barra di stato. */
export function Phone({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cx('lp-phone', className)}>
      <Image src="/devices/iphone.webp" alt="" width={900} height={1800} sizes="(max-width: 860px) 80vw, 420px" />
      <div className="lp-phone-screen" style={box(rects.phone)}>
        <div className="lp-phone-bar" aria-hidden="true"><span>9:41</span><i /></div>
        {children}
      </div>
    </div>
  );
}
