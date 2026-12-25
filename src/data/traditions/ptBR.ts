import type { TraditionsHome, TraditionsPage } from './types';

export const home: TraditionsHome = {
  eyebrow: 'Tradições de casamento finlandesas',
  title: 'Como os finlandeses se casam',
  intro: 'Aqui vocês veem o que se faz nos casamentos finlandeses e de onde vêm os costumes.',
  readMore: 'Ler mais',
  allTraditions: 'Todas as tradições de casamento',
  items: {
    'bridal-sauna': {
      title: 'A sauna da noiva',
      teaser: 'Antes do casamento, a noiva ia com as amigas a uma sauna decorada. Hoje isso muitas vezes é feito na despedida de solteira.',
    },
    'wedding-crashers': {
      title: 'Os penetras',
      teaser: 'Um kuokkavieras vai a um casamento sem convite. A palavra vem de kuokka, um cajado que os mendigos levavam.',
    },
    'wedding-waltz': {
      title: 'A valsa dos noivos',
      teaser: 'Os noivos abrem o baile com uma valsa. Muitos fazem uma aula de dança antes do casamento.',
    },
    'fell-chapels': {
      title: 'As capelas nos montes',
      teaser: 'Levi, Saariselkä e Pyhä têm capelas onde é possível se casar. Em Inari há uma antiga igreja em plena natureza.',
    },
  },
};

export const page: TraditionsPage = {
  heroEyebrow: 'Casamentos na Finlândia',
  heroTitle: 'Tradições de casamento finlandesas',
  heroSubtitle: 'A sauna da noiva, os penetras, a valsa dos noivos e as capelas da Lapônia.',
  intro: [
    'Falamos só de costumes que têm uma fonte. Os links ficam no fim de cada item.',
    'A maioria dos costumes é do oeste e do sul da Finlândia. Na Lapônia o que muda é o lugar, porque o casamento pode ser em um fell ou em uma igreja em plena natureza. Vocês também podem trazer costumes do seu país.',
  ],
  tocLabel: 'Nesta página',
  kind: {
    living: 'Viva nos casamentos de hoje',
    historical: 'Tradição histórica',
    lapland: 'Na Lapônia',
  },
  inLaplandLabel: 'No casamento de vocês na Lapônia',
  sourcesLabel: 'Fontes',
  items: {
    'bridal-sauna': {
      title: 'A sauna da noiva',
      teaser: home.items['bridal-sauna']!.teaser,
      body: [
        'A sauna era decorada com flores e folhas. A noiva tinha um lugar só dela e o próprio feixe de ramos de bétula, e na sauna se cantava. O costume era conhecido principalmente no leste da Finlândia e na Carélia.',
        'O banho de sauna finlandês está desde 2020 na lista do patrimônio cultural imaterial da Unesco.',
        'Hoje a sauna da noiva muitas vezes faz parte da despedida de solteira.',
      ],
      inLapland: 'Muitos hotéis e cabanas têm sauna. Vocês podem reservá-la para a noite anterior ao casamento.',
    },
    'wedding-crashers': {
      title: 'Os penetras',
      teaser: home.items['wedding-crashers']!.teaser,
      body: [
        'Um kuokkavieras vai a uma festa sem convite. Segundo uma explicação, os primeiros eram mendigos que levavam um cajado com a ponta em forma de gancho, a kuokka.',
        'Em letão e em lituano há uma palavra parecida.',
      ],
    },
    'wedding-waltz': {
      title: 'A valsa dos noivos',
      teaser: home.items['wedding-waltz']!.teaser,
      body: [
        'Os noivos dançam a primeira dança. Por tradição é uma valsa, mas hoje muitos escolhem uma música própria.',
        'Uma valsa de casamento finlandesa conhecida é a Valsa de Casamento de Akseli e Elina. Ela é do filme de 1968 Aqui, sob a Estrela Polar (Täällä Pohjantähden alla).',
        'A primeira dança também faz parte dos casamentos em muitos outros países.',
      ],
      inLapland: 'Perguntem no local de casamento se há espaço para um músico.',
    },
    'bride-kidnapping': {
      title: 'O rapto da noiva',
      teaser: 'Os amigos levam a noiva embora no meio da festa, e o noivo a recupera cumprindo tarefas.',
      body: [
        'O rapto da noiva é uma brincadeira. O bestman ou os amigos levam a noiva embora, e o noivo precisa cumprir tarefas antes que ela volte.',
        'Nem todo mundo gosta disso. Avisem o bestman e a kaaso a tempo se não quiserem isso no seu casamento.',
      ],
    },
    'maid-of-honour': {
      title: 'A kaaso e o bestman',
      teaser: 'A kaaso ajuda a noiva e o bestman ajuda o noivo.',
      body: [
        'Antigamente a kaaso ajudava a noiva a se vestir. Muitas vezes era a costureira do vilarejo ou uma viúva. Hoje a kaaso geralmente é uma amiga ou irmã da noiva.',
        'O bestman ajuda o noivo e muitas vezes faz um discurso.',
      ],
      inLapland: 'A lei não exige kaaso nem bestman. É preciso ter duas testemunhas, e elas podem ser as mesmas pessoas.',
    },
    'bridal-crown': {
      title: 'A coroa da noiva',
      teaser: 'No oeste da Finlândia, a noiva antigamente usava uma coroa no casamento.',
      body: [
        'Os casamentos com coroa eram grandes festas que duravam até três dias. A noiva usava uma coroa na cabeça.',
        'No Museu Nacional da Finlândia há coroas de noiva antigas. Hoje os casamentos com coroa são raros.',
      ],
    },
    sahti: {
      title: 'O sahti',
      teaser: 'O sahti é uma antiga cerveja finlandesa feita para festas.',
      body: [
        'O sahti é feito em casa, principalmente no interior. Ele ainda é servido em alguns casamentos.',
      ],
    },
    'fell-chapels': {
      title: 'As capelas nos montes e uma igreja em plena natureza',
      teaser: home.items['fell-chapels']!.teaser,
      body: [
        'Em Levi fica a Capela de Santa Maria, concluída em 1998. Muitos casais se casam lá. Perguntem sobre as datas na paróquia de Kittilä.',
        'Em Saariselkä fica a Capela de São Paulo, onde cabem 125 convidados. Em Pyhätunturi fica a Capela da Aurora Boreal, que pode ser alugada.',
        'Em Inari fica a igreja de Pielpajärvi, de 1760, em plena natureza. Chega-se a pé pela floresta, e no verão há casamentos lá.',
      ],
      inLapland: 'Vocês podem se casar na igreja se um de vocês pertence à Igreja Luterana e fez a confirmação, e o outro pertence a uma igreja cristã. Caso contrário, vocês podem pedir uma bênção religiosa. O exame de impedimentos é sempre necessário.',
    },
  },
  sami: {
    title: 'Um casamento sámi não é um casamento temático',
    body: [
      'Os casamentos dos sámi são celebrações próprias deles. Não podem ser fotografados sem permissão, e turistas não devem ser vestidos com o traje sámi. É o que dizem as orientações do Parlamento Sámi de 2018.',
      'Por isso não recomendamos casamentos com tema sámi. Se vocês querem aprender sobre os sámi, visitem o museu Siida em Inari ou reservem um passeio com uma empresa sámi.',
    ],
  },
  cta: {
    title: 'Um casamento na Lapônia com as tradições de vocês',
    body: 'Contem no formulário o que vocês querem no seu casamento.',
    venues: 'Ver os locais',
    enquiry: 'Enviar uma consulta',
  },
};
