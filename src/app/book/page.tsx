import type { Metadata } from 'next';
import '@/styles/book.css';
import { JsonLd, pageLd } from '@/components/seo/JsonLd';
import { pageMetadata } from '@/components/seo/meta';
import { SiteFooter } from '@/components/landing/SiteFooter';
import { SiteNav } from '@/components/landing/SiteNav';
import {
  BookCta, BookCustomer, BookEmails, BookEmbed, BookFaq, BookHero, BookIntro, BookMobile, BookPortal, BookSettings, BookStudio, BookTrust,
} from '@/components/book/BookLanding';
import { BookTour } from '@/components/book/BookTour';
import { BookDemo } from '@/components/book/demos';

const seo = {
  path: '/book',
  title: 'Gestionale prenotazioni per ristoranti',
  description: 'Alpwise book è il gestionale delle prenotazioni per ristoranti: i clienti prenotano dal tuo sito, tu gestisci tavoli, orari e prenotazioni dal telefono. Conferme e promemoria per email.',
};
export const metadata: Metadata = pageMetadata({ ...seo, brand: 'Alpwise book' });

export default function BookPage() {
  return (
    <>
      <JsonLd data={pageLd({ ...seo, type: 'WebPage', name: 'Alpwise book' })} />
      <SiteNav />
      <main>
        <BookHero />
        <BookTour />
        <BookIntro />
        <BookDemo />
        <BookCustomer />
        <BookEmbed />
        <BookPortal />
        <BookMobile />
        <BookStudio />
        <BookSettings />
        <BookEmails />
        <BookTrust />
        <BookFaq />
        <BookCta />
      </main>
      <SiteFooter />
    </>
  );
}
