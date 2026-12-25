import type { TraditionsHome, TraditionsPage } from './types';

export const home: TraditionsHome = {
  eyebrow: 'Traditions de mariage finlandaises',
  title: 'Se marier à la finlandaise',
  intro: 'Vous voyez ici ce qui se fait dans les mariages finlandais et d’où viennent les coutumes.',
  readMore: 'Lire la suite',
  allTraditions: 'Toutes les traditions de mariage',
  items: {
    'bridal-sauna': {
      title: 'Le sauna de la mariée',
      teaser: 'Avant le mariage, la mariée allait dans un sauna décoré avec ses amies. Aujourd’hui, cela se fait souvent lors de l’enterrement de vie de jeune fille.',
    },
    'wedding-crashers': {
      title: 'Les invités non conviés',
      teaser: 'Un kuokkavieras vient au mariage sans être invité. Le mot vient de kuokka, un bâton que les mendiants portaient avec eux.',
    },
    'wedding-waltz': {
      title: 'La valse des mariés',
      teaser: 'Les mariés ouvrent le bal avec une valse. Beaucoup prennent un cours de danse avant le mariage.',
    },
    'fell-chapels': {
      title: 'Les chapelles de fjäll',
      teaser: 'À Levi, Saariselkä et Pyhä, il y a des chapelles où l’on peut se marier. À Inari se trouve une vieille église en pleine nature.',
    },
  },
};

export const page: TraditionsPage = {
  heroEyebrow: 'Se marier en Finlande',
  heroTitle: 'Traditions de mariage finlandaises',
  heroSubtitle: 'Le sauna de la mariée, les invités non conviés, la valse des mariés et les chapelles de Laponie.',
  intro: [
    'Nous ne parlons que des coutumes pour lesquelles il existe une source. Les liens se trouvent à la fin de chaque partie.',
    'La plupart des coutumes viennent de l’ouest et du sud de la Finlande. En Laponie, c’est le lieu qui change, car on peut se marier sur le fjäll ou dans une église en pleine nature. Vous pouvez aussi apporter des coutumes de votre pays.',
  ],
  tocLabel: 'Sur cette page',
  kind: {
    living: 'Toujours vivante aux mariages',
    historical: 'Tradition historique',
    lapland: 'En Laponie',
  },
  inLaplandLabel: 'À votre mariage en Laponie',
  sourcesLabel: 'Sources',
  items: {
    'bridal-sauna': {
      title: 'Le sauna de la mariée',
      teaser: home.items['bridal-sauna']!.teaser,
      body: [
        'Le sauna était décoré de fleurs et de feuilles. La mariée avait sa propre place et son propre bouquet de branches de bouleau, et on chantait dans le sauna. Cette coutume était surtout connue dans l’est de la Finlande et en Carélie.',
        'La culture finlandaise du sauna figure depuis 2020 sur la liste du patrimoine culturel immatériel de l’Unesco.',
        'Aujourd’hui, le sauna de la mariée fait souvent partie de l’enterrement de vie de jeune fille.',
      ],
      inLapland: 'Beaucoup d’hôtels et de chalets ont un sauna. Vous pouvez le réserver pour le soir qui précède le mariage.',
    },
    'wedding-crashers': {
      title: 'Les invités non conviés',
      teaser: home.items['wedding-crashers']!.teaser,
      body: [
        'Un kuokkavieras vient à la fête sans invitation. Selon une explication, les premiers étaient des mendiants munis d’un bâton à crochet, la kuokka.',
        'Le letton et le lituanien ont un mot semblable.',
      ],
    },
    'wedding-waltz': {
      title: 'La valse des mariés',
      teaser: home.items['wedding-waltz']!.teaser,
      body: [
        'Les mariés dansent la première danse. Par tradition, c’est une valse, mais beaucoup choisissent maintenant leur propre chanson.',
        'Une valse de mariage finlandaise bien connue est la Valse nuptiale d’Akseli et Elina. Elle vient du film de 1968 Täällä Pohjantähden alla (Ici, sous l’étoile polaire).',
        'La première danse fait aussi partie des mariages dans beaucoup d’autres pays.',
      ],
      inLapland: 'Demandez au lieu de mariage s’il y a de la place pour un musicien.',
    },
    'bride-kidnapping': {
      title: 'L’enlèvement de la mariée',
      teaser: 'Des amis enlèvent la mariée pendant la fête, et le marié la récupère en accomplissant des épreuves.',
      body: [
        'L’enlèvement de la mariée est un jeu. Le bestman ou des amis emmènent la mariée, et le marié doit accomplir des épreuves avant qu’elle revienne.',
        'Tout le monde n’aime pas cela. Prévenez à temps le bestman et la kaaso si vous n’en voulez pas à votre mariage.',
      ],
    },
    'maid-of-honour': {
      title: 'La kaaso et le bestman',
      teaser: 'La kaaso aide la mariée, et le bestman aide le marié.',
      body: [
        'Autrefois, la kaaso aidait la mariée à s’habiller. C’était souvent la couturière du village ou une veuve. Aujourd’hui, la kaaso est en général une amie ou une sœur de la mariée.',
        'Le bestman aide le marié et fait souvent un discours.',
      ],
      inLapland: 'La loi n’exige ni kaaso ni bestman. Il faut deux témoins, et il peut s’agir des mêmes personnes.',
    },
    'bridal-crown': {
      title: 'La couronne de mariée',
      teaser: 'Dans l’ouest de la Finlande, la mariée portait autrefois une couronne au mariage.',
      body: [
        'Les mariages à couronne étaient de grandes fêtes qui duraient jusqu’à trois jours. La mariée portait une couronne sur la tête.',
        'Le Musée national de Finlande possède d’anciennes couronnes de mariée. Les mariages à couronne sont devenus rares.',
      ],
    },
    sahti: {
      title: 'Le sahti',
      teaser: 'Le sahti est une vieille bière finlandaise que l’on fait pour les fêtes.',
      body: [
        'Le sahti se fait à la maison, surtout à la campagne. On en sert encore dans certains mariages.',
      ],
    },
    'fell-chapels': {
      title: 'Les chapelles de fjäll et une église en pleine nature',
      teaser: home.items['fell-chapels']!.teaser,
      body: [
        'À Levi se trouve la chapelle Sainte-Marie, achevée en 1998. Beaucoup de couples s’y marient. Demandez les dates à la paroisse de Kittilä.',
        'À Saariselkä se trouve la chapelle Saint-Paul, qui accueille 125 invités. À Pyhätunturi se trouve la chapelle des Aurores boréales, que l’on peut louer.',
        'À Inari se trouve l’église de Pielpajärvi, en pleine nature, qui date de 1760. On y va à pied par la forêt, et des couples s’y marient en été.',
      ],
      inLapland: 'Vous pouvez vous marier à l’église si l’un de vous est membre de l’Église luthérienne et a fait sa confirmation, et si l’autre appartient à une Église chrétienne. Sinon, vous pouvez demander une bénédiction religieuse. L’examen des empêchements est toujours nécessaire.',
    },
  },
  sami: {
    title: 'Un mariage sami n’est pas un thème',
    body: [
      'Les mariages des Samis sont leurs propres fêtes. On ne les photographie pas sans permission, et on n’habille pas les touristes en costume sami. C’est ce que disent les consignes du Parlement sami de 2018.',
      'C’est pourquoi nous ne recommandons pas les mariages sur le thème sami. Si vous voulez en savoir plus sur les Samis, visitez le musée Siida à Inari ou réservez une excursion auprès d’une entreprise sami.',
    ],
  },
  cta: {
    title: 'Un mariage en Laponie, avec vos propres traditions',
    body: 'Dites-nous dans le formulaire ce que vous voulez pour votre mariage.',
    venues: 'Voir les lieux',
    enquiry: 'Envoyer une demande',
  },
};
