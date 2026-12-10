// Contenuti della pagina /sales (il CRM vendite dello studio, repo sky_crm). Le schermate (public/sales) vengono dall'app vera,
// in locale, con dati inventati: nomi, telefoni (333000xxxx), offerte e costi sono di esempio. Le rifà scripts/sales-shots.mjs.
// Tutto quello che la pagina afferma è verificato sul codice e sul README della repo sky_crm.
import type { Shot } from '@/components/book/Shots';
import type { TourScreen } from './book';

const desk = (name: string, alt: string): Shot => ({ src: `/sales/${name}.webp`, alt, w: 4320, h: 2700 });
const phone = (name: string, alt: string): Shot => ({ src: `/sales/${name}.webp`, alt, w: 1560, h: 3376 });

export const shots = {
  chiamate: desk('chiamate', 'Alpwise sales, Chiamate: elenco delle chiamate a freddo con codice cliente, offerta proposta, esito e appuntamento'),
  trattative: desk('trattative', 'Alpwise sales, Trattative: i clienti da richiamare, con i filtri Da richiamare oggi, Scadute ed Entro 7 giorni'),
  trattativa: desk('trattativa', 'Scheda di una trattativa: telefono, data per ricontattare, offerte scelte dal catalogo e il pulsante Crea contratto'),
  offerte: desk('offerte', 'Catalogo delle offerte, ordinato per categoria, sottocategoria e tipo'),
  proposta: desk('proposta', 'Proposta per il cliente: anteprima del PDF e invio su WhatsApp'),
  contratti: desk('contratti', 'Contratti del mese con stato, attivazione, scadenza e costo'),
  contratto: desk('contratto', 'Scheda di un contratto: dati del cliente, offerte, attivazione, scadenza e stato'),
  appuntamenti: desk('appuntamenti', 'Appuntamenti: quelli presi al telefono e quelli inseriti a mano, con avviso sugli orari'),
  documentazione: desk('documentazione', 'Documentazione del team: pagine scritte e modificate da chi lavora nel CRM'),
  mTrattative: phone('m-trattative', 'Trattative dal telefono: i clienti da richiamare, con la chiamata a un tocco'),
  mProposta: phone('m-proposta', 'Proposta dal telefono: invio del PDF su WhatsApp dal menu Condividi'),
};

// Il giro nel CRM sotto l'apertura, come quello di Alpwise book: punti numerati sulle parti vere delle schermate.
// x e y in percentuale della schermata (16:10); `side` è dove sta l'etichetta rispetto al punto.
export const tour: TourScreen[] = [
  {
    label: 'Trattative', shot: shots.trattative,
    points: [
      { x: 25, y: 14, side: 'right', title: 'Chi richiamare, a colpo d’occhio', text: 'Da richiamare oggi, scadute o entro sette giorni.' },
      { x: 50, y: 35, side: 'right', title: 'La data per ricontattare', text: 'Scaduta o di oggi, si legge subito dal colore.' },
      { x: 94, y: 35, side: 'left', title: 'Crea contratto', text: 'Apre un contratto già compilato con nome, telefono e offerte della trattativa.' },
    ],
  },
  {
    label: 'Una trattativa', shot: shots.trattativa,
    points: [
      { x: 45, y: 62, side: 'right', title: 'Più offerte del catalogo', text: 'Tipo, dettaglio e costo si compilano da soli.' },
      { x: 85, y: 10, side: 'left', title: 'Proponi offerte', text: 'Apre il catalogo già collegato a quel cliente.' },
    ],
  },
  {
    label: 'Proposta', shot: shots.proposta,
    points: [
      { x: 46, y: 45, side: 'right', title: 'Il PDF per il cliente', text: 'Le offerte scelte, con canone, attivazione e vincolo.' },
      { x: 84, y: 65, side: 'left', title: 'Invia su WhatsApp', text: 'Dal telefono apre Condividi con il PDF allegato; dal computer lo scarica e apre la chat.' },
    ],
  },
  {
    label: 'Contratti', shot: shots.contratti,
    points: [
      { x: 80, y: 5, side: 'left', title: 'Esporta il mese in PDF', text: 'Tutti i contratti firmati nel mese scelto.' },
      { x: 83, y: 63, side: 'left', title: 'Stato e motivo del KO', text: 'Attivo, in lavorazione o KO: il KO richiede il motivo.' },
    ],
  },
];

/** Il percorso di un cliente, da sinistra a destra: ogni passo parte già compilato da quello prima. */
export const flow = [
  { n: '01', title: 'Chiamata', text: 'Elenco delle chiamate a freddo, con l’esito accanto: da chiamare, ha risposto, non ha risposto.', result: 'Appuntamento' },
  { n: '02', title: 'Trattativa', text: 'Telefono, offerte scelte dal catalogo e la data per ricontattare il cliente.', result: 'Cliente da seguire' },
  { n: '03', title: 'Proposta', text: 'Una o più offerte in un PDF, da mandare al cliente su WhatsApp.', result: 'PDF al cliente' },
  { n: '04', title: 'Contratto', text: 'Dati, costi, attivazione e stato, fino a quando il contratto è attivo.', result: 'Contratto attivo' },
];

export const tabs = [
  { id: 'chiamate', label: 'Chiamate', text: 'Nome, codice cliente, offerta proposta, esito e, se ha risposto, l’appuntamento.', shot: shots.chiamate },
  { id: 'trattative', label: 'Trattative', text: 'Chi richiamare oggi, chi è scaduto e chi entro sette giorni. La chiamata parte con un clic.', shot: shots.trattative },
  { id: 'trattativa', label: 'Una trattativa', text: 'Le offerte scelte dal catalogo e “Crea contratto”, già compilato con quelle offerte.', shot: shots.trattativa },
  { id: 'offerte', label: 'Offerte', text: 'Il catalogo, per categoria, sottocategoria e tipo. Lo modificano solo gli admin.', shot: shots.offerte },
  { id: 'proposta', label: 'Proposta', text: 'Il PDF per il cliente, con le offerte scelte, pronto per WhatsApp.', shot: shots.proposta },
  { id: 'contratti', label: 'Contratti', text: 'Mese per mese, con lo stato di ognuno e l’esportazione in PDF.', shot: shots.contratti },
  { id: 'contratto', label: 'Un contratto', text: 'Offerte, tipo, codice fiscale, attivazione, scadenza e stato.', shot: shots.contratto },
  { id: 'appuntamenti', label: 'Appuntamenti', text: 'Quelli presi in chiamata e quelli inseriti a mano, con l’avviso sugli orari.', shot: shots.appuntamenti },
  { id: 'documentazione', label: 'Documentazione', text: 'Una piccola wiki del team: le pagine le scrive chi lavora nel CRM.', shot: shots.documentazione },
];

export const features = [
  { title: 'Un cliente, una storia sola', text: 'Chiamata, trattativa, proposta e contratto sono collegati: il contratto nasce dalla trattativa con nome, telefono e offerte già dentro.' },
  { title: 'Più offerte insieme', text: 'In una chiamata, in una trattativa o in un contratto puoi mettere più offerte del catalogo. Tipo, dettaglio e costo totale si compilano da soli.' },
  { title: 'La proposta va su WhatsApp', text: 'Un PDF con le offerte scelte. Dal telefono si apre il menu Condividi con il file già allegato; dal computer il PDF si scarica e si apre la chat del cliente.' },
  { title: 'Tabelle che si leggono', text: 'Una riga si apre cliccandola ovunque e ogni colonna si ordina dall’intestazione. Dal telefono i dettagli sono leggibili, senza scorrere di lato.' },
];

/** Chi vede cosa: le regole sono nel database, non solo nelle pagine. */
export const trust = [
  { t: 'Ognuno vede il proprio lavoro', p: 'Trattative, contratti, proposte e note sono visibili solo a chi le ha scritte, anche tra colleghi.' },
  { t: 'Catalogo e documentazione sono del team', p: 'Tutti leggono il catalogo delle offerte attive e scrivono la documentazione. Il catalogo lo modificano solo gli admin.' },
  { t: 'Gli account li creiamo noi', p: 'Nessuno si registra da solo: una persona entra solo se il suo indirizzo è nella lista di chi può usare il CRM.' },
];

export const faqs = [
  { q: 'Per chi è pensato?', a: 'Per chi vende al telefono e a casa del cliente, con tanti clienti da seguire alla volta e un catalogo di offerte. Il catalogo di partenza ha WiFi, mobile, luce e gas, ma si cambia.' },
  { q: 'Lo posso usare dal telefono?', a: 'Sì. Chi vende lavora spesso da telefono: le trattative e le proposte si leggono e si usano da lì, con la chiamata e l’invio su WhatsApp a portata di tocco.' },
  { q: 'La proposta parte da sola su WhatsApp?', a: 'No, e lo diciamo chiaro. WhatsApp non permette di allegare un file da un collegamento: dal telefono si apre il menu Condividi con il PDF già pronto, dal computer il PDF si scarica e lo si trascina nella chat. L’invio automatico richiederebbe l’API di WhatsApp Business, a pagamento.' },
  { q: 'Ogni agente vede i clienti degli altri?', a: 'No. Ognuno vede solo le proprie trattative, i propri contratti e le proprie note. Il controllo è nel database, non solo nell’interfaccia.' },
  { q: 'Posso avere il catalogo con le mie offerte?', a: 'Sì. Il catalogo si organizza per categoria, sottocategoria e tipo e lo modifica un admin dall’app.' },
  { q: 'Quanto costa?', a: 'Dipende dalla squadra e da cosa deve fare. Dopo una chiacchierata di mezz’ora ricevi una proposta scritta con un prezzo chiaro.' },
];
