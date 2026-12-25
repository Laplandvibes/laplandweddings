import type { TraditionsHome, TraditionsPage } from './types';

export const home: TraditionsHome = {
  eyebrow: 'Finnische Hochzeitsbräuche',
  title: 'So heiratet man in Finnland',
  intro: 'Hier sehen Sie, was auf finnischen Hochzeiten passiert und woher die Bräuche kommen.',
  readMore: 'Weiterlesen',
  allTraditions: 'Alle Hochzeitsbräuche',
  items: {
    'bridal-sauna': {
      title: 'Brautsauna',
      teaser: 'Vor der Hochzeit ging die Braut mit ihren Freundinnen in eine geschmückte Sauna. Heute gehört das oft zum Junggesellinnenabschied.',
    },
    'wedding-crashers': {
      title: 'Ungeladene Gäste',
      teaser: 'Ein Kuokkavieras kommt ungeladen zur Hochzeit. Das Wort kommt von kuokka, einem Stock, den Bettler bei sich trugen.',
    },
    'wedding-waltz': {
      title: 'Hochzeitswalzer',
      teaser: 'Das Brautpaar eröffnet den Tanz mit einem Walzer. Viele nehmen vor der Hochzeit eine Tanzstunde.',
    },
    'fell-chapels': {
      title: 'Fjällkapellen',
      teaser: 'In Levi, Saariselkä und Pyhä gibt es Kapellen, in denen man heiraten kann. In Inari steht eine alte Wildniskirche.',
    },
  },
};

export const page: TraditionsPage = {
  heroEyebrow: 'Heiraten in Finnland',
  heroTitle: 'Finnische Hochzeitsbräuche',
  heroSubtitle: 'Brautsauna, ungeladene Gäste, Hochzeitswalzer und die Kapellen Lapplands.',
  intro: [
    'Wir schreiben nur über Bräuche, für die es eine Quelle gibt. Die Links stehen am Ende jedes Abschnitts.',
    'Die meisten Bräuche stammen aus West- und Südfinnland. In Lappland ist der Ort anders, denn man kann im Fjäll oder in einer Wildniskirche heiraten. Sie können auch Bräuche aus Ihrem eigenen Land mitbringen.',
  ],
  tocLabel: 'Auf dieser Seite',
  kind: {
    living: 'Heute auf Hochzeiten lebendig',
    historical: 'Historischer Brauch',
    lapland: 'In Lappland',
  },
  inLaplandLabel: 'Bei Ihrer Hochzeit in Lappland',
  sourcesLabel: 'Quellen',
  items: {
    'bridal-sauna': {
      title: 'Brautsauna',
      teaser: home.items['bridal-sauna']!.teaser,
      body: [
        'Die Sauna wurde mit Blumen und Blättern geschmückt. Die Braut bekam einen eigenen Platz und einen eigenen Quast aus Birkenzweigen, und in der Sauna wurde gesungen. Der Brauch war vor allem in Ostfinnland und Karelien bekannt.',
        'Die finnische Saunakultur steht seit 2020 auf der Unesco-Liste des immateriellen Kulturerbes.',
        'Heute gehört die Brautsauna oft zum Junggesellinnenabschied.',
      ],
      inLapland: 'Viele Hotels und Hütten haben eine Sauna. Sie können sie für den Abend vor der Hochzeit reservieren.',
    },
    'wedding-crashers': {
      title: 'Ungeladene Gäste',
      teaser: home.items['wedding-crashers']!.teaser,
      body: [
        'Ein Kuokkavieras kommt ohne Einladung zum Fest. Nach einer Erklärung waren die ersten ungeladenen Gäste Bettler mit einem Hakenstock, der kuokka.',
        'Im Lettischen und Litauischen gibt es ein ähnliches Wort.',
      ],
    },
    'wedding-waltz': {
      title: 'Hochzeitswalzer',
      teaser: home.items['wedding-waltz']!.teaser,
      body: [
        'Das Brautpaar tanzt den ersten Tanz. Traditionell ist es ein Walzer, aber viele wählen heute ein eigenes Lied.',
        'Ein bekannter finnischer Hochzeitswalzer ist Akselis und Elinas Hochzeitswalzer. Er stammt aus dem Film Hier unter dem Polarstern (Täällä Pohjantähden alla) von 1968.',
        'Der erste Tanz gehört auch in vielen anderen Ländern zur Hochzeit.',
      ],
      inLapland: 'Fragen Sie am Hochzeitsort, ob dort Platz für einen Musiker ist.',
    },
    'bride-kidnapping': {
      title: 'Brautentführung',
      teaser: 'Freunde entführen die Braut mitten im Fest, und der Bräutigam bekommt sie zurück, wenn er Aufgaben erfüllt.',
      body: [
        'Die Brautentführung ist ein Spiel. Der Bestman oder Freunde nehmen die Braut mit, und der Bräutigam muss Aufgaben erfüllen, bevor sie zurückkommt.',
        'Nicht alle mögen das. Sagen Sie Bestman und Kaaso rechtzeitig Bescheid, wenn Sie es auf Ihrer Hochzeit nicht möchten.',
      ],
    },
    'maid-of-honour': {
      title: 'Kaaso und Bestman',
      teaser: 'Die Kaaso hilft der Braut und der Bestman dem Bräutigam.',
      body: [
        'Früher half die Kaaso der Braut beim Ankleiden. Oft war sie die Näherin des Dorfes oder eine Witwe. Heute ist die Kaaso meist eine Freundin oder Schwester der Braut.',
        'Der Bestman hilft dem Bräutigam und hält oft eine Rede.',
      ],
      inLapland: 'Das Gesetz verlangt weder Kaaso noch Bestman. Sie brauchen zwei Trauzeugen, und das können dieselben Personen sein.',
    },
    'bridal-crown': {
      title: 'Brautkrone',
      teaser: 'In Westfinnland trug die Braut früher bei der Hochzeit eine Krone.',
      body: [
        'Kronenhochzeiten waren große Feste, die bis zu drei Tage dauerten. Die Braut trug eine Krone auf dem Kopf.',
        'Im Finnischen Nationalmuseum gibt es alte Brautkronen. Kronenhochzeiten werden nur noch selten gefeiert.',
      ],
    },
    sahti: {
      title: 'Sahti',
      teaser: 'Sahti ist ein altes finnisches Bier, das für Feste gebraut wird.',
      body: [
        'Sahti wird zu Hause gebraut, besonders auf dem Land. Auf manchen Hochzeiten wird es noch heute serviert.',
      ],
    },
    'fell-chapels': {
      title: 'Fjällkapellen und eine Wildniskirche',
      teaser: home.items['fell-chapels']!.teaser,
      body: [
        'In Levi steht die Marienkapelle, die 1998 fertig wurde. Dort heiraten viele Paare. Fragen Sie die Kirchengemeinde Kittilä nach Terminen.',
        'In Saariselkä steht die Pauluskapelle mit Platz für 125 Gäste. Am Pyhätunturi steht die Polarlichtkapelle, die man mieten kann.',
        'In Inari steht die Wildniskirche Pielpajärvi von 1760. Dorthin geht man zu Fuß durch den Wald, und im Sommer werden dort Paare getraut.',
      ],
      inLapland: 'In der Kirche können Sie heiraten, wenn eine Person von Ihnen der lutherischen Kirche angehört und konfirmiert ist und die andere einer christlichen Kirche angehört. Sonst können Sie um einen kirchlichen Segen bitten. Die Ehefähigkeitsprüfung ist immer nötig.',
    },
  },
  sami: {
    title: 'Eine samische Hochzeit ist kein Motto',
    body: [
      'Die Hochzeiten der Samen sind ihre eigenen Feste. Man fotografiert sie nicht ohne Erlaubnis, und Touristen werden nicht in samische Tracht gekleidet. So steht es in den Leitlinien des Samischen Parlaments von 2018.',
      'Deshalb empfehlen wir keine Hochzeiten mit samischem Motto. Wenn Sie mehr über die Samen erfahren möchten, besuchen Sie das Museum Siida in Inari oder buchen Sie eine Tour bei einem samischen Unternehmen.',
    ],
  },
  cta: {
    title: 'Hochzeit in Lappland mit Ihren eigenen Bräuchen',
    body: 'Schreiben Sie ins Formular, was Sie sich für Ihre Hochzeit wünschen.',
    venues: 'Locations ansehen',
    enquiry: 'Hochzeitsanfrage senden',
  },
};
