import type { Metadata } from 'next';
import { site } from '@/content/site';

// L'anteprima social è una per tutto il sito (app/opengraph-image.tsx). Va ripetuta qui: `openGraph` di una pagina
// sostituisce per intero quello del layout, immagine compresa.
const images = [{ url: '/opengraph-image', width: 1200, height: 630, alt: site.name }];

/** Metadata di una pagina interna: titolo seguito da `brand`, descrizione, canonical e anteprime social. */
export function pageMetadata({ path, title, description, brand = site.name }: { path: string; title: string; description: string; brand?: string }): Metadata {
  const full = `${title} · ${brand}`;
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', locale: site.locale, siteName: site.name, url: path, title: full, description, images },
    twitter: { card: 'summary_large_image', title: full, description, images },
  };
}
