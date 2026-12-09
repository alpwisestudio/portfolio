import type { Metadata } from 'next';
import { JsonLd, pageLd } from '@/components/seo/JsonLd';
import { pageMetadata } from '@/components/seo/meta';
import { SiteFooter } from '@/components/landing/SiteFooter';
import { SiteNav } from '@/components/landing/SiteNav';
import {
  SalesCta, SalesFaq, SalesFeatures, SalesHero, SalesIntro, SalesOffice, SalesPortal, SalesSteps, SalesTour, SalesTrust,
} from '@/components/book/SalesLanding';
import { faqLd } from '@/components/seo/JsonLd';
import { faqs } from '@/content/sales';

const seo = {
  path: '/sales',
  title: 'Alpwise sales, quote e iscrizioni per scuole',
  description: 'Alpwise sales: iscrizioni, quote e pagamenti per scuole e associazioni. La segreteria vede chi deve cosa, i genitori pagano online dal portale e i soldi arrivano direttamente alla scuola.',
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
        <SalesOffice />
        <SalesFeatures />
        <SalesPortal />
        <SalesSteps />
        <SalesTrust />
        <SalesFaq />
        <SalesCta />
      </main>
      <SiteFooter />
    </>
  );
}
