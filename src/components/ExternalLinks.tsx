'use client';

import { useEffect } from 'react';

/** Apre in una nuova scheda i link esterni (https://…) dentro `selector`. Il footer del design system non ha l'opzione `target`. */
export function ExternalLinks({ selector }: { selector: string }) {
  useEffect(() => {
    document.querySelectorAll<HTMLAnchorElement>(`${selector} a[href^="http"]`).forEach((a) => {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    });
  }, [selector]);
  return null;
}
