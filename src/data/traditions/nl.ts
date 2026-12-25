import type { TraditionsHome, TraditionsPage } from './types';

export const home: TraditionsHome = {
  eyebrow: 'Finse bruiloftstradities',
  title: 'Zo trouwen Finnen',
  intro: 'Hier ziet u wat er op Finse bruiloften gebeurt en waar de gebruiken vandaan komen.',
  readMore: 'Lees meer',
  allTraditions: 'Alle huwelijkstradities',
  items: {
    'bridal-sauna': {
      title: 'Bruidssauna',
      teaser: 'Voor de bruiloft ging de bruid met haar vriendinnen naar een versierde sauna. Nu gebeurt dat vaak op het vrijgezellenfeest.',
    },
    'wedding-crashers': {
      title: 'Ongenode gasten',
      teaser: 'Een kuokkavieras komt ongenood naar een bruiloft. Het woord komt van kuokka, een stok die bedelaars bij zich hadden.',
    },
    'wedding-waltz': {
      title: 'Bruiloftswals',
      teaser: 'Het bruidspaar opent het dansen met een wals. Velen volgen voor de bruiloft een dansles.',
    },
    'fell-chapels': {
      title: 'Fjällkapellen',
      teaser: 'In Levi, Saariselkä en Pyhä staan kapellen waar u kunt trouwen. In Inari staat een oude wilderniskerk.',
    },
  },
};

export const page: TraditionsPage = {
  heroEyebrow: 'Trouwen in Finland',
  heroTitle: 'Finse bruiloftstradities',
  heroSubtitle: 'Bruidssauna, ongenode gasten, bruiloftswals en de kapellen van Lapland.',
  intro: [
    'We vertellen alleen over gebruiken waarvoor een bron bestaat. De links staan aan het eind van elk onderdeel.',
    'De meeste gebruiken komen uit West- en Zuid-Finland. In Lapland is vooral de plek anders, want u kunt er op de fjäll of in een wilderniskerk trouwen. U kunt ook gebruiken uit uw eigen land meenemen.',
  ],
  tocLabel: 'Op deze pagina',
  kind: {
    living: 'Leeft voort op bruiloften',
    historical: 'Historische traditie',
    lapland: 'In Lapland',
  },
  inLaplandLabel: 'Op uw bruiloft in Lapland',
  sourcesLabel: 'Bronnen',
  items: {
    'bridal-sauna': {
      title: 'Bruidssauna',
      teaser: home.items['bridal-sauna']!.teaser,
      body: [
        'De sauna werd versierd met bloemen en bladeren. De bruid kreeg een eigen plek en een eigen bosje berkentakken, en in de sauna werd gezongen. Het gebruik was vooral bekend in Oost-Finland en Karelië.',
        'De Finse saunacultuur staat sinds 2020 op de UNESCO-lijst van immaterieel cultureel erfgoed.',
        'Nu hoort de bruidssauna vaak bij het vrijgezellenfeest.',
      ],
      inLapland: 'Veel hotels en huisjes hebben een sauna. U kunt die reserveren voor de avond vóór de bruiloft.',
    },
    'wedding-crashers': {
      title: 'Ongenode gasten',
      teaser: home.items['wedding-crashers']!.teaser,
      body: [
        'Een kuokkavieras komt zonder uitnodiging naar een feest. Volgens één verklaring waren de eersten bedelaars die een stok met een haak bij zich hadden, een kuokka.',
        'Het Lets en het Litouws hebben een vergelijkbaar woord.',
      ],
    },
    'wedding-waltz': {
      title: 'Bruiloftswals',
      teaser: home.items['wedding-waltz']!.teaser,
      body: [
        'Het bruidspaar danst de eerste dans. Traditioneel is dat een wals, maar velen kiezen nu een eigen nummer.',
        'Een bekende Finse bruiloftswals is de Bruiloftswals van Akseli en Elina. Die komt uit de film Täällä Pohjantähden alla (Hier onder de Poolster) uit 1968.',
        'De eerste dans hoort ook in veel andere landen bij een bruiloft.',
      ],
      inLapland: 'Vraag de trouwlocatie of er plaats is voor een muzikant.',
    },
    'bride-kidnapping': {
      title: 'Bruidsontvoering',
      teaser: 'Vrienden nemen de bruid tijdens het feest mee, en de bruidegom krijgt haar terug door opdrachten uit te voeren.',
      body: [
        'De bruidsontvoering is een spel. De bestman of vrienden nemen de bruid mee, en de bruidegom moet opdrachten uitvoeren voordat ze terugkomt.',
        'Niet iedereen houdt daarvan. Zeg het op tijd tegen de bestman en de kaaso als u het niet op uw bruiloft wilt.',
      ],
    },
    'maid-of-honour': {
      title: 'Kaaso en bestman',
      teaser: 'De kaaso helpt de bruid en de bestman helpt de bruidegom.',
      body: [
        'Vroeger hielp de kaaso de bruid met aankleden. Vaak was ze de naaister van het dorp of een weduwe. Nu is de kaaso meestal een vriendin of zus van de bruid.',
        'De bestman helpt de bruidegom en houdt vaak een toespraak.',
      ],
      inLapland: 'De wet eist geen kaaso en geen bestman. U hebt twee getuigen nodig, en dat mogen dezelfde mensen zijn.',
    },
    'bridal-crown': {
      title: 'Bruidskroon',
      teaser: 'In West-Finland droeg de bruid vroeger een kroon op de bruiloft.',
      body: [
        'Kroonbruiloften waren grote feesten die wel drie dagen konden duren. De bruid droeg een kroon op haar hoofd.',
        'Het Nationaal Museum van Finland heeft oude bruidskronen. Kroonbruiloften zijn nu zeldzaam.',
      ],
    },
    sahti: {
      title: 'Sahti',
      teaser: 'Sahti is een oud Fins bier dat voor feesten wordt gemaakt.',
      body: [
        'Sahti wordt thuis gebrouwen, vooral op het platteland. Op sommige bruiloften wordt het nog steeds geschonken.',
      ],
    },
    'fell-chapels': {
      title: 'Fjällkapellen en een wilderniskerk',
      teaser: home.items['fell-chapels']!.teaser,
      body: [
        'In Levi staat de Mariakapel, die in 1998 klaar was. Er trouwen veel paren. Vraag de kerkelijke gemeente van Kittilä welke tijden vrij zijn.',
        'In Saariselkä staat de Sint-Pauluskapel, met plaats voor 125 gasten. Op Pyhätunturi staat de Noorderlichtkapel, die u kunt huren.',
        'In Inari staat de wilderniskerk van Pielpajärvi uit 1760. U loopt erheen door het bos, en in de zomer trouwen er paren.',
      ],
      inLapland: 'U kunt in de kerk trouwen als een van u lid is van de lutherse kerk en geconfirmeerd is, en de ander bij een christelijke kerk hoort. Anders kunt u om een kerkelijke zegen vragen. Het onderzoek naar huwelijksbeletselen is altijd nodig.',
    },
  },
  sami: {
    title: 'Een Sámi-bruiloft is geen thema',
    body: [
      'Bruiloften van de Sámi zijn hun eigen feesten. Ze worden niet zonder toestemming gefotografeerd, en toeristen krijgen geen Sámi-dracht aan. Zo staat het in de richtlijnen van het Sámi-parlement uit 2018.',
      'Daarom raden we een bruiloft met een Sámi-thema niet aan. Wilt u meer leren over de Sámi, bezoek dan museum Siida in Inari of boek een excursie bij een Sámi-bedrijf.',
    ],
  },
  cta: {
    title: 'Trouwen in Lapland met uw eigen tradities',
    body: 'Vertel in het formulier wat u op uw bruiloft wilt.',
    venues: 'Bekijk de locaties',
    enquiry: 'Trouwaanvraag versturen',
  },
};
