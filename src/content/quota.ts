// Contenuti della pagina /quota e delle sezioni prodotto. Le schermate (public/quota) vengono dall'app vera, con la "Scuola di Danza Demo":
// scuola, famiglie e importi sono inventati. Le rifà alpwise-portfolio/scripts/quota-shots.mjs (da lanciare con quota in locale).
import type { Shot } from '@/components/book/Shots';
import type { TourScreen } from './book';

const desk = (name: string, alt: string): Shot => ({ src: `/quota/${name}.webp`, alt, w: 4320, h: 2700 });
const phone = (name: string, alt: string): Shot => ({ src: `/quota/${name}.webp`, alt, w: 1560, h: 3376 });

export const shots = {
  chiDeveCosa: desk('chi-deve-cosa', 'Alpwise quota, schermata Chi deve cosa: incassato, da incassare, quote scadute e l’elenco delle quote con stato e azioni'),
  quota: desk('quota', 'Scheda di una quota scaduta: registra il pagamento in contanti, POS o bonifico, solleciti e IBAN con causale'),
  iscrizione: desk('nuova-iscrizione', 'Nuova iscrizione: allievo, corso e piano, con l’anteprima delle quote e delle scadenze che nasceranno'),
  persone: desk('persone', 'Allievi e paganti: elenco con ricerca, e il pagante di ogni allievo'),
  corsi: desk('corsi', 'Corsi e quote: i piani di quota di ogni corso, con rate, giorno di scadenza e totale'),
  portale: desk('portale', 'Portale del pagante: quanto c’è da pagare, le quote scadute e quelle in arrivo, per ogni figlio'),
  mPortale: phone('m-portale', 'Portale del pagante dal telefono: da pagare, scadute e quote di ogni figlio'),
  mChiDeveCosa: phone('m-chi-deve-cosa', 'Chi deve cosa dal telefono: numeri del giorno, filtri e quote'),
};

// Il giro nella segreteria sotto l'apertura di /quota, come quello di Alpwise book: x e y in percentuale della schermata.
export const tour: TourScreen[] = [
  {
    label: 'Chi deve cosa', shot: shots.chiDeveCosa,
    points: [
      { x: 64, y: 25, side: 'right', title: 'I conti della scuola in quattro numeri', text: 'Da incassare, incassati, quote scadute e in elaborazione.' },
      { x: 41, y: 42, side: 'right', title: 'Filtri per stato, corso e mese', text: 'Trovi subito chi è scaduto, o chi non ha ancora pagato.' },
      { x: 36, y: 59, side: 'right', title: 'Sollecito a tutte le scadute', text: 'Un clic e parte il messaggio con il link per pagare ogni quota.' },
      { x: 94, y: 73, side: 'left', title: 'Segni un pagamento in due clic', text: 'Contanti, POS o bonifico: lo stato cambia subito.' },
    ],
  },
  {
    label: 'Una quota', shot: shots.quota,
    points: [
      { x: 48, y: 48, side: 'right', title: 'Tutto sulla quota in un posto', text: 'Importo, scadenza, pagante e causale.' },
      { x: 44, y: 66, side: 'right', title: 'Come ha pagato', text: 'Scegli contanti, POS o bonifico, poi conferma.' },
      { x: 69, y: 44, side: 'left', title: 'Il sollecito con il link', text: 'Al massimo uno al giorno per canale, e resta scritto quando è partito.' },
      { x: 76, y: 93, side: 'left', title: 'Bonifico: IBAN e causale pronti', text: 'Li copi con un clic e li mandi al genitore.' },
    ],
  },
  {
    label: 'Nuova iscrizione', shot: shots.iscrizione,
    points: [
      { x: 44, y: 48, side: 'right', title: 'Allievo, corso e piano', text: 'Il pagante è già collegato all’allievo.' },
      { x: 44, y: 68, side: 'right', title: 'Il piano decide le rate', text: 'Quante sono, il giorno di scadenza e il totale.' },
      { x: 80, y: 27, side: 'left', title: 'Vedi le quote prima di confermare', text: 'Rate e scadenze nascono da sole.' },
      { x: 44, y: 79, side: 'right', title: 'Iscrizione a stagione iniziata', text: 'I mesi già finiti non diventano quote.' },
    ],
  },
];

export const features = [
  { title: 'Le quote nascono da sole', text: 'Iscrivi un allievo a un corso con un piano e le rate, con le loro scadenze, si creano da sole. Se si iscrive a stagione iniziata, i mesi già passati non diventano quote.' },
  { title: 'Chi deve cosa, a colpo d’occhio', text: 'Una schermata sola con incassato, da incassare e quote scadute. Filtri per corso e per mese, e il sollecito a tutte le scadute in un clic.' },
  { title: 'I soldi vanno alla scuola', text: 'Ogni scuola ha il suo account Stripe e i pagamenti arrivano direttamente a lei. Alpwise non incassa mai per conto di nessuno.' },
  { title: 'Ricevute in PDF', text: 'A ogni pagamento si prepara la ricevuta, con il testo che la scuola concorda con il suo commercialista. Il genitore la scarica dal portale.' },
];

export const steps = [
  { title: 'Iscrivi', text: 'Allievo, corso e piano. Vedi subito le quote che nasceranno.' },
  { title: 'Incassa', text: 'Il genitore paga online, oppure segni tu contanti, POS o bonifico.' },
  { title: 'Sollecita', text: 'Per le scadute parte un messaggio con il link per pagare quella quota.' },
];

export const faqs = [
  { q: 'Per quali scuole è pensato?', a: 'Per scuole e associazioni che incassano quote periodiche: danza, arti marziali, musica, piscine, centri estivi. Le parole sono configurabili: allievo, atleta, socio.' },
  { q: 'Come pagano i genitori?', a: 'Entrano dal portale con un link ricevuto per email, senza password, e scelgono le quote da pagare. Pagano con carta, Apple Pay, Google Pay o addebito SEPA tramite Stripe. Chi preferisce il bonifico trova IBAN e causale.' },
  { q: 'Dove vanno i soldi?', a: 'Direttamente sul conto Stripe della scuola. Ogni scuola ha il suo account, con la sua dashboard. Alpwise non incassa e non tiene i soldi.' },
  { q: 'Posso usarlo senza pagamenti online?', a: 'Sì. La segreteria segna le quote pagate in contanti, con POS o con bonifico in due clic. I pagamenti online si attivano quando la scuola collega Stripe.' },
  { q: 'Ho già un elenco di allievi in Excel.', a: 'Lo importiamo. C’è un modello da compilare con allievi e paganti, e la segreteria li carica da sola.' },
  { q: 'I dati di una scuola li vede un’altra scuola?', a: 'No. Ogni scuola vede solo i suoi dati, e il controllo è nel database, non solo nelle pagine.' },
  { q: 'Quanto costa?', a: 'Dipende dalla scuola. Dopo la prima chiacchierata, che è gratuita, ricevi una proposta scritta con un prezzo chiaro.' },
];
