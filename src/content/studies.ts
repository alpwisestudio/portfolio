// Case study (/studies). Per ora sono progetti dimostrativi: marchi inventati, siti veri e online.
// Le schermate (1800 x 1125) vengono dai siti stessi, in public/studies; monitor, portatile, tablet e telefono sono render di Blender con le stesse schermate.
export type Scene = { label: string; src: string; alt: string };
export type Study = {
  id: string; name: string; text: string; href: string; scenes: Scene[];
  /** La pagina del progetto, /studies/<id>. */
  page: {
    kind: string; tags: string[]; intro: string;
    photo: { src: string; alt: string }; detail: { src: string; alt: string };
    /** Modello 3D da mostrare al posto di `detail`, che resta come immagine finché non è pronto. */
    model?: string;
    points: { title: string; text: string }[];
    experience: { title: string; text: string };
    /** Solo numeri che si contano aprendo il sito. */
    numbers: { value: number; label: string }[];
    screens: Scene[];
    /** Il marchio, quando l'abbiamo disegnato noi. Immagini in public/studies/<id>-*. */
    identity?: {
      title: string; text: string;
      pack: { src: string; alt: string }; ad: { src: string; alt: string; text: string; textAlt: string };
      logo: string; sign: string;
      colors: { name: string; hex: string; dark?: boolean }[];
      fonts: { name: string; use: string; sample: string; alt: string }[];
    };
    seo: { title: string; description: string };
  };
};

const shot = (src: string, label: string, alt: string): Scene => ({ label, src: `/studies/${src}.webp`, alt });

const screens = (id: string, name: string): Scene[] => [
  shot(`${id}-monitor`, 'Monitor', `${name} su un monitor`),
  shot(`${id}-portatile`, 'Portatile', `${name} su un portatile`),
  shot(`${id}-tablet`, 'Tablet', `${name} su un tablet`),
  shot(`${id}-telefono`, 'Telefono', `${name} su due telefoni`),
];

export const studies: Study[] = [
  {
    id: 'sbuffo', name: 'Sbuffo', href: 'https://sbuffo-demo.vercel.app/',
    text: 'Una moka in 3D che gira, si apre in nove pezzi e si scalda mentre scorri. Il prodotto si spiega da solo, prima ancora di leggere.',
    scenes: [
      shot('sbuffo-apertura', 'Apertura', 'Sbuffo, apertura del sito: la moka sul fornello acceso'),
      shot('sbuffo-pezzi', 'Nove pezzi', 'Sbuffo: la moka aperta in nove pezzi, ognuno con il suo nome'),
      shot('sbuffo-calore', 'Il calore', 'Sbuffo: la moka vista al calore, a 92 gradi'),
      shot('sbuffo-caffe', 'Il caffè sale', 'Sbuffo: la moka trasparente mentre il caffè sale'),
      shot('sbuffo-taglie', 'Le taglie', 'Sbuffo: le tre taglie della moka, una accanto all’altra'),
    ],
    page: {
      kind: 'Sito di prodotto in 3D', tags: ['Identità visiva', 'Sito di prodotto', '3D dal vivo', 'Testi'],
      intro: 'Una moka in 3D che gira, si apre in nove pezzi e si scalda mentre scorri. Il marchio è inventato, il sito funziona davvero.',
      photo: { src: '/studies/sbuffo-foto.webp', alt: 'La moka Sbuffo sul fornello acceso' },
      detail: { src: '/studies/sbuffo-dettaglio.webp', alt: 'La moka Sbuffo su fondo nero' },
      model: '/models/sbuffo.glb',
      points: [
        { title: 'L’idea', text: 'Presentare una moka con la serietà di un telefono nuovo. Il tono scherza, il prodotto no.' },
        { title: 'Gli obiettivi', text: 'Far capire com’è fatta senza un manuale. Tenere chi legge fino alla scelta della taglia. Restare leggero anche dal telefono.' },
        { title: 'La soluzione', text: 'Una sola moka, sempre in scena. Ogni tratto di scroll mostra una cosa: i pezzi, il calore, il caffè che sale, le taglie.' },
      ],
      experience: { title: 'Il prodotto prima delle parole', text: 'Il modello è costruito in Blender e mostrato dal vivo nel browser con Three.js: non è un video, risponde allo scroll. Le scritte arrivano quando la moka ha già fatto vedere di cosa parlano. Sul telefono carica un modello più leggero.' },
      numbers: [{ value: 9, label: 'pezzi che si aprono' }, { value: 4, label: 'capitoli in una pagina' }, { value: 3, label: 'taglie tra cui scegliere' }, { value: 2, label: 'modelli 3D, computer e telefono' }],
      screens: screens('sbuffo', 'Sbuffo'),
      identity: {
        title: 'Un segno solo, dalla scatola al sito',
        text: 'La S esce dai bordi della confezione, sta da sola nelle icone e apre il nome sulla moka. I colori vengono dalla carta, dall’inchiostro e dal metallo. La voce è quella di chi aspetta il primo caffè: un dato preciso, poi una battuta.',
        pack: { src: '/studies/sbuffo-confezione.webp', alt: 'La moka Sbuffo accanto alla sua scatola, con la grande S nera sul fronte' },
        ad: { src: '/studies/sbuffo-annuncio.webp', alt: 'La moka Sbuffo sul fornello acceso, su fondo nero', text: '/studies/sbuffo-annuncio-testo.svg', textAlt: 'Il caffè è pronto. Io quasi.' },
        logo: '/studies/sbuffo-logo.svg', sign: '/studies/sbuffo-s.svg',
        colors: [{ name: 'Crema', hex: '#FDF7EB' }, { name: 'Nero', hex: '#10100E', dark: true }, { name: 'Alluminio', hex: '#A9ADB0' }],
        fonts: [
          { name: 'Unbounded', use: 'Titoli', sample: '/studies/sbuffo-unbounded.svg', alt: 'Cinque minuti.' },
          { name: 'Schibsted Grotesk', use: 'Testi', sample: '/studies/sbuffo-schibsted.svg', alt: 'Sbuffo Pro, tre tazze.' },
        ],
      },
      seo: { title: 'Sbuffo, sito di prodotto in 3D', description: 'Come abbiamo costruito Sbuffo: l’identità visiva e il sito, con una moka in 3D che si apre in nove pezzi. Progetto dimostrativo di Alpwise Studio, con un marchio inventato.' },
    },
  },
  {
    id: 'afterframe', name: 'Afterframe', href: 'https://afterframe-demo-alpwise.vercel.app/',
    text: 'Un festival di motion design raccontato come un film: il video in apertura, le parole che si accendono, il programma e l’iscrizione in un unico percorso.',
    scenes: [
      shot('afterframe-apertura', 'Apertura', 'Afterframe, apertura del sito: un ragazzo filma con una cinepresa in riva a un lago'),
      shot('afterframe-festival', 'Il festival', 'Afterframe: il titolo del festival davanti a un obiettivo'),
      shot('afterframe-programma', 'Il programma', 'Afterframe: il programma dei tre giorni in tre schede'),
      shot('afterframe-pass', 'I pass', 'Afterframe: i prezzi dei pass sotto uno schermo all’aperto'),
    ],
    page: {
      kind: 'Sito per un festival', tags: ['Sito evento', 'Video', 'Animazioni', 'In inglese'],
      intro: 'Un festival di motion design raccontato come un film: il video in apertura, le parole che si accendono, il programma e l’iscrizione. Il marchio è inventato, il sito funziona davvero.',
      photo: { src: '/studies/afterframe-foto.webp', alt: 'Uno schermo all’aperto al tramonto' },
      detail: { src: '/studies/afterframe-dettaglio.webp', alt: 'Un obiettivo visto da vicino' },
      points: [
        { title: 'L’idea', text: 'Un festival di motion design deve muoversi già dalla prima schermata, senza perdere chi cerca solo una data.' },
        { title: 'Gli obiettivi', text: 'Dare subito date e città. Far leggere il programma in un colpo d’occhio. Portare all’iscrizione senza giri.' },
        { title: 'La soluzione', text: 'Un percorso unico: il video apre, il titolo si accende parola per parola, poi arrivano il programma e i pass.' },
      ],
      experience: { title: 'Il ritmo di un film, la chiarezza di un programma', text: 'Le animazioni seguono lo scroll e si fermano dove bisogna leggere. I tre giorni stanno in tre schede affiancate, una sotto l’altra sul telefono. L’iscrizione ha la sua pagina, con modulo e conferma.' },
      numbers: [{ value: 3, label: 'giorni in programma' }, { value: 9, label: 'appuntamenti in tre schede' }, { value: 3, label: 'pass a confronto' }, { value: 1, label: 'pagina per iscriversi' }],
      screens: screens('afterframe', 'Afterframe'),
      seo: { title: 'Afterframe, sito per un festival', description: 'Come abbiamo costruito Afterframe: un festival di motion design con video in apertura, programma e iscrizione. Progetto dimostrativo di Alpwise Studio, con un marchio inventato.' },
    },
  },
];

export const studyHref = (s: Pick<Study, 'id'>) => `/studies/${s.id}`;
