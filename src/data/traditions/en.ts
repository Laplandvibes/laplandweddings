import type { TraditionsHome, TraditionsPage } from './types';

export const home: TraditionsHome = {
  eyebrow: 'Finnish wedding traditions',
  title: 'How Finns get married',
  intro: 'Here you see what happens at Finnish weddings and where the customs come from.',
  readMore: 'Read more',
  allTraditions: 'All wedding traditions',
  items: {
    'bridal-sauna': {
      title: 'Bridal sauna',
      teaser: 'Before the wedding the bride went to a decorated sauna with her friends. Today it is often part of the hen party.',
    },
    'wedding-crashers': {
      title: 'Uninvited guests',
      teaser: 'A kuokkavieras comes to a wedding uninvited. The word comes from kuokka, a stick that beggars carried.',
    },
    'wedding-waltz': {
      title: 'Wedding waltz',
      teaser: 'The couple open the dancing with a waltz. Many take a dance class before the wedding.',
    },
    'fell-chapels': {
      title: 'Fell chapels',
      teaser: 'There are chapels in Levi, Saariselkä and Pyhä where you can marry. Inari has an old wilderness church.',
    },
  },
};

export const page: TraditionsPage = {
  heroEyebrow: 'Weddings in Finland',
  heroTitle: 'Finnish wedding traditions',
  heroSubtitle: "The bridal sauna, uninvited guests, the wedding waltz and Lapland's chapels.",
  intro: [
    'We write only about customs that have a source. The links are at the end of each entry.',
    'Most of these customs come from western and southern Finland. In Lapland the place is different, because you can marry on a fell or in a wilderness church. You can bring customs from your own country too.',
  ],
  tocLabel: 'On this page',
  kind: {
    living: 'Alive at weddings today',
    historical: 'Historical tradition',
    lapland: 'In Lapland',
  },
  inLaplandLabel: 'At your wedding in Lapland',
  sourcesLabel: 'Sources',
  items: {
    'bridal-sauna': {
      title: 'Bridal sauna',
      teaser: home.items['bridal-sauna']!.teaser,
      body: [
        'The sauna was decorated with flowers and leaves. The bride had her own seat and birch whisk, and people sang. The custom was known above all in eastern Finland and Karelia.',
        "Finnish sauna bathing has been on Unesco's list of intangible cultural heritage since 2020.",
        'Today the bridal sauna is often part of the hen party.',
      ],
      inLapland: 'Many hotels and cabins have a sauna. You can book it for the evening before the wedding.',
    },
    'wedding-crashers': {
      title: 'Uninvited guests',
      teaser: home.items['wedding-crashers']!.teaser,
      body: [
        'A kuokkavieras comes to a party without an invitation. One explanation is that the first ones were beggars with a hook-ended stick called a kuokka.',
        'Latvian and Lithuanian have a similar word.',
      ],
    },
    'wedding-waltz': {
      title: 'Wedding waltz',
      teaser: home.items['wedding-waltz']!.teaser,
      body: [
        'The couple dance the first dance. By tradition it is a waltz, but many now choose their own song.',
        "A well-known Finnish wedding waltz is Akseli and Elina's Wedding Waltz. It comes from the 1968 film Here Beneath the North Star.",
        'The first dance is part of weddings in many other countries too.',
      ],
      inLapland: 'Ask the venue if there is room for a musician.',
    },
    'bride-kidnapping': {
      title: 'Bride kidnapping',
      teaser: 'Friends carry off the bride during the party, and the groom wins her back by doing tasks.',
      body: [
        'Bride kidnapping is a game. The best man or friends take the bride away, and the groom has to do tasks before she comes back.',
        'Not everyone likes it. Tell the best man and maid of honour early if you do not want it at your wedding.',
      ],
    },
    'maid-of-honour': {
      title: 'Kaaso and best man',
      teaser: 'The kaaso helps the bride and the best man helps the groom.',
      body: [
        'In the past the kaaso helped the bride to dress. She was often a village seamstress or a widow. Now she is usually a friend or sister of the bride.',
        'The best man helps the groom and often gives a speech.',
      ],
      inLapland: 'The law does not require a maid of honour or best man. You need two witnesses, and they can be the same people.',
    },
    'bridal-crown': {
      title: 'Bridal crown',
      teaser: 'In western Finland brides used to wear a crown.',
      body: [
        'Crown weddings were big parties that lasted up to three days. The bride wore a crown.',
        'The National Museum of Finland has old bridal crowns. Crown weddings are now rare.',
      ],
    },
    sahti: {
      title: 'Sahti',
      teaser: 'Sahti is an old Finnish beer made for celebrations.',
      body: [
        'Sahti is brewed at home, above all in the countryside. It is still served at some weddings.',
      ],
    },
    'fell-chapels': {
      title: 'Fell chapels and a wilderness church',
      teaser: home.items['fell-chapels']!.teaser,
      body: [
        'Levi has the Chapel of St Mary, completed in 1998. Many couples marry there. Ask the parish of Kittilä for free dates.',
        'Saariselkä has the Chapel of St Paul, which seats 125 guests. Pyhätunturi has the Aurora Chapel, which you can rent.',
        'Inari has the Pielpajärvi wilderness church from 1760. You walk there through the forest, and couples marry there in summer.',
      ],
      inLapland: 'You can marry in church if one of you is a confirmed member of the Lutheran Church and the other belongs to a Christian church. Otherwise you can ask for a church blessing. You always need the examination of impediments.',
    },
  },
  sami: {
    title: 'A Sámi wedding is not a theme',
    body: [
      "Sámi weddings are the Sámi people's own celebrations. You may not photograph them without permission, and visitors do not wear Sámi dress. This is what the Sámi Parliament's guidelines from 2018 say.",
      'That is why we do not recommend Sámi-themed weddings. To learn about the Sámi, visit the Siida museum in Inari or book a tour with a Sámi company.',
    ],
  },
  cta: {
    title: 'A Lapland wedding with your own traditions',
    body: 'Tell us in the form what you want at your wedding.',
    venues: 'See the venues',
    enquiry: 'Send a wedding enquiry',
  },
};
