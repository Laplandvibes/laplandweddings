import type { TraditionsHome, TraditionsPage } from './types';

export const home: TraditionsHome = {
  eyebrow: '芬兰婚礼传统',
  title: '芬兰人这样结婚',
  intro: '在这里可以看到芬兰婚礼上会做什么，以及这些习俗从哪里来。',
  readMore: '了解更多',
  allTraditions: '查看全部婚礼传统',
  items: {
    'bridal-sauna': {
      title: '新娘桑拿',
      teaser: '从前，新娘在婚礼前会和朋友们一起去装饰过的桑拿房。现在，大家常在告别单身派对上这样做。',
    },
    'wedding-crashers': {
      title: '不请自来的客人',
      teaser: 'kuokkavieras是指没有受邀就来参加婚礼的人。这个词源自kuokka，一种乞丐随身带的棍子。',
    },
    'wedding-waltz': {
      title: '婚礼华尔兹',
      teaser: '新人用华尔兹开舞。许多人在婚礼前去上舞蹈课。',
    },
    'fell-chapels': {
      title: '山丘小教堂',
      teaser: '莱维、萨利色尔卡和皮哈有可以举行仪式的小教堂。伊纳里有一座古老的荒野教堂。',
    },
  },
};

export const page: TraditionsPage = {
  heroEyebrow: '芬兰的婚礼',
  heroTitle: '芬兰婚礼传统',
  heroSubtitle: '新娘桑拿、不请自来的客人、婚礼华尔兹和拉普兰的小教堂。',
  intro: [
    '我们只介绍有出处的习俗。链接在每一节的末尾。',
    '大多数习俗来自芬兰西部和南部。拉普兰的不同之处在于地点，因为可以在山丘上或荒野教堂里举行仪式。你们也可以加入本国的习俗。',
  ],
  tocLabel: '本页内容',
  kind: {
    living: '如今婚礼仍在沿用',
    historical: '历史传统',
    lapland: '在拉普兰',
  },
  inLaplandLabel: '在拉普兰举办婚礼时',
  sourcesLabel: '来源',
  items: {
    'bridal-sauna': {
      title: '新娘桑拿',
      teaser: home.items['bridal-sauna']!.teaser,
      body: [
        '桑拿房用鲜花和树叶装饰。新娘有自己的座位和自己的桦树枝束，大家在桑拿房里唱歌。这个习俗在芬兰东部和卡累利阿尤其为人所知。',
        '自2020年起，芬兰桑拿文化列入联合国教科文组织的非物质文化遗产名录。',
        '现在，新娘桑拿常常是告别单身派对的一部分。',
      ],
      inLapland: '许多酒店和木屋都有桑拿。你们可以订在婚礼前一天晚上使用。',
    },
    'wedding-crashers': {
      title: '不请自来的客人',
      teaser: home.items['wedding-crashers']!.teaser,
      body: [
        'kuokkavieras是指没有受邀就来参加聚会的人。有一种说法认为，最早的这类人是乞丐，他们带着一根带钩的棍子，叫作kuokka。',
        '拉脱维亚语和立陶宛语里有类似的词。',
      ],
    },
    'wedding-waltz': {
      title: '婚礼华尔兹',
      teaser: home.items['wedding-waltz']!.teaser,
      body: [
        '新人跳第一支舞。传统上是华尔兹，但现在许多人选自己喜欢的歌曲。',
        '一首著名的芬兰婚礼华尔兹是《阿克塞利与埃莉娜的婚礼华尔兹》。它出自1968年的电影《在北极星下》（Täällä Pohjantähden alla）。',
        '在许多其他国家，第一支舞也是婚礼的一部分。',
      ],
      inLapland: '请问问婚礼场地，是否容得下一位乐手。',
    },
    'bride-kidnapping': {
      title: '抢新娘',
      teaser: '聚会进行到一半，朋友们把新娘带走，新郎要完成任务才能把她赢回来。',
      body: [
        '抢新娘是一个游戏。伴郎或朋友们带走新娘，新郎必须先完成任务，新娘才会回来。',
        '不是每个人都喜欢。如果你们不希望婚礼上有这个环节，请尽早告诉伴郎和伴娘（kaaso）。',
      ],
    },
    'maid-of-honour': {
      title: '伴娘与伴郎',
      teaser: '伴娘（kaaso）协助新娘，伴郎协助新郎。',
      body: [
        '从前，kaaso帮新娘穿衣打扮。她往往是村里的裁缝或寡妇。现在，kaaso通常是新娘的朋友或姐妹。',
        '伴郎协助新郎，也常常致辞。',
      ],
      inLapland: '法律不要求有伴娘（kaaso）或伴郎。见证人必须有两名，可以由伴娘和伴郎担任。',
    },
    'bridal-crown': {
      title: '新娘冠冕',
      teaser: '从前在芬兰西部，新娘在婚礼上戴冠冕。',
      body: [
        '冠冕婚礼是盛大的庆典，最长可持续三天。新娘头戴冠冕。',
        '芬兰国家博物馆有古老的新娘冠冕。冠冕婚礼如今已经很少举行。',
      ],
    },
    sahti: {
      title: '萨赫蒂啤酒',
      teaser: '萨赫蒂是一种古老的芬兰啤酒，为庆典而酿。',
      body: [
        '萨赫蒂在家里酿造，尤其是在乡村。如今仍有一些婚礼供应它。',
      ],
    },
    'fell-chapels': {
      title: '山丘小教堂与荒野教堂',
      teaser: home.items['fell-chapels']!.teaser,
      body: [
        '莱维有圣玛利亚小教堂，建成于1998年。许多新人在那里举行仪式。可用时间请向基蒂莱堂区询问。',
        '萨利色尔卡有圣保罗小教堂，可容纳125位宾客。皮哈山丘（Pyhätunturi）有极光小教堂，可以租用。',
        '伊纳里有1760年的皮耶尔帕耶尔维（Pielpajärvi）荒野教堂。去那里要步行穿过森林，夏天有新人在那里举行仪式。',
      ],
      inLapland: '如果你们其中一人是路德宗教会成员并上过坚信礼课程，另一人属于基督宗教的某个教会，就可以在教堂举行仪式。否则，你们可以请求教会祝福。婚姻障碍审查在任何情况下都需要。',
    },
  },
  sami: {
    title: '萨米婚礼不是婚礼主题',
    body: [
      '萨米婚礼是萨米人自己的庆典。未经许可不得拍摄，也不给游客穿萨米民族服装。萨米议会2018年的准则就是这样写的。',
      '因此我们不推荐萨米主题婚礼。如果想了解萨米人，请参观伊纳里的Siida博物馆，或预订萨米公司的行程。',
    ],
  },
  cta: {
    title: '融入您自己传统的拉普兰婚礼',
    body: '请在表单里告诉我们，你们希望婚礼上有什么。',
    venues: '查看婚礼场地',
    enquiry: '发送婚礼咨询',
  },
};
