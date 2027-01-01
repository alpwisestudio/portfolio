import type { MetadataRoute } from 'next';
import { products, serviceHref, services, siteUrl } from '@/content/site';
import { studies, studyHref } from '@/content/studies';

// Generato in build come /sitemap.xml. Aggiungi qui ogni nuova pagina pubblica (privacy e cookie restano fuori).
// Solo gli indirizzi: Google ignora priority e changefreq, e di lastmod si fida solo se è la data vera dell'ultima modifica.
const paths = ['', ...services.map(serviceHref), ...products.map((p) => p.href), '/studies', ...studies.map(studyHref), '/contatti'];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
