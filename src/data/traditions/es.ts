import type { TraditionsHome, TraditionsPage } from './types';

export const home: TraditionsHome = {
  eyebrow: 'Tradiciones de boda finlandesas',
  title: 'Así se casan los finlandeses',
  intro: 'Aquí ven qué se hace en las bodas finlandesas y de dónde vienen las costumbres.',
  readMore: 'Leer más',
  allTraditions: 'Todas las tradiciones de boda',
  items: {
    'bridal-sauna': {
      title: 'La sauna de la novia',
      teaser: 'Antes de la boda, la novia iba con sus amigas a una sauna decorada. Hoy esto se hace a menudo en la despedida de soltera.',
    },
    'wedding-crashers': {
      title: 'Los colados',
      teaser: 'Un kuokkavieras va a una boda sin invitación. La palabra viene de kuokka, un bastón que llevaban los mendigos.',
    },
    'wedding-waltz': {
      title: 'El vals de los novios',
      teaser: 'Los novios abren el baile con un vals. Muchos van a una clase de baile antes de la boda.',
    },
    'fell-chapels': {
      title: 'Las capillas en los fells',
      teaser: 'En Levi, Saariselkä y Pyhä hay capillas donde es posible casarse. En Inari hay una antigua iglesia en plena naturaleza.',
    },
  },
};

export const page: TraditionsPage = {
  heroEyebrow: 'Bodas en Finlandia',
  heroTitle: 'Tradiciones de boda finlandesas',
  heroSubtitle: 'La sauna de la novia, los colados, el vals de los novios y las capillas de Laponia.',
  intro: [
    'Solo hablamos de costumbres que tienen una fuente. Los enlaces están al final de cada apartado.',
    'La mayoría de las costumbres son del oeste y del sur de Finlandia. En Laponia lo distinto es el lugar, porque la boda puede ser en un fell o en una iglesia en plena naturaleza. También pueden traer costumbres de su país.',
  ],
  tocLabel: 'En esta página',
  kind: {
    living: 'Viva en las bodas de hoy',
    historical: 'Tradición histórica',
    lapland: 'En Laponia',
  },
  inLaplandLabel: 'En su boda en Laponia',
  sourcesLabel: 'Fuentes',
  items: {
    'bridal-sauna': {
      title: 'La sauna de la novia',
      teaser: home.items['bridal-sauna']!.teaser,
      body: [
        'La sauna se decoraba con flores y hojas. La novia tenía su propio asiento y su propio manojo de ramas de abedul, y en la sauna se cantaba. La costumbre se conocía sobre todo en el este de Finlandia y en Carelia.',
        'El baño de sauna finlandés está desde 2020 en la lista del patrimonio cultural inmaterial de la Unesco.',
        'Hoy la sauna de la novia suele formar parte de la despedida de soltera.',
      ],
      inLapland: 'Muchos hoteles y cabañas tienen sauna. Pueden reservarla para la noche anterior a la boda.',
    },
    'wedding-crashers': {
      title: 'Los colados',
      teaser: home.items['wedding-crashers']!.teaser,
      body: [
        'Un kuokkavieras va a una fiesta sin invitación. Según una explicación, los primeros eran mendigos que llevaban un bastón con la punta en forma de gancho, la kuokka.',
        'En letón y en lituano hay una palabra parecida.',
      ],
    },
    'wedding-waltz': {
      title: 'El vals de los novios',
      teaser: home.items['wedding-waltz']!.teaser,
      body: [
        'Los novios bailan el primer baile. Por tradición es un vals, pero ahora muchos eligen su propia canción.',
        'Un conocido vals nupcial finlandés es el Vals nupcial de Akseli y Elina. Es de la película de 1968 Aquí, bajo la estrella polar (Täällä Pohjantähden alla).',
        'El primer baile también forma parte de las bodas en muchos otros países.',
      ],
      inLapland: 'Pregunten en el lugar de la boda si hay sitio para un músico.',
    },
    'bride-kidnapping': {
      title: 'El rapto de la novia',
      teaser: 'Los amigos se llevan a la novia en plena fiesta, y el novio la recupera haciendo pruebas.',
      body: [
        'El rapto de la novia es un juego. El bestman o los amigos se llevan a la novia, y el novio tiene que hacer pruebas antes de que ella vuelva.',
        'No a todo el mundo le gusta. Avisen con tiempo al bestman y a la kaaso si no lo quieren en su boda.',
      ],
    },
    'maid-of-honour': {
      title: 'La kaaso y el bestman',
      teaser: 'La kaaso ayuda a la novia y el bestman ayuda al novio.',
      body: [
        'Antes, la kaaso ayudaba a la novia a vestirse. A menudo era la costurera del pueblo o una viuda. Hoy la kaaso suele ser una amiga o una hermana de la novia.',
        'El bestman ayuda al novio y a menudo da un discurso.',
      ],
      inLapland: 'La ley no exige ni kaaso ni bestman. Los testigos deben ser dos, y pueden ser las mismas personas.',
    },
    'bridal-crown': {
      title: 'La corona nupcial',
      teaser: 'En el oeste de Finlandia, la novia llevaba antes una corona en la boda.',
      body: [
        'Las bodas con corona eran grandes fiestas que duraban hasta tres días. La novia llevaba una corona en la cabeza.',
        'En el Museo Nacional de Finlandia hay coronas nupciales antiguas. Hoy apenas se celebran bodas con corona.',
      ],
    },
    sahti: {
      title: 'El sahti',
      teaser: 'El sahti es una antigua cerveza finlandesa que se hace para las fiestas.',
      body: [
        'El sahti se hace en casa, sobre todo en el campo. Todavía se sirve en algunas bodas.',
      ],
    },
    'fell-chapels': {
      title: 'Las capillas en los fells y una iglesia en plena naturaleza',
      teaser: home.items['fell-chapels']!.teaser,
      body: [
        'En Levi está la capilla de Santa María, terminada en 1998. Allí se casan muchas parejas. Pregunten por las fechas en la parroquia de Kittilä.',
        'En Saariselkä está la capilla de San Pablo, donde caben 125 invitados. En Pyhätunturi está la capilla de las Auroras Boreales, que se puede alquilar.',
        'En Inari está la iglesia de Pielpajärvi, de 1760, en plena naturaleza. Se llega a pie por el bosque, y en verano se celebran bodas allí.',
      ],
      inLapland: 'Pueden casarse en la iglesia si uno de ustedes pertenece a la Iglesia luterana y ha hecho la confirmación, y el otro pertenece a una Iglesia cristiana. Si no, pueden pedir una bendición religiosa. El examen de impedimentos es siempre necesario.',
    },
  },
  sami: {
    title: 'Una boda sami no es una boda temática',
    body: [
      'Las bodas de los samis son sus propias celebraciones. No se fotografían sin permiso, y a los turistas no se les viste con el traje sami. Así lo dicen las directrices del Parlamento Sami de 2018.',
      'Por eso no recomendamos bodas de temática sami. Si quieren aprender sobre los samis, visiten el museo Siida en Inari o reserven una excursión con una empresa sami.',
    ],
  },
  cta: {
    title: 'Una boda en Laponia con sus propias tradiciones',
    body: 'Cuéntennos en el formulario qué quieren en su boda.',
    venues: 'Ver los lugares',
    enquiry: 'Enviar una consulta de boda',
  },
};
