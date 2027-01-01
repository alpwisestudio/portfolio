import type { Metadata } from 'next';
import Image from 'next/image';
import { Button, Kicker } from '@alpwisestudio/ui';
import { Scene, Words } from '@/components/motion';
import { d } from '@/components/motion/delay';
import { SiteFooter } from '@/components/landing/SiteFooter';
import { SiteNav } from '@/components/landing/SiteNav';
import { photos } from '@/content/site';

// Ogni indirizzo che non esiste. Next risponde 404 e aggiunge da solo `noindex`.
export const metadata: Metadata = { title: 'Pagina non trovata', robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <>
      <SiteNav />
      <main>
        <Scene as="header" className="al-photo lp-hero lp-hero-page lp-svc-hero">
          <Image className="al-photo-img" src={photos.notte.src} alt="" fill priority sizes="100vw" />
          <div className="al-container lp-page-body">
            <div data-m="fade" style={d(100)}><Kicker className="lp-hero-kicker">Errore 404</Kicker></div>
            <h1 style={d(200)}><Words>Questa pagina non c’è.</Words></h1>
            <p className="lp-hero-lead" data-m="fade-up" style={d(600)}>Il link potrebbe essere vecchio o scritto male. Dalla home trovi servizi e prodotti, oppure scrivici e ti aiutiamo noi.</p>
            <div className="lp-hero-actions" data-m="fade-up" style={d(750)}>
              <Button size="lg" href="/">Vai alla home</Button>
              <Button size="lg" variant="glass" href="/contatti">Scrivici</Button>
            </div>
          </div>
        </Scene>
      </main>
      <SiteFooter />
    </>
  );
}
