import type { Metadata } from 'next';
import { Faq } from '@/components/landing/Faq';
import { Hero } from '@/components/landing/Hero';
import { Intro } from '@/components/landing/Intro';
import { MacScene } from '@/components/landing/MacScene';
import { Pieces } from '@/components/landing/Pieces';
import { Services } from '@/components/landing/Services';
import { SiteFooter } from '@/components/landing/SiteFooter';
import { SiteNav } from '@/components/landing/SiteNav';
import { Studio } from '@/components/landing/Studio';
import { Talk } from '@/components/landing/Talk';

export const metadata: Metadata = { alternates: { canonical: '/' } };

/** Home: tutta sul nero Notte. Il ritmo lo danno lo spazio, le foto e le scene, non il colore di fondo. */
export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <Intro />
        <Talk />
        <Services />
        <MacScene />
        <Pieces />
        <Studio />
        <Faq />
      </main>
      <SiteFooter />
    </>
  );
}
