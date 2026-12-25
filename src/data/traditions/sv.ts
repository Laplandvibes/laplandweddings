import type { TraditionsHome, TraditionsPage } from './types';

export const home: TraditionsHome = {
  eyebrow: 'Finska bröllopstraditioner',
  title: 'Så gifter man sig i Finland',
  intro: 'Här ser ni vad man gör på finska bröllop och var sederna kommer ifrån.',
  readMore: 'Läs mer',
  allTraditions: 'Alla bröllopstraditioner',
  items: {
    'bridal-sauna': {
      title: 'Brudbastu',
      teaser: 'Före bröllopet gick bruden till en smyckad bastu med sina vänner. Numera gör man ofta samma sak på möhippan.',
    },
    'wedding-crashers': {
      title: 'Objudna gäster',
      teaser: 'En kuokkavieras kommer objuden till bröllopet. Ordet kommer från kuokka, en käpp som tiggare hade med sig.',
    },
    'wedding-waltz': {
      title: 'Bröllopsvals',
      teaser: 'Brudparet inleder dansen med en vals. Många går på danslektion före bröllopet.',
    },
    'fell-chapels': {
      title: 'Fjällkapell',
      teaser: 'I Levi, Saariselkä och Pyhä finns kapell där ni kan gifta er. I Enare finns en gammal ödemarkskyrka.',
    },
  },
};

export const page: TraditionsPage = {
  heroEyebrow: 'Bröllop i Finland',
  heroTitle: 'Finska bröllopstraditioner',
  heroSubtitle: 'Brudbastu, objudna gäster, bröllopsvals och Lapplands kapell.',
  intro: [
    'Vi berättar bara om seder som det finns en källa för. Länkarna finns i slutet av varje avsnitt.',
    'De flesta sederna kommer från västra och södra Finland. Det som är annorlunda i Lappland är platsen, för man kan gifta sig på fjället eller i en ödemarkskyrka. Ni kan också ta med seder från ert eget land.',
  ],
  tocLabel: 'På den här sidan',
  kind: {
    living: 'Lever kvar på dagens bröllop',
    historical: 'Historisk tradition',
    lapland: 'I Lappland',
  },
  inLaplandLabel: 'På ert bröllop i Lappland',
  sourcesLabel: 'Källor',
  items: {
    'bridal-sauna': {
      title: 'Brudbastu',
      teaser: home.items['bridal-sauna']!.teaser,
      body: [
        'Bastun smyckades med blommor och löv. Bruden fick en egen plats och en egen bastukvast, och man sjöng i bastun. Seden var känd framför allt i östra Finland och Karelen.',
        'Det finska bastubadandet finns sedan 2020 på Unescos lista över immateriellt kulturarv.',
        'Numera hör brudbastun ofta till möhippan.',
      ],
      inLapland: 'Många hotell och stugor har bastu. Ni kan boka den till kvällen före bröllopet.',
    },
    'wedding-crashers': {
      title: 'Objudna gäster',
      teaser: home.items['wedding-crashers']!.teaser,
      body: [
        'En kuokkavieras kommer till festen utan inbjudan. Enligt en förklaring var de första tiggare som hade med sig en käpp med krok i änden, en kuokka.',
        'I lettiskan och litauiskan finns ett liknande ord.',
      ],
    },
    'wedding-waltz': {
      title: 'Bröllopsvals',
      teaser: home.items['wedding-waltz']!.teaser,
      body: [
        'Brudparet dansar den första dansen. Traditionellt är det en vals, men många väljer nu en egen låt.',
        'En känd finsk bröllopsvals är Akseli och Elinas bröllopsvals. Den kommer från filmen Här under polstjärnan (Täällä Pohjantähden alla) från 1968.',
        'Den första dansen hör till bröllop i många andra länder också.',
      ],
      inLapland: 'Fråga bröllopsplatsen om det ryms en musiker där.',
    },
    'bride-kidnapping': {
      title: 'Brudrov',
      teaser: 'Vänner för bort bruden mitt under festen, och brudgummen får henne tillbaka genom att utföra uppdrag.',
      body: [
        'Brudrov är en lek. Bestmannen eller vänner för bort bruden, och brudgummen måste utföra uppdrag innan hon kommer tillbaka.',
        'Alla tycker inte om det. Säg till bestmannen och kaason i god tid om ni inte vill ha det på ert bröllop.',
      ],
    },
    'maid-of-honour': {
      title: 'Kaaso och bestman',
      teaser: 'En kaaso hjälper bruden och en bestman hjälper brudgummen.',
      body: [
        'Förr hjälpte kaason bruden att klä sig. Ofta var hon byns sömmerska eller en änka. Nu är kaason oftast en vän eller syster till bruden.',
        'Bestmannen hjälper brudgummen och håller ofta tal.',
      ],
      inLapland: 'Lagen kräver varken kaaso eller bestman. Det behövs två vittnen, och de kan vara samma personer.',
    },
    'bridal-crown': {
      title: 'Brudkrona',
      teaser: 'I västra Finland bar bruden förr krona på bröllopet.',
      body: [
        'Kronbröllop var stora fester som varade i upp till tre dagar. Bruden bar en krona på huvudet.',
        'På Finlands nationalmuseum finns gamla brudkronor. Kronbröllop hålls numera sällan.',
      ],
    },
    sahti: {
      title: 'Sahti',
      teaser: 'Sahti är ett gammalt finskt öl som görs till fester.',
      body: [
        'Sahti bryggs hemma, framför allt på landet. Det serveras fortfarande på en del bröllop.',
      ],
    },
    'fell-chapels': {
      title: 'Fjällkapell och en ödemarkskyrka',
      teaser: home.items['fell-chapels']!.teaser,
      body: [
        'I Levi finns Mariakapellet, som blev klart 1998. Där vigs många par. Fråga Kittilä församling om lediga tider.',
        'I Saariselkä finns Sankt Paulus kapell, som rymmer 125 gäster. På Pyhätunturi finns Norrskenskapellet, som går att hyra.',
        'I Enare finns Pielpajärvi ödemarkskyrka från 1760. Dit går man genom skogen, och på sommaren vigs par där.',
      ],
      inLapland: 'Ni kan gifta er i kyrkan om en av er är medlem i den lutherska kyrkan och konfirmerad, och den andra tillhör en kristen kyrka. Annars kan ni be om en kyrklig välsignelse. Hindersprövning behövs alltid.',
    },
  },
  sami: {
    title: 'Ett samiskt bröllop är inget tema',
    body: [
      'Samernas bröllop är deras egna fester. Man fotograferar dem inte utan lov, och man klär inte turister i samedräkt. Så säger Sametingets riktlinjer från 2018.',
      'Därför rekommenderar vi inte bröllop med samiskt tema. Om ni vill lära er mer om samerna kan ni besöka museet Siida i Enare eller boka en utflykt hos ett samiskt företag.',
    ],
  },
  cta: {
    title: 'Bröllop i Lappland med era egna traditioner',
    body: 'Berätta i formuläret vad ni vill ha på ert bröllop.',
    venues: 'Se vigselplatserna',
    enquiry: 'Skicka en bröllopsförfrågan',
  },
};
