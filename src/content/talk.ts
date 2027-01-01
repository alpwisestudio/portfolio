// La conversazione di "Come lavoriamo": un esempio, dichiarato come tale nella pagina. `stage` è l'indice in `steps` di site.ts.
export type Msg = { from: 'tu' | 'noi'; text: string; stage: 0 | 1 | 2; file?: boolean };
export const talk: Msg[] = [
  { from: 'tu', stage: 0, text: 'Le prenotazioni le segno ancora sul quaderno.' },
  { from: 'noi', stage: 0, text: 'Com’è il tuo sabato sera?' },
  { from: 'tu', stage: 0, text: 'Il telefono squilla mentre servo ai tavoli.' },
  { from: 'noi', stage: 1, text: 'Ti basta un modulo sul sito. Ecco cosa serve e quanto costa.' },
  { from: 'noi', stage: 1, text: 'Proposta.pdf', file: true },
  { from: 'tu', stage: 1, text: 'E un’app?' },
  { from: 'noi', stage: 1, text: 'No, quella non ti serve.' },
  { from: 'noi', stage: 2, text: 'È online. Passiamo da te e lo proviamo insieme.' },
  { from: 'tu', stage: 2, text: 'E se poi ho bisogno?' },
  { from: 'noi', stage: 2, text: 'Ci scrivi qui. Rispondiamo noi.' },
];
