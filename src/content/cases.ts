// I case study dello studio: i due prodotti che abbiamo costruito. Le schermate sono vere, con dati di esempio inventati.
import { shots as book } from './book';
import { shots as sales } from './sales';
import type { Shot } from '@/components/book/Shots';

export type CaseStudy = {
  id: 'book' | 'sales';
  product: string;
  title: string;
  text: string;
  sector: string;
  what: string;
  shot: Shot;
  phone: Shot;
  bar: string;
  caption: string;
  href: string;
  cta: string;
  points: string[];
};

export const cases: CaseStudy[] = [
  {
    id: 'book', product: 'Alpwise book',
    title: 'Le prenotazioni, senza il telefono che squilla.',
    text: 'Siamo partiti dal servizio di un sabato sera. Ne è nato un gestionale che il ristoratore usa dal telefono, con il widget sul suo sito.',
    sector: 'Ristorazione', what: 'Prenotazioni e portale',
    shot: book.oggi, phone: book.mOggi, bar: 'book.alpwise.studio/portale', caption: 'Schermata vera del portale, con dati di esempio',
    href: '/book', cta: 'Scopri Alpwise book',
    points: ['Il tavolo lo sceglie il sistema, niente doppie prenotazioni', 'Il modulo entra nel sito del ristorante', 'Conferma e promemoria per email'],
  },
  {
    id: 'sales', product: 'Alpwise sales',
    title: 'Le quote della scuola, senza inseguire i paganti.',
    text: 'Per le scuole e le associazioni che incassano quote ogni mese: la segreteria vede chi deve cosa, i genitori pagano dal portale e i soldi vanno direttamente alla scuola.',
    sector: 'Scuole e associazioni', what: 'Quote, iscrizioni e pagamenti',
    shot: sales.chiDeveCosa, phone: sales.mPortale, bar: 'Alpwise sales · Scuola di Danza Demo', caption: 'Schermata vera della segreteria, con una scuola di esempio',
    href: '/sales', cta: 'Scopri Alpwise sales',
    points: ['Le quote nascono da sole con l’iscrizione', 'Pagamenti con Stripe sul conto della scuola', 'Solleciti con il link per pagare e ricevute in PDF'],
  },
];
