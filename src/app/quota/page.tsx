import type { Metadata } from 'next';
import { JsonLd, pageLd } from '@/components/seo/JsonLd';
import { pageMetadata } from '@/components/seo/meta';
import { SiteFooter } from '@/components/landing/SiteFooter';
import { SiteNav } from '@/components/landing/SiteNav';
import {
  QuotaCta, QuotaFaq, QuotaFeatures, QuotaHero, QuotaIntro, QuotaOffice, QuotaPortal, QuotaSteps, QuotaTour, QuotaTrust,
} from '@/components/book/QuotaLanding';
import { faqLd } from '@/components/seo/JsonLd';
import { faqs } from '@/content/quota';
import { QuotaDemo } from '@/components/book/demos';

const seo = {
  path: '/quota',
  title: 'Gestionale quote e iscrizioni per scuole',
  description: 'Alpwise quota è il gestionale di iscrizioni, quote e pagamenti per scuole e associazioni. La segreteria vede chi deve cosa, i genitori pagano online e i soldi vanno alla scuola.',
};
export const metadata: Metadata = pageMetadata({ ...seo, brand: 'Alpwise quota' });

export default function QuotaPage() {
  return (
    <>
      <JsonLd data={[...pageLd({ ...seo, type: 'WebPage', name: 'Alpwise quota' }), faqLd(seo.path, faqs)]} />
      <SiteNav />
      <main>
        <QuotaHero />
        <QuotaTour />
        <QuotaIntro />
        <QuotaDemo />
        <QuotaOffice />
        <QuotaFeatures />
        <QuotaPortal />
        <QuotaSteps />
        <QuotaTrust />
        <QuotaFaq />
        <QuotaCta />
      </main>
      <SiteFooter />
    </>
  );
}
