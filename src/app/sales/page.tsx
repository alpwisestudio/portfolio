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
  title: 'CRM per agenti e vendita al telefono',
  description: 'Alpwise sales è il CRM per chi vende al telefono: chiamate a freddo, trattative, proposte in PDF su WhatsApp e contratti in un posto solo.',
};
export const metadata: Metadata = pageMetadata({ ...seo, brand: 'Alpwise sales' });

export default function SalesPage() {
  return (
    <>
      <JsonLd data={[...pageLd({ ...seo, type: 'WebPage', name: 'Alpwise sales' }), faqLd(seo.path, faqs)]} />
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
