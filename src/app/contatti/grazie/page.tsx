import type { Metadata } from 'next';
import Image from 'next/image';
import { Button, Kicker } from '@alpwisestudio/ui';
import { Scene, Words } from '@/components/motion';
import { d } from '@/components/motion/delay';
import { pageMetadata } from '@/components/seo/meta';
import { SiteFooter } from '@/components/landing/SiteFooter';
import { SiteNav } from '@/components/landing/SiteNav';
import { contact, photos } from '@/content/site';

// Pagina che il modulo contatti apre dopo un invio riuscito. Google Ads la usa per contare i contatti
// (conversione "richiesta di contatto"): per questo ha un indirizzo suo. Fuori da indice e sitemap.
const seo = { path: '/contatti/grazie', title: 'Messaggio inviato', description: 'Abbiamo ricevuto il tuo messaggio. Ti rispondiamo entro un giorno lavorativo.' };
export const metadata: Metadata = { ...pageMetadata(seo), robots: { index: false, follow: true } };

export default function GraziePage() {
  return (
    <>
      <SiteNav />
      <main>
        <Scene as="header" className="al-photo lp-hero lp-hero-page lp-svc-hero">
          <Image className="al-photo-img" src={photos.notte.src} alt="" fill priority sizes="100vw" />
          <div className="al-container lp-page-body">
            <div data-m="fade" style={d(100)}><Kicker className="lp-hero-kicker">Messaggio inviato</Kicker></div>
            <h1 style={d(200)}><Words>Grazie, ci sentiamo presto.</Words></h1>
            <p className="lp-hero-lead" data-m="fade-up" style={d(600)}>
              Ti rispondiamo entro un giorno lavorativo. Risponde una persona, non un bot.
              {contact.email && <> Se ti viene in mente altro, scrivici a {contact.email}.</>}
            </p>
            <div className="lp-hero-actions" data-m="fade-up" style={d(750)}>
              <Button size="lg" href="/">Torna alla home</Button>
              <Button size="lg" variant="glass" href="/book">Scopri Alpwise book</Button>
            </div>
          </div>
        </Scene>
      </main>
      <SiteFooter />
    </>
  );
}
