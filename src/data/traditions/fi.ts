import type { TraditionsHome, TraditionsPage } from './types';

export const home: TraditionsHome = {
  eyebrow: 'Hääperinteet',
  title: 'Näin Suomessa mennään naimisiin',
  intro: 'Tästä näette, mitä suomalaisissa häissä tehdään ja mistä tavat tulevat.',
  readMore: 'Lue lisää',
  allTraditions: 'Kaikki hääperinteet',
  items: {
    'bridal-sauna': {
      title: 'Morsiussauna',
      teaser: 'Ennen häitä morsian kävi koristellussa saunassa ystäviensä kanssa. Nyt sama tehdään usein polttareissa.',
    },
    'wedding-crashers': {
      title: 'Kuokkavieraat',
      teaser: 'Kuokkavieras tulee häihin kutsumatta. Sana tulee kuokasta, kepistä, joka oli kerjäläisellä mukana.',
    },
    'wedding-waltz': {
      title: 'Häävalssi',
      teaser: 'Hääpari aloittaa tanssit valssilla. Moni käy ennen häitä tanssitunnilla.',
    },
    'fell-chapels': {
      title: 'Tunturikappelit',
      teaser: 'Levillä, Saariselällä ja Pyhällä on kappeleita, joissa voi mennä vihille. Inarissa on vanha erämaakirkko.',
    },
  },
};

export const page: TraditionsPage = {
  heroEyebrow: 'Häät Suomessa',
  heroTitle: 'Hääperinteet',
  heroSubtitle: 'Morsiussauna, kuokkavieraat, häävalssi ja Lapin kappelit.',
  intro: [
    'Kerromme vain tavoista, joille löytyy lähde. Linkit ovat jokaisen kohdan lopussa.',
    'Useimmat tavat ovat Länsi- ja Etelä-Suomesta. Lapissa erilaista on paikka, sillä vihille voi mennä tunturissa tai erämaakirkossa. Voitte ottaa mukaan myös oman maanne tapoja.',
  ],
  tocLabel: 'Tällä sivulla',
  kind: {
    living: 'Elää nykyhäissä',
    historical: 'Historiallinen perinne',
    lapland: 'Lapissa',
  },
  inLaplandLabel: 'Häissänne Lapissa',
  sourcesLabel: 'Lähteet',
  items: {
    'bridal-sauna': {
      title: 'Morsiussauna',
      teaser: home.items['bridal-sauna']!.teaser,
      body: [
        'Sauna koristeltiin kukilla ja lehdillä. Morsian sai oman paikan ja oman vihdan, ja saunassa laulettiin. Tapa tunnettiin varsinkin Itä-Suomessa ja Karjalassa.',
        'Suomalainen saunominen on Unescon aineettoman kulttuuriperinnön luettelossa vuodesta 2020.',
        'Nyt morsiussauna kuuluu usein polttareihin.',
      ],
      inLapland: 'Monessa hotellissa ja mökissä on sauna. Voitte varata sen häitä edeltäväksi illaksi.',
    },
    'wedding-crashers': {
      title: 'Kuokkavieraat',
      teaser: home.items['wedding-crashers']!.teaser,
      body: [
        'Kuokkavieras tulee juhliin ilman kutsua. Erään selityksen mukaan ensimmäiset olivat kerjäläisiä, joilla oli mukana koukkupäinen keppi eli kuokka.',
        'Latviassa ja liettuassa on samanlainen sana.',
      ],
    },
    'wedding-waltz': {
      title: 'Häävalssi',
      teaser: home.items['wedding-waltz']!.teaser,
      body: [
        'Hääpari tanssii ensimmäisen tanssin. Perinteisesti se on valssi, mutta moni valitsee nyt oman kappaleen.',
        'Tunnettu suomalainen häävalssi on Akselin ja Elinan häävalssi. Se on vuoden 1968 elokuvasta Täällä Pohjantähden alla.',
        'Ensimmäinen tanssi kuuluu häihin monessa muussakin maassa.',
      ],
      inLapland: 'Kysykää hääpaikasta, mahtuuko sinne soittaja.',
    },
    'bride-kidnapping': {
      title: 'Morsiusryöstö',
      teaser: 'Ystävät vievät morsiamen kesken juhlan, ja sulhanen saa hänet takaisin tekemällä tehtäviä.',
      body: [
        'Morsiusryöstö on leikki. Bestman tai ystävät vievät morsiamen, ja sulhasen pitää tehdä tehtäviä ennen kuin morsian palaa.',
        'Kaikki eivät pidä siitä. Kertokaa bestmanille ja kaasolle ajoissa, jos ette halua sitä häihinne.',
      ],
    },
    'maid-of-honour': {
      title: 'Kaaso ja bestman',
      teaser: 'Kaaso auttaa morsianta ja bestman sulhasta.',
      body: [
        'Kaaso auttoi ennen morsianta pukeutumaan. Usein hän oli kylän ompelija tai leski. Nyt kaaso on yleensä morsiamen ystävä tai sisko.',
        'Bestman auttaa sulhasta ja pitää usein puheen.',
      ],
      inLapland: 'Laki ei vaadi kaasoa eikä bestmania. Todistajia pitää olla kaksi, ja he voivat olla samoja ihmisiä.',
    },
    'bridal-crown': {
      title: 'Morsiuskruunu',
      teaser: 'Länsi-Suomessa morsian piti ennen häissä kruunua.',
      body: [
        'Kruunuhäät olivat isot juhlat, jotka kestivät jopa kolme päivää. Morsiamella oli päässään kruunu.',
        'Kansallismuseossa on vanhoja morsiuskruunuja. Kruunuhäitä pidetään enää harvoin.',
      ],
    },
    sahti: {
      title: 'Sahti',
      teaser: 'Sahti on vanha suomalainen olut, jota tehdään juhliin.',
      body: [
        'Sahtia tehdään kotona, varsinkin maalla. Sitä tarjotaan yhä joissakin häissä.',
      ],
    },
    'fell-chapels': {
      title: 'Tunturikappelit ja erämaakirkko',
      teaser: home.items['fell-chapels']!.teaser,
      body: [
        'Levillä on Marian kappeli, joka valmistui vuonna 1998. Siellä vihitään paljon pareja. Kysykää aikoja Kittilän seurakunnasta.',
        'Saariselällä on Pyhän Paavalin kappeli, johon mahtuu 125 vierasta. Pyhätunturilla on Revontulikappeli, jonka voi vuokrata.',
        'Inarissa on Pielpajärven erämaakirkko vuodelta 1760. Sinne kävellään metsän läpi, ja siellä vihitään pareja kesällä.',
      ],
      inLapland: 'Kirkossa voi mennä vihille, jos toinen teistä kuuluu luterilaiseen kirkkoon ja on käynyt rippikoulun ja toinen kuuluu kristilliseen kirkkoon. Muuten voitte pyytää kirkollisen siunauksen. Esteiden tutkinta tarvitaan aina.',
    },
  },
  sami: {
    title: 'Saamelaishäät eivät ole teema',
    body: [
      'Saamelaisten häät ovat heidän omia juhliaan. Niitä ei kuvata ilman lupaa, eikä saamenpukua pueta matkailijalle. Näin sanovat Saamelaiskäräjien ohjeet vuodelta 2018.',
      'Siksi emme suosittele saamelaisteemaisia häitä. Jos haluatte oppia saamelaisista, käykää Siidan museossa Inarissa tai varatkaa retki saamelaiselta yritykseltä.',
    ],
  },
  cta: {
    title: 'Häät Lapissa, omilla perinteillänne',
    body: 'Kertokaa lomakkeella, mitä haluatte häihinne.',
    venues: 'Katso hääpaikat',
    enquiry: 'Lähetä hääkysely',
  },
};
