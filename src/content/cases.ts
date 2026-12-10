// I case study dello studio: i due prodotti che abbiamo costruito. Le schermate sono vere, con dati di esempio inventati.
import { shots as book } from './book';
import { shots as quota } from './quota';
import { shots as sales } from './sales';
import type { Shot } from '@/components/book/Shots';

export type CaseStudy = {
  id: 'book' | 'quota' | 'sales';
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
    id: 'quota', product: 'Alpwise quota',
    title: 'Le quote della scuola, senza inseguire i paganti.',
    text: 'Per le scuole e le associazioni che incassano quote ogni mese: la segreteria vede chi deve cosa, i genitori pagano dal portale e i soldi vanno direttamente alla scuola.',
    sector: 'Scuole e associazioni', what: 'Quote, iscrizioni e pagamenti',
    shot: quota.chiDeveCosa, phone: quota.mPortale, bar: 'Alpwise quota · Scuola di Danza Demo', caption: 'Schermata vera della segreteria, con una scuola di esempio',
    href: '/quota', cta: 'Scopri Alpwise quota',
    points: ['Le quote nascono da sole con l’iscrizione', 'Pagamenti con Stripe sul conto della scuola', 'Solleciti con il link per pagare e ricevute in PDF'],
  },
  {
    id: 'sales', product: 'Alpwise sales',
    title: 'I clienti seguiti, non fogli Excel.',
    text: 'Per chi vende al telefono: chiamate a freddo, trattative, proposte su WhatsApp e contratti in un posto solo, con ogni agente che vede il proprio lavoro.',
    sector: 'Vendite e agenzie', what: 'CRM: chiamate, trattative e contratti',
    shot: sales.trattative, phone: sales.mTrattative, bar: 'Alpwise sales · CRM di esempio', caption: 'Schermata vera del CRM, con clienti di esempio',
    href: '/sales', cta: 'Scopri Alpwise sales',
    points: ['Dalla trattativa nasce il contratto già compilato', 'La proposta diventa un PDF per WhatsApp', 'Ognuno vede solo il proprio lavoro'],
  },
];
