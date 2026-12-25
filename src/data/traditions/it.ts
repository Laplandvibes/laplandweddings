import type { TraditionsHome, TraditionsPage } from './types';

export const home: TraditionsHome = {
  eyebrow: 'Tradizioni nuziali finlandesi',
  title: 'Come ci si sposa in Finlandia',
  intro: 'Qui vedete che cosa si fa ai matrimoni finlandesi e da dove vengono le usanze.',
  readMore: 'Per saperne di più',
  allTraditions: 'Tutte le tradizioni nuziali',
  items: {
    'bridal-sauna': {
      title: 'La sauna della sposa',
      teaser: 'Prima delle nozze la sposa andava con le amiche in una sauna decorata. Oggi lo si fa spesso all’addio al nubilato.',
    },
    'wedding-crashers': {
      title: 'Gli imbucati',
      teaser: 'Il kuokkavieras arriva a un matrimonio senza invito. La parola viene da kuokka, il bastone che i mendicanti portavano con sé.',
    },
    'wedding-waltz': {
      title: 'Il valzer degli sposi',
      teaser: 'Gli sposi aprono le danze con un valzer. Molti prendono una lezione di ballo prima delle nozze.',
    },
    'fell-chapels': {
      title: 'Le cappelle sui fjäll',
      teaser: 'A Levi, Saariselkä e Pyhä ci sono cappelle dove ci si può sposare. A Inari c’è una vecchia chiesa nella natura selvaggia.',
    },
  },
};

export const page: TraditionsPage = {
  heroEyebrow: 'Matrimoni in Finlandia',
  heroTitle: 'Tradizioni nuziali finlandesi',
  heroSubtitle: 'La sauna della sposa, gli imbucati, il valzer degli sposi e le cappelle della Lapponia.',
  intro: [
    'Parliamo solo di usanze per cui esiste una fonte. I link sono alla fine di ogni voce.',
    'La maggior parte delle usanze viene dalla Finlandia occidentale e meridionale. In Lapponia è diverso il luogo, perché ci si può sposare su un fjäll o in una chiesa nella natura selvaggia. Potete portare anche le usanze del vostro Paese.',
  ],
  tocLabel: 'In questa pagina',
  kind: {
    living: 'Ancora viva nei matrimoni',
    historical: 'Tradizione storica',
    lapland: 'In Lapponia',
  },
  inLaplandLabel: 'Per il Suo matrimonio in Lapponia',
  sourcesLabel: 'Fonti',
  items: {
    'bridal-sauna': {
      title: 'La sauna della sposa',
      teaser: home.items['bridal-sauna']!.teaser,
      body: [
        'La sauna veniva decorata con fiori e foglie. La sposa aveva un posto riservato e un proprio fascio di rami di betulla, e nella sauna si cantava. L’usanza era nota soprattutto nella Finlandia orientale e in Carelia.',
        'La tradizione della sauna finlandese è dal 2020 nella lista Unesco del patrimonio culturale immateriale.',
        'Oggi la sauna della sposa fa spesso parte dell’addio al nubilato.',
      ],
      inLapland: 'In molti hotel e baite c’è una sauna. Potete prenotarla per la sera prima delle nozze.',
    },
    'wedding-crashers': {
      title: 'Gli imbucati',
      teaser: home.items['wedding-crashers']!.teaser,
      body: [
        'Il kuokkavieras arriva alla festa senza invito. Secondo una spiegazione, i primi erano mendicanti che portavano con sé un bastone con la punta a uncino, la kuokka.',
        'In lettone e in lituano esiste una parola simile.',
      ],
    },
    'wedding-waltz': {
      title: 'Il valzer degli sposi',
      teaser: home.items['wedding-waltz']!.teaser,
      body: [
        'Gli sposi ballano il primo ballo. Per tradizione è un valzer, ma oggi molti preferiscono una canzone scelta da loro.',
        'Un noto valzer degli sposi finlandese è il «Valzer nuziale di Akseli ed Elina». Viene dal film del 1968 «Qui, sotto la stella polare» (Täällä Pohjantähden alla).',
        'Il primo ballo fa parte del matrimonio anche in molti altri Paesi.',
      ],
      inLapland: 'Chiedete alla location se c’è posto per un musicista.',
    },
    'bride-kidnapping': {
      title: 'Il rapimento della sposa',
      teaser: 'Gli amici portano via la sposa durante la festa, e lo sposo la riconquista superando delle prove.',
      body: [
        'Il rapimento della sposa è un gioco. Il bestman o gli amici portano via la sposa, e lo sposo deve superare delle prove prima che lei torni.',
        'Non piace a tutti. Se non lo volete al vostro matrimonio, ditelo per tempo al bestman e alla kaaso.',
      ],
    },
    'maid-of-honour': {
      title: 'La kaaso e il bestman',
      teaser: 'La kaaso aiuta la sposa e il bestman aiuta lo sposo.',
      body: [
        'In passato la kaaso aiutava la sposa a vestirsi. Spesso era la sarta del villaggio o una vedova. Oggi di solito è un’amica o una sorella della sposa.',
        'Il bestman aiuta lo sposo e spesso tiene un discorso.',
      ],
      inLapland: 'La legge non richiede né la kaaso né il bestman. I testimoni devono essere due, e possono essere le stesse persone.',
    },
    'bridal-crown': {
      title: 'La corona nuziale',
      teaser: 'Nella Finlandia occidentale un tempo la sposa portava una corona alle nozze.',
      body: [
        'Le nozze con la corona erano grandi feste che duravano fino a tre giorni. La sposa portava in testa una corona.',
        'Al Museo nazionale della Finlandia ci sono antiche corone nuziali. Ormai le nozze con la corona sono rare.',
      ],
    },
    sahti: {
      title: 'Il sahti',
      teaser: 'Il sahti è un’antica birra finlandese che si prepara per le feste.',
      body: [
        'Il sahti si prepara in casa, soprattutto in campagna. Si serve ancora in alcuni matrimoni.',
      ],
    },
    'fell-chapels': {
      title: 'Le cappelle sui fjäll e una chiesa nella natura selvaggia',
      teaser: home.items['fell-chapels']!.teaser,
      body: [
        'A Levi c’è la cappella di Santa Maria, completata nel 1998. Vi si sposano molte coppie. Chiedete le date disponibili alla parrocchia di Kittilä.',
        'A Saariselkä c’è la cappella di San Paolo, che può ospitare 125 invitati. A Pyhätunturi c’è la cappella dell’Aurora boreale, che si può affittare.',
        'A Inari c’è la chiesa di Pielpajärvi, nella natura selvaggia, che risale al 1760. Ci si arriva a piedi attraverso il bosco, e in estate vi si sposano delle coppie.',
      ],
      inLapland: 'Potete sposarvi in chiesa se uno di voi due appartiene alla Chiesa luterana e ha ricevuto la confermazione, e l’altro appartiene a una Chiesa cristiana. Altrimenti potete chiedere una benedizione religiosa. L’esame degli impedimenti serve sempre.',
    },
  },
  sami: {
    title: 'Un matrimonio sami non è un matrimonio a tema',
    body: [
      'I matrimoni sami sono feste che appartengono ai Sami. Non si fotografano senza permesso, e l’abito sami non si fa indossare ai turisti. Lo dicono le linee guida del Parlamento Sami del 2018.',
      'Per questo non consigliamo matrimoni a tema sami. Se volete conoscere i Sami, visitate il museo Siida a Inari o prenotate un’escursione con un’azienda sami.',
    ],
  },
  cta: {
    title: 'Un matrimonio in Lapponia con le Sue tradizioni',
    body: 'Scrivete nel modulo che cosa volete per il vostro matrimonio.',
    venues: 'Scopra le location',
    enquiry: 'Invia una richiesta',
  },
};
