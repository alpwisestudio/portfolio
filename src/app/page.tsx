import { Fade } from '@/components/landing/Fade';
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

/** Home: sezioni nere e Ora blu alternate, con un passaggio sfumato (Fade) a ogni cambio. */
export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <Intro />
        <Fade to="blue" />
        <div data-theme="dark" className="lp-orablu"><Talk /></div>
        <Fade to="night" />
        <Services />
        <MacScene />
        <Fade to="blue" />
        <div data-theme="dark" className="lp-orablu"><Pieces /></div>
        <Fade to="night" />
        <Studio />
        <Fade to="blue" />
        <div data-theme="dark" className="lp-orablu"><Faq /></div>
        <Fade to="night" />
      </main>
      <SiteFooter />
    </>
  );
}
