import type { Metadata } from 'next';
import { JsonLd, pageLd } from '@/components/seo/JsonLd';
import { pageMetadata } from '@/components/seo/meta';
import { CasesCta, CasesHero, CasesList } from '@/components/landing/CaseStudies';
import { SiteFooter } from '@/components/landing/SiteFooter';
import { SiteNav } from '@/components/landing/SiteNav';

const seo = {
  path: '/case-study',
  title: 'Case study: Alpwise book e Alpwise sales',
  description: 'I due prodotti costruiti dallo studio: Alpwise book, le prenotazioni per i ristoranti, e Alpwise sales, quote e pagamenti per scuole e associazioni. Schermate vere, con dati di esempio.',
};
export const metadata: Metadata = pageMetadata(seo);

export default function CaseStudyPage() {
  return (
    <>
      <JsonLd data={pageLd({ ...seo, type: 'CollectionPage', name: seo.title })} />
      <SiteNav />
      <main>
        <CasesHero />
        <CasesList />
        <CasesCta />
      </main>
      <SiteFooter />
    </>
  );
}
