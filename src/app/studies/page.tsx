import type { Metadata } from 'next';
import Image from 'next/image';
import { Button, Kicker } from '@alpwisestudio/ui';
import { JsonLd, pageLd } from '@/components/seo/JsonLd';
import { pageMetadata } from '@/components/seo/meta';
import { Scene, Words } from '@/components/motion';
import { d } from '@/components/motion/delay';
import { SiteFooter } from '@/components/landing/SiteFooter';
import { SiteNav } from '@/components/landing/SiteNav';
import { StudyPanel } from '@/components/studies/StudyPanel';
import { photos } from '@/content/site';
import { studies } from '@/content/studies';
import '@/styles/studies.css';

const seo = { path: '/studies', title: 'Case study', description: 'Due progetti dimostrativi di Alpwise Studio, visti da vicino: un sito di prodotto in 3D e il sito di un festival. I marchi sono inventati, i siti funzionano davvero.' };
export const metadata: Metadata = pageMetadata(seo);

export default function StudiesPage() {
  return (
    <>
      <JsonLd data={pageLd({ ...seo, type: 'CollectionPage', name: seo.title })} />
      <SiteNav />
      <main>
        <Scene as="header" className="al-photo lp-hero lp-hero-page st-hero">
          <Image className="al-photo-img" src={photos.notte.src} alt="" fill priority sizes="100vw" />
          <div className="al-container lp-page-body">
            <div data-m="fade" style={d(100)}><Kicker className="lp-hero-kicker">Case study</Kicker></div>
            <h1 style={d(200)}><Words>Due progetti,{<br key="b" />}visti da vicino.</Words></h1>
            <p className="lp-hero-lead" data-m="fade-up" style={d(600)}>Sono progetti dimostrativi: i marchi sono inventati, i siti funzionano davvero. Aprili e scorri.</p>
          </div>
        </Scene>
        <div className="st-stack">
          {studies.map((s, i) => <StudyPanel key={s.id} study={s} priority={i === 0} />)}
        </div>
        <Scene as="section" className="st-end" aria-label="Contatti">
          <div className="al-container">
            <h2><Words>Il prossimo può essere il tuo.</Words></h2>
            <Button size="lg" href="/contatti">Prenota 30 minuti</Button>
          </div>
        </Scene>
      </main>
      <SiteFooter />
    </>
  );
}
