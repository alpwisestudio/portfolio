'use client';

import type { CSSProperties, PointerEvent, ReactNode } from 'react';
import Image from 'next/image';
import { cx } from '@alpwisestudio/ui';
import rects from '../../../blender/out.json';

// Il render ha del vuoto attorno: qui la cornice coincide con il corpo del portatile (left, top, width, height in % del render).
const [X, Y, W, H] = [2.8, 6.3, 94.4, 87.4];
const pct = (left: number, top: number, width: number, height: number): CSSProperties => ({ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` });
const [sx, sy, sw, sh] = rects.mac.rect;
const render = pct((-X / W) * 100, (-Y / H) * 100, 10000 / W, 10000 / H);
const screen = pct(((sx - X) / W) * 100, ((sy - Y) / H) * 100, (sw / W) * 100, (sh / H) * 100);

/** La schermata si ingrandisce sotto il puntatore: i testi del portale diventano leggibili. */
const follow = (e: PointerEvent<HTMLDivElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
  e.currentTarget.style.setProperty('--my', `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
};

/** MacBook aperto e fermo, reso in Blender (`devices.py -- still`): lo stesso della home. `children` va nello schermo (16:10). */
export function Laptop({ children, className, lens }: { children: ReactNode; className?: string; lens?: boolean }) {
  return (
    <figure className={cx('lap', className)} style={{ aspectRatio: `${1600 * W} / ${1080 * H}` }}>
      <Image className="lap-body" style={render} src="/devices/mac-fermo.webp" alt="" width={2400} height={1620} quality={90} sizes="(max-width: 1023px) 105vw, 1440px" />
      <div className={cx('lap-screen', lens && 'is-lens')} style={screen} onPointerMove={lens ? follow : undefined}>{children}</div>
    </figure>
  );
}
