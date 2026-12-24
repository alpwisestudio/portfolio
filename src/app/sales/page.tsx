import type { Metadata } from 'next';
import { JsonLd, faqLd, pageLd } from '@/components/seo/JsonLd';
import { pageMetadata } from '@/components/seo/meta';
import { SiteFooter } from '@/components/landing/SiteFooter';
import { SiteNav } from '@/components/landing/SiteNav';
import {
  SalesCta, SalesFaq, SalesFeatures, SalesFlow, SalesHero, SalesIntro, SalesProposal, SalesScreens, SalesTour, SalesTrust,
} from '@/components/book/SalesLanding';
import { faqs } from '@/content/sales';
import { SalesDemo } from '@/components/book/demos';

const seo = {
  path: '/sales',
  title: 'Alpwise sales, il CRM per chi vende al telefono',
  description: 'Alpwise sales: chiamate a freddo, trattative, proposte in PDF su WhatsApp e contratti in un posto solo. Ogni agente vede il proprio lavoro, dal computer e dal telefono.',
};
export const metadata: Metadata = pageMetadata(seo);

export default function SalesPage() {
  return (
    <>
      <JsonLd data={[...pageLd({ ...seo, type: 'WebPage', name: seo.title }), faqLd(seo.path, faqs)]} />
      <SiteNav />
      <main>
        <SalesHero />
        <SalesTour />
        <SalesIntro />
        <SalesDemo />
        <SalesFlow />
        <SalesScreens />
        <SalesFeatures />
        <SalesProposal />
        <SalesTrust />
        <SalesFaq />
        <SalesCta />
      </main>
      <SiteFooter />
    </>
  );
}
