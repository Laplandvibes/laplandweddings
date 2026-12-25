import type { MouseEvent } from 'react';
import PageHero from '../components/PageHero';
import Section from '../components/Section';
import SEO from '../components/SEO';
import PartnerForm from '../components/PartnerForm';
import { useLang } from '../i18n/LangContext';
import { pickLocalized, type Localized } from '../data/localized';
import { seasonal, type SeasonalImage } from '../data/season';
import { Inbox, Megaphone, ShieldCheck, Handshake, Globe, Languages, Sun } from 'lucide-react';

/**
 * B2B partner-recruitment page. Localized across all 11 site locales.
 *
 * NOTE (2026-06-12): kept `noindex` and intentionally absent from nav + sitemap +
 * prerender map until Vesa signs off on the public pricing. Reachable only via
 * direct URL /partner-with-us for review. To promote: remove noindex here, add
 * '/partner-with-us' to scripts/generate-sitemap.mjs enPaths + scripts/prerender-meta.mjs
 * top map, and add a nav/footer link.
 *
 * Visitor reach is stated qualitatively + with true facts (25+ sites, 12 languages,
 * year-round) — no fabricated numbers. Add real traffic figures here when available.
 */

type Stat = { stat: Localized<string>; label: Localized<string> };
type Card = { title: Localized<string>; body: Localized<string> };
type Step = { n: string; title: Localized<string>; body: Localized<string> };

const conceptStats: { icon: typeof Globe; data: Stat }[] = [
  {
    icon: Globe,
    data: {
      stat: { en: '25+', fi: '25+', de: '25+', ja: '25+', es: '25+', 'pt-BR': '25+', 'zh-CN': '25+', ko: '25+', fr: '25+', it: '25+', nl: '25+' , sv: '25+'},
      label: {
        en: 'websites about Lapland',
        fi: 'matkasivustoa Lapista',
        de: 'Reisewebsites über Lappland',
        ja: 'のラップランド旅行サイト',
        es: 'webs de viajes sobre Laponia',
        'pt-BR': 'sites de viagem sobre a Lapônia',
        'zh-CN': '个拉普兰旅行网站',
        ko: '개의 라플란드 여행 사이트',
        fr: 'sites de voyage sur la Laponie',
        it: 'siti di viaggio sulla Lapponia',
        nl: 'reissites over Lapland', sv: 'resesajter om Lappland',
      },
    },
  },
  {
    icon: Languages,
    data: {
      stat: { en: '12', fi: '12', de: '12', ja: '12', es: '12', 'pt-BR': '12', 'zh-CN': '12', ko: '12', fr: '12', it: '12', nl: '12' , sv: '12'},
      label: {
        en: 'languages, so couples come from many countries',
        fi: 'kieltä, joten pareja tulee monesta maasta',
        de: 'Sprachen, deshalb kommen Paare aus vielen Ländern',
        ja: '言語で読めるので、多くの国からカップルが訪れます',
        es: 'idiomas, así que vienen parejas de muchos países',
        'pt-BR': 'idiomas, por isso vêm casais de muitos países',
        'zh-CN': '种语言，所以新人来自许多国家',
        ko: '개 언어로 제공되어 여러 나라에서 커플이 찾아옵니다',
        fr: 'langues, des couples viennent donc de nombreux pays',
        it: 'lingue, così le coppie arrivano da molti Paesi',
        nl: 'talen, dus paren komen uit veel landen', sv: 'språk, så paren kommer från många länder',
      },
    },
  },
  {
    icon: Sun,
    data: {
      stat: {
        en: 'Year-round', fi: 'Ympäri vuoden', de: 'Ganzjährig', ja: '通年',
        es: 'Todo el año', 'pt-BR': 'O ano todo', 'zh-CN': '全年', ko: '연중',
        fr: 'Toute l’année', it: 'Tutto l’anno', nl: 'Het hele jaar', sv: 'Året runt',
      },
      label: {
        en: 'Under the Northern Lights in winter, the midnight sun in summer. Weddings every month.',
        fi: 'Talvella revontulien alla, kesällä keskiyön auringossa. Häitä Lapissa joka kuukausi.',
        de: 'Im Winter unter den Polarlichtern, im Sommer in der Mitternachtssonne. Hochzeiten in jedem Monat.',
        ja: '冬はオーロラの下、夏は白夜のもとで、毎月どこかで結婚式が。',
        es: 'Bajo la aurora boreal en invierno, el sol de medianoche en verano: bodas cada mes.',
        'pt-BR': 'Sob a aurora boreal no inverno, o sol da meia-noite no verão. Casamentos todos os meses.',
        'zh-CN': '冬季在北极光下，夏季在午夜阳光中，每个月都有婚礼。',
        ko: '겨울에는 오로라 아래에서, 여름에는 백야 속에서, 매달 결혼식이 열립니다.',
        fr: 'Sous les aurores boréales en hiver, le soleil de minuit en été. Des mariages chaque mois.',
        it: 'Sotto l’aurora boreale d’inverno, il sole di mezzanotte d’estate. Matrimoni ogni mese.',
        nl: 'Onder het noorderlicht in de winter, de middernachtzon in de zomer. Elke maand bruiloften.', sv: 'Under norrskenet på vintern, midnattssolen på sommaren. Bröllop varje månad.',
      },
    },
  },
];

const valueProps: { icon: typeof Inbox; data: Card }[] = [
  {
    icon: Inbox,
    data: {
      title: {
        en: 'Couples looking for a venue', fi: 'Pareja, jotka etsivät hääpaikkaa',
        de: 'Paare, die eine Hochzeitslocation suchen', ja: '結婚式会場を探しているカップル',
        es: 'Parejas que buscan un lugar para su boda', 'pt-BR': 'Casais que procuram um local de casamento',
        'zh-CN': '正在寻找婚礼场地的新人', ko: '결혼식 장소를 찾는 커플',
        fr: 'Des couples qui cherchent un lieu de mariage', it: 'Coppie in cerca di una location',
        nl: 'Paren die een trouwlocatie zoeken', sv: 'Par som söker bröllopsplats',
      },
      body: {
        en: 'You see the date, number of guests, budget and wishes right away.',
        fi: 'Näette heti päivän, vieraiden määrän, budjetin ja toiveet.',
        de: 'Sie sehen sofort Datum, Zahl der Gäste, Budget und Wünsche.',
        ja: '日にち、ゲストの人数、予算、希望がすぐにわかります。',
        es: 'Ven al momento la fecha, el número de invitados, el presupuesto y los deseos de la pareja.',
        'pt-BR': 'Vocês veem na hora a data, o número de convidados, o orçamento e os desejos do casal.',
        'zh-CN': '您马上就能看到日期、宾客人数、预算和期望。',
        ko: '날짜, 하객 수, 예산, 희망 사항을 바로 볼 수 있습니다.',
        fr: 'Vous voyez tout de suite la date, le nombre d’invités, le budget et les souhaits.',
        it: 'Vedete subito la data, il numero di invitati, il budget e i desideri.',
        nl: 'U ziet meteen de datum, het aantal gasten, het budget en de wensen.', sv: 'Ni ser direkt datum, antal gäster, budget och önskemål.',
      },
    },
  },
  {
    icon: Megaphone,
    data: {
      title: {
        en: 'We bring the visitors', fi: 'Me tuomme kävijät',
        de: 'Wir bringen die Besucher', ja: 'サイトへの集客は私たちが担当',
        es: 'Nosotros traemos las visitas', 'pt-BR': 'Nós trazemos os visitantes',
        'zh-CN': '我们带来访客', ko: '방문자는 저희가 모읍니다',
        fr: 'Nous amenons les visiteurs', it: 'I visitatori li portiamo noi',
        nl: 'Wij brengen de bezoekers', sv: 'Vi står för besökarna',
      },
      body: {
        en: 'The site is in 12 languages. Being seen costs you nothing.',
        fi: 'Sivut ovat 12 kielellä. Näkyvyys ei maksa teille mitään.',
        de: 'Die Seiten gibt es in 12 Sprachen. Die Präsenz kostet Sie nichts.',
        ja: 'サイトは12言語です。掲載に費用は一切かかりません。',
        es: 'La web está en 12 idiomas. Aparecer en ella no les cuesta nada.',
        'pt-BR': 'O site está em 12 idiomas. Aparecer nele não custa nada para vocês.',
        'zh-CN': '网站有12种语言。展示不收您任何费用。',
        ko: '사이트는 12개 언어로 되어 있습니다. 소개되는 데 드는 비용은 없습니다.',
        fr: 'Le site est en 12 langues. Y figurer ne vous coûte rien.',
        it: 'Le pagine sono in 12 lingue. La visibilità non vi costa nulla.',
        nl: 'De pagina’s zijn er in 12 talen. Zichtbaar zijn kost u niets.', sv: 'Sidorna finns på 12 språk. Synligheten kostar er ingenting.',
      },
    },
  },
  {
    icon: ShieldCheck,
    data: {
      title: {
        en: 'Your first enquiry is free', fi: 'Ensimmäinen kysely ilmaiseksi',
        de: 'Erste Anfrage kostenlos', ja: '最初のお問い合わせは無料',
        es: 'La primera solicitud es gratis', 'pt-BR': 'A primeira solicitação é grátis',
        'zh-CN': '第一条咨询免费', ko: '첫 문의는 무료',
        fr: 'Première demande gratuite', it: 'La prima richiesta è gratuita',
        nl: 'De eerste aanvraag is gratis', sv: 'Första förfrågan gratis',
      },
      body: {
        en: 'No monthly fee and no start-up fee.',
        fi: 'Ei kuukausimaksua eikä aloitusmaksua.',
        de: 'Keine Monatsgebühr und keine Startgebühr.',
        ja: '月額料金も初期費用もありません。',
        es: 'Sin cuota mensual ni cuota de alta.',
        'pt-BR': 'Sem mensalidade e sem taxa de adesão.',
        'zh-CN': '没有月费，也没有启动费。',
        ko: '월 이용료도 가입비도 없습니다.',
        fr: 'Ni abonnement mensuel ni frais de démarrage.',
        it: 'Nessun canone mensile e nessun costo di attivazione.',
        nl: 'Geen maandbedrag en geen opstartkosten.', sv: 'Ingen månadsavgift och ingen startavgift.',
      },
    },
  },
  {
    icon: Handshake,
    data: {
      title: {
        en: 'You deal with the couple directly', fi: 'Sovitte häistä suoraan parin kanssa',
        de: 'Sie vereinbaren die Hochzeit direkt mit dem Paar', ja: '結婚式の内容はカップルと直接相談',
        es: 'Acuerdan la boda directamente con la pareja', 'pt-BR': 'Vocês combinam o casamento direto com o casal',
        'zh-CN': '直接与新人商定婚礼', ko: '결혼식은 커플과 직접 협의합니다',
        fr: 'Vous vous mettez d’accord directement avec le couple', it: 'Concordate le nozze direttamente con la coppia',
        nl: 'U regelt de bruiloft rechtstreeks met het paar', sv: 'Ni gör upp om bröllopet direkt med paret',
      },
      body: {
        en: "You get the couple's contact details, make an offer and agree everything yourselves.",
        fi: 'Saatte parin yhteystiedot, teette tarjouksen ja sovitte kaiken itse.',
        de: 'Sie erhalten die Kontaktdaten des Paares, machen ein Angebot und vereinbaren alles selbst.',
        ja: 'カップルの連絡先を受け取り、見積もりを出し、すべてを直接取り決めていただきます。',
        es: 'Reciben los datos de contacto de la pareja, hacen una oferta y lo acuerdan todo ustedes mismos.',
        'pt-BR': 'Vocês recebem os dados de contato do casal, fazem uma proposta e combinam tudo por conta própria.',
        'zh-CN': '您会得到新人的联系方式，提交报价，并自行商定一切。',
        ko: '커플의 연락처를 받아 견적을 보내고, 모든 것을 직접 협의합니다.',
        fr: 'Vous recevez les coordonnées du couple, faites un devis et convenez de tout vous-mêmes.',
        it: 'Ricevete i contatti della coppia, inviate un preventivo e concordate tutto voi.',
        nl: 'U krijgt de contactgegevens van het paar, maakt een offerte en spreekt alles zelf af.', sv: 'Ni får parets kontaktuppgifter, lämnar en offert och kommer överens om allt själva.',
      },
    },
  },
];

const steps: Step[] = [
  {
    n: '1',
    title: {
      en: 'Fill in the application', fi: 'Täyttäkää hakemus', de: 'Füllen Sie die Bewerbung aus', ja: '申込書に記入',
      es: 'Rellenen la candidatura', 'pt-BR': 'Preencham a candidatura', 'zh-CN': '填写申请', ko: '신청서를 작성하세요',
      fr: 'Remplissez votre candidature', it: 'Compilate la candidatura', nl: 'Vul het aanmeldformulier in', sv: 'Fyll i ansökan',
    },
    body: {
      en: 'We check that you can run the whole wedding, alone or with partners.',
      fi: 'Tarkistamme, että voitte hoitaa koko häät itse tai kumppaneiden kanssa.',
      de: 'Wir prüfen, ob Sie die ganze Hochzeit übernehmen können, allein oder mit Partnern.',
      ja: '結婚式のすべてを、自社だけで、または提携先と一緒に手がけられることを確認します。',
      es: 'Comprobamos que pueden encargarse de toda la boda, por su cuenta o con colaboradores.',
      'pt-BR': 'Verificamos se vocês podem cuidar do casamento inteiro, por conta própria ou com parceiros.',
      'zh-CN': '我们会确认您能独自或与合作伙伴一起承办整场婚礼。',
      ko: '직접 또는 파트너와 함께 결혼식 전체를 맡을 수 있는지 확인합니다.',
      fr: 'Nous vérifions que vous pouvez assurer tout le mariage, seuls ou avec des partenaires.',
      it: 'Verifichiamo che possiate gestire l’intero matrimonio, da soli o con dei partner.',
      nl: 'We controleren of u de hele bruiloft kunt verzorgen, zelf of met partners.', sv: 'Vi kontrollerar att ni kan sköta hela bröllopet, själva eller med samarbetspartner.',
    },
  },
  {
    n: '2',
    title: {
      en: 'You receive enquiries', fi: 'Saatte kyselyitä', de: 'Sie erhalten Anfragen', ja: 'お問い合わせが届く',
      es: 'Reciben solicitudes', 'pt-BR': 'Vocês recebem solicitações', 'zh-CN': '收到咨询', ko: '문의를 받습니다',
      fr: 'Vous recevez des demandes', it: 'Ricevete le richieste', nl: 'U krijgt aanvragen', sv: 'Ni får förfrågningar',
    },
    body: {
      en: 'When the couple agrees, we send the enquiry to up to three partners, matched by region, style and price tier.',
      fi: 'Kun pari on antanut luvan, lähetämme kyselyn enintään kolmelle kumppanille alueen, tyylin ja hintatason mukaan.',
      de: 'Wenn das Paar zugestimmt hat, senden wir die Anfrage an bis zu drei Partner, abgestimmt auf Region, Stil und Preisklasse.',
      ja: 'カップルの同意を得たうえで、お問い合わせを最大3つのパートナーへ、地域、スタイル、価格帯に合わせてお送りします。',
      es: 'Cuando la pareja da su permiso, enviamos la consulta a un máximo de tres socios, según la región, el estilo y el nivel de precio.',
      'pt-BR': 'Quando o casal autoriza, enviamos a solicitação para até três parceiros, de acordo com a região, o estilo e a faixa de preço.',
      'zh-CN': '在情侣同意后，我们会按地区、风格和价格档位，将咨询发送给最多三位合作伙伴。',
      ko: '커플의 동의를 받은 뒤, 지역, 스타일, 가격대에 맞춰 최대 세 파트너에게 문의를 보냅니다.',
      fr: 'Avec l’accord du couple, nous envoyons la demande à trois partenaires au maximum, selon la région, le style et la gamme de prix.',
      it: 'Quando la coppia ci dà il permesso, inviamo la richiesta a un massimo di tre partner, in base a regione, stile e fascia di prezzo.',
      nl: 'Als het stel toestemming geeft, sturen we de aanvraag naar maximaal drie partners, afgestemd op regio, stijl en prijsklasse.', sv: 'När paret har gett sitt tillstånd skickar vi förfrågan till upp till tre partner, matchade efter region, stil och prisklass.',
    },
  },
  {
    n: '3',
    title: {
      en: 'You reply to the couple', fi: 'Vastaatte parille', de: 'Sie antworten dem Paar', ja: 'カップルに返信',
      es: 'Responden a la pareja', 'pt-BR': 'Vocês respondem ao casal', 'zh-CN': '回复新人', ko: '커플에게 답변합니다',
      fr: 'Vous répondez au couple', it: 'Rispondete alla coppia', nl: 'U antwoordt het paar', sv: 'Ni svarar paret',
    },
    body: {
      en: 'You make an offer and arrange the wedding.',
      fi: 'Teette tarjouksen ja järjestätte häät.',
      de: 'Sie machen ein Angebot und richten die Hochzeit aus.',
      ja: '見積もりを出し、結婚式を手がけていただきます。',
      es: 'Hacen una oferta y organizan la boda.',
      'pt-BR': 'Vocês fazem uma proposta e organizam o casamento.',
      'zh-CN': '您提交报价并承办婚礼。',
      ko: '견적을 보내고 결혼식을 맡아 진행합니다.',
      fr: 'Vous faites un devis et organisez le mariage.',
      it: 'Inviate un preventivo e organizzate il matrimonio.',
      nl: 'U maakt een offerte en organiseert de bruiloft.', sv: 'Ni lämnar en offert och ordnar bröllopet.',
    },
  },
];

const expectations: Card[] = [
  {
    title: {
      en: 'You run the whole wedding', fi: 'Hoidatte koko häät', de: 'Sie übernehmen die ganze Hochzeit', ja: '結婚式のすべてを担当できる',
      es: 'Se encargan de toda la boda', 'pt-BR': 'Vocês cuidam do casamento inteiro', 'zh-CN': '承办整场婚礼', ko: '결혼식 전체를 맡습니다',
      fr: 'Vous assurez tout le mariage', it: 'Gestite l’intero matrimonio', nl: 'U verzorgt de hele bruiloft', sv: 'Ni sköter hela bröllopet',
    },
    body: {
      en: 'Venue, ceremony, food, photos, rooms and transport, alone or with partners.',
      fi: 'Paikka, vihkiminen, ruoka, kuvaus, majoitus ja kyydit itse tai kumppaneiden kanssa.',
      de: 'Ort, Trauung, Essen, Fotos, Unterkunft und Transfers, allein oder mit Partnern.',
      ja: '会場、挙式、食事、撮影、宿泊、送迎を、自社だけで、または提携先と一緒に。',
      es: 'Lugar, ceremonia, comida, fotografía, alojamiento y transporte, por su cuenta o con colaboradores.',
      'pt-BR': 'Local, cerimônia, comida, fotografia, hospedagem e transporte, por conta própria ou com parceiros.',
      'zh-CN': '场地、仪式、餐饮、摄影、住宿和接送，由您独自或与合作伙伴一起负责。',
      ko: '장소, 결혼식, 음식, 촬영, 숙박, 교통편을 직접 또는 파트너와 함께 맡습니다.',
      fr: 'Lieu, cérémonie, repas, photos, hébergement et transports, seuls ou avec des partenaires.',
      it: 'Location, cerimonia, cibo, foto, alloggio e trasporti, da soli o con dei partner.',
      nl: 'Locatie, plechtigheid, eten, fotografie, verblijf en vervoer, zelf of met partners.', sv: 'Plats, vigsel, mat, fotografering, boende och transporter, själva eller med samarbetspartner.',
    },
  },
  {
    title: {
      en: 'Experience of weddings in Lapland', fi: 'Kokemusta häistä Lapissa', de: 'Erfahrung mit Hochzeiten in Lappland', ja: 'ラップランドでの結婚式の経験',
      es: 'Experiencia en bodas en Laponia', 'pt-BR': 'Experiência com casamentos na Lapônia', 'zh-CN': '有在拉普兰办婚礼的经验', ko: '라플란드 결혼식 경험',
      fr: 'Une expérience des mariages en Laponie', it: 'Esperienza di matrimoni in Lapponia', nl: 'Ervaring met bruiloften in Lapland', sv: 'Erfarenhet av bröllop i Lappland',
    },
    body: {
      en: 'You have already arranged weddings here.',
      fi: 'Olette jo järjestäneet häitä täällä.',
      de: 'Sie haben hier schon Hochzeiten ausgerichtet.',
      ja: 'すでにラップランドで結婚式を手がけたことがある会社。',
      es: 'Ya han organizado bodas aquí.',
      'pt-BR': 'Vocês já organizaram casamentos aqui.',
      'zh-CN': '您已经在这里承办过婚礼。',
      ko: '이미 이곳에서 결혼식을 진행한 경험이 있습니다.',
      fr: 'Vous avez déjà organisé des mariages ici.',
      it: 'Avete già organizzato matrimoni qui.',
      nl: 'U hebt hier al bruiloften georganiseerd.', sv: 'Ni har redan ordnat bröllop här.',
    },
  },
  {
    title: {
      en: 'You reply quickly', fi: 'Vastaatte nopeasti', de: 'Sie antworten schnell', ja: '返信が早い',
      es: 'Responden rápido', 'pt-BR': 'Vocês respondem rápido', 'zh-CN': '回复迅速', ko: '빠르게 답변합니다',
      fr: 'Vous répondez vite', it: 'Rispondete in tempi brevi', nl: 'U reageert snel', sv: 'Ni svarar snabbt',
    },
    body: {
      en: 'You reply within a week and help with the DVV paperwork too.',
      fi: 'Vastaatte viikon sisällä ja autatte myös DVV:n papereissa.',
      de: 'Sie antworten innerhalb einer Woche und helfen auch bei den Papieren für die DVV.',
      ja: '1週間以内に返信し、DVVの書類も手伝える会社。',
      es: 'Responden en el plazo de una semana y también ayudan con los papeles del DVV.',
      'pt-BR': 'Vocês respondem em até uma semana e também ajudam com os papéis do DVV.',
      'zh-CN': '您在一周内回复，也协助办理DVV的文件。',
      ko: '일주일 안에 답변하고 DVV 서류도 도와줍니다.',
      fr: 'Vous répondez en moins d’une semaine et aidez aussi pour les papiers du DVV.',
      it: 'Rispondete entro una settimana e aiutate anche con i documenti del DVV.',
      nl: 'U reageert binnen een week en helpt ook met de papieren voor het DVV.', sv: 'Ni svarar inom en vecka och hjälper också till med papperen till DVV.',
    },
  },
];

const terms: Card[] = [
  {
    title: {
      en: 'A clear agreement', fi: 'Sopimus pohjana', de: 'Eine klare Vereinbarung', ja: '明確な合意',
      es: 'Un acuerdo claro', 'pt-BR': 'Um acordo claro', 'zh-CN': '清晰的协议', ko: '명확한 계약',
      fr: 'Un accord clair', it: 'Un accordo chiaro', nl: 'Een heldere overeenkomst', sv: 'Ett tydligt avtal',
    },
    body: {
      en: 'Every partnership starts from a simple written agreement we walk through together before your first lead. No monthly fees, no lock-in: just fair terms on both sides.',
      fi: 'Kumppanuus perustuu selkeään sopimukseen, jonka käymme yhdessä läpi ennen ensimmäistä liidiä. Ei kuukausimaksuja eikä sitoutumista: vain reilut ehdot puolin ja toisin.',
      de: 'Jede Partnerschaft beginnt mit einer einfachen schriftlichen Vereinbarung, die wir vor Ihrem ersten Lead gemeinsam durchgehen. Keine monatlichen Gebühren, keine Bindung: nur faire Bedingungen für beide Seiten.',
      ja: 'すべてのパートナーシップは、最初のリードの前に一緒に確認するシンプルな書面合意から始まります。月額料金なし、拘束なし。双方にとって公正な条件だけ。',
      es: 'Toda colaboración parte de un acuerdo escrito sencillo que repasamos juntos antes de su primer lead. Sin cuotas mensuales, sin permanencia: solo condiciones justas para ambas partes.',
      'pt-BR': 'Toda parceria começa com um acordo escrito simples que revisamos juntos antes do seu primeiro lead. Sem mensalidades, sem fidelidade: apenas condições justas para os dois lados.',
      'zh-CN': '每段合作都从一份简单的书面协议开始，在你收到第一条线索前我们会一起过一遍。无月费、无锁定，只有对双方公平的条款。',
      ko: '모든 파트너십은 첫 리드 전에 함께 검토하는 간단한 서면 계약에서 시작됩니다. 월 요금도, 약정도 없습니다. 양측 모두에게 공정한 조건만 있습니다.',
      fr: 'Chaque partenariat part d’un accord écrit simple que nous parcourons ensemble avant votre premier lead. Pas de frais mensuels, pas d’engagement : juste des conditions équitables des deux côtés.',
      it: 'Ogni collaborazione parte da un semplice accordo scritto che esaminiamo insieme prima del Suo primo lead. Nessun canone mensile, nessun vincolo: solo condizioni eque per entrambe le parti.',
      nl: 'Elke samenwerking start vanuit een eenvoudige schriftelijke overeenkomst die we samen doornemen vóór uw eerste lead. Geen maandelijkse kosten, geen vaste binding: alleen eerlijke voorwaarden aan beide kanten.', sv: 'Varje samarbete börjar med ett enkelt skriftligt avtal som vi går igenom tillsammans innan ditt första lead. Inga månadsavgifter, ingen bindningstid: bara rättvisa villkor för båda parter.',
    },
  },
  {
    title: {
      en: 'Quality and responsibility', fi: 'Laatu ja vastuu', de: 'Qualität und Verantwortung', ja: '品質と責任',
      es: 'Calidad y responsabilidad', 'pt-BR': 'Qualidade e responsabilidade', 'zh-CN': '质量与责任', ko: '품질과 책임',
      fr: 'Qualité et responsabilité', it: 'Qualità e responsabilità', nl: 'Kwaliteit en verantwoordelijkheid', sv: 'Kvalitet och ansvar',
    },
    body: {
      en: 'We improve lead quality continuously, but couples enter their own details and we cannot guarantee every lead. Once a lead is delivered, the couple is yours to serve and yours to answer for. You own the relationship end to end.',
      fi: 'Parannamme liidien laatua jatkuvasti, mutta pari täyttää tietonsa itse, emmekä voi taata jokaisen liidin laatua. Kun liidi on toimitettu, parin palvelu ja vastuu siirtyvät sinulle. Omistat asiakassuhteen alusta loppuun.',
      de: 'Wir verbessern die Lead-Qualität laufend, aber Paare geben ihre Daten selbst ein, und wir können nicht jeden Lead garantieren. Sobald ein Lead übergeben ist, gehen die Betreuung des Paares, und die Verantwortung dafür, auf Sie über. Sie besitzen die Beziehung von Anfang bis Ende.',
      ja: 'リードの品質は継続的に改善していますが、情報はカップル自身が入力するため、すべてのリードを保証することはできません。リードが引き渡された時点で、カップルへの対応とその責任はあなたに移ります。関係は最初から最後まであなたのものです。',
      es: 'Mejoramos continuamente la calidad de los leads, pero las parejas introducen sus propios datos y no podemos garantizar cada lead. Una vez entregado el lead, atender a la pareja, y la responsabilidad de ello, pasa a usted. La relación es suya de principio a fin.',
      'pt-BR': 'Melhoramos a qualidade dos leads continuamente, mas os casais inserem os próprios dados e não podemos garantir cada lead. Depois que o lead é entregue, atender o casal, e a responsabilidade por isso, passa a ser sua. O relacionamento é seu do início ao fim.',
      'zh-CN': '我们持续提升线索质量，但资料由情侣自行填写，我们无法保证每一条线索。线索一经交付，服务情侣及相应责任便转交给你。这段关系自始至终归你所有。',
      ko: '리드 품질을 지속적으로 개선하지만, 정보는 커플이 직접 입력하므로 모든 리드를 보장할 수는 없습니다. 리드가 전달되면 커플 응대와 그 책임은 여러분에게 넘어갑니다. 관계는 처음부터 끝까지 여러분의 것입니다.',
      fr: 'Nous améliorons en continu la qualité des leads, mais les couples saisissent eux-mêmes leurs informations et nous ne pouvons garantir chaque lead. Une fois le lead transmis, le service au couple, et la responsabilité qui en découle, vous revient. La relation vous appartient de bout en bout.',
      it: 'Miglioriamo costantemente la qualità dei lead, ma sono le coppie a inserire i propri dati e non possiamo garantire ogni lead. Una volta consegnato il lead, la cura della coppia, e la relativa responsabilità, passa a Lei. La relazione è Sua dall’inizio alla fine.',
      nl: 'We verbeteren de leadkwaliteit voortdurend, maar stellen vullen hun eigen gegevens in en we kunnen niet elke lead garanderen. Zodra een lead is geleverd, gaan de bediening van het stel, en de verantwoordelijkheid daarvoor, naar u over. De relatie is van begin tot eind van u.', sv: 'Vi förbättrar leadkvaliteten löpande, men det är paren själva som fyller i sina uppgifter, så vi kan inte garantera varje lead. När ett lead väl är levererat är det du som tar hand om paret och du som ansvarar för det. Relationen är din från start till slut.',
    },
  },
  {
    title: {
      en: 'Report and credit', fi: 'Reklamaatio ja hyvitys', de: 'Melden und gutschreiben', ja: '報告とクレジット',
      es: 'Avísenos y reciba un crédito', 'pt-BR': 'Reporte e receba crédito', 'zh-CN': '反馈与抵扣', ko: '신고와 크레딧',
      fr: 'Signaler et créditer', it: 'Segnali e riceva un credito', nl: 'Melden en crediteren', sv: 'Rapportering och kreditering',
    },
    body: {
      en: 'If a lead turns out to be clearly invalid (wrong contact details, or not a genuine enquiry), tell us and we credit it against your next lead. You only ever pay for real couples.',
      fi: 'Jos liidi osoittautuu selvästi virheelliseksi, väärät yhteystiedot tai ei aito tiedustelu, ilmoita meille, ja hyvitämme sen seuraavasta liidistä. Maksat vain aidoista pareista.',
      de: 'Stellt sich ein Lead als eindeutig ungültig heraus, falsche Kontaktdaten oder keine echte Anfrage, sagen Sie uns Bescheid, und wir rechnen ihn auf Ihren nächsten Lead an. Sie zahlen immer nur für echte Paare.',
      ja: 'リードが明らかに無効と判明した場合、連絡先が誤っている、または本物の問い合わせでない、お知らせいただければ次のリードで相殺します。お支払いは本物のカップルの分だけです。',
      es: 'Si un lead resulta claramente inválido, datos de contacto erróneos o no es una consulta genuina, avísenos y lo abonamos en su próximo lead. Usted solo paga por parejas reales.',
      'pt-BR': 'Se um lead se mostrar claramente inválido, dados de contato errados ou não for uma solicitação genuína, avise-nos e abatemos no seu próximo lead. Você só paga por casais reais.',
      'zh-CN': '如果某条线索明显无效，联系方式错误或并非真实咨询，请告知我们，我们会在你的下一条线索中予以抵扣。你只为真实的情侣付费。',
      ko: '리드가 명백히 잘못된 경우, 연락처 오류이거나 진짜 문의가 아닌 경우, 알려주시면 다음 리드에서 차감해 드립니다. 여러분은 오직 실제 커플에 대해서만 비용을 냅니다.',
      fr: 'Si un lead s’avère clairement invalide, coordonnées erronées ou demande non authentique, signalez-le-nous et nous le créditons sur votre prochain lead. Vous ne payez que pour de vrais couples.',
      it: 'Se un lead risulta chiaramente non valido, contatti errati o richiesta non autentica, ce lo segnali e lo accreditiamo sul Suo prossimo lead. Lei paga solo per coppie reali.',
      nl: 'Blijkt een lead duidelijk ongeldig, verkeerde contactgegevens of geen echte aanvraag, laat het ons weten en we crediteren het op uw volgende lead. U betaalt alleen voor echte stellen.', sv: 'Om ett lead visar sig vara uppenbart ogiltigt, fel kontaktuppgifter eller ingen äkta förfrågan, säg till så krediterar vi det mot ditt nästa lead. Du betalar bara för riktiga par.',
    },
  },
];

type CKey =
  | 'seoTitle' | 'seoDesc'
  | 'heroEyebrow' | 'heroTitle' | 'heroSubtitle' | 'heroImageAlt' | 'heroCta'
  | 'conceptEyebrow' | 'conceptTitle' | 'conceptSubtitle' | 'conceptFooter'
  | 'whyEyebrow' | 'whyTitle' | 'whySubtitle'
  | 'howEyebrow' | 'howTitle'
  | 'priceEyebrow' | 'priceTitle' | 'priceSubtitle'
  | 'sharedLead' | 'exclusiveLead' | 'perLead' | 'sharedBody' | 'fromPrice' | 'exclusiveBody' | 'priceFooter'
  | 'termsEyebrow' | 'termsTitle' | 'termsSubtitle'
  | 'criteriaEyebrow' | 'criteriaTitle' | 'criteriaSubtitle'
  | 'applyEyebrow' | 'applyTitle' | 'applySubtitle';

const C: Record<CKey, Localized<string>> = {
  seoTitle: {
    en: 'Become a partner: Lapland wedding leads year-round',
    fi: 'Liity kumppaniksi: Lapin hääliidejä',
    de: 'Partner werden: Lappland-Hochzeitsleads',
    ja: 'パートナーになる：通年でラップランドの結婚式リードを',
    es: 'Hágase socio: leads de bodas en Laponia',
    'pt-BR': 'Torne-se parceiro: leads de casamento',
    'zh-CN': '成为合作伙伴，全年拉普兰婚礼线索',
    ko: '파트너 되기: 연중 라플란드 웨딩 리드',
    fr: 'Devenir partenaire : leads de mariage',
    it: 'Diventare partner: lead di matrimoni',
    nl: 'Word partner: Laplandse trouwleads', sv: 'Bli partner: bröllopsleads från Lappland året runt',
  },
  seoDesc: {
    en: 'Become a LaplandWeddings partner: qualified Lapland wedding leads year-round, pay only for the leads you receive, no monthly fee. First lead free.',
    fi: 'Liity LaplandWeddings-kumppaniksi: valmiita Lapin hääliidejä ympäri vuoden, maksat vain saamistasi liideistä, ei kuukausimaksuja. Ensimmäinen liidi maksutta.',
    de: 'Werden Sie LaplandWeddings-Partner: qualifizierte Lappland-Hochzeitsleads das ganze Jahr, zahlen Sie nur für erhaltene Leads, keine monatliche Gebühr.',
    ja: 'LaplandWeddingsのパートナーに：通年で質の高いラップランドの結婚式リード、受け取ったリードの分だけお支払い、月額料金なし。最初のリードは無料。',
    es: 'Hágase socio de LaplandWeddings: leads de bodas de Laponia cualificados todo el año, paga solo por los leads que recibe, sin cuota mensual. Primer lead gratis.',
    'pt-BR': 'Torne-se parceiro da LaplandWeddings: leads qualificados de casamentos na Lapônia o ano todo, pague só pelos leads que receber, sem mensalidade.',
    'zh-CN': '成为 LaplandWeddings 合作伙伴：全年获得高质量拉普兰婚礼线索，只为你收到的线索付费，无月费。首条线索免费。',
    ko: 'LaplandWeddings 파트너가 되세요: 연중 검증된 라플란드 웨딩 리드, 받은 리드만큼만 지불, 월 요금 없음. 첫 리드 무료.',
    fr: 'Devenez partenaire LaplandWeddings : des leads de mariage en Laponie qualifiés toute l’année, payez uniquement les leads reçus, sans frais mensuels.',
    it: 'Diventi partner LaplandWeddings: lead qualificati di matrimoni in Lapponia tutto l’anno, paghi solo i lead che riceve, nessun canone mensile. Primo lead gratis.',
    nl: 'Word LaplandWeddings-partner: gekwalificeerde Laplandse trouwleads het hele jaar, betaal alleen voor ontvangen leads, geen maandelijkse kosten.', sv: 'Bli LaplandWeddings-partner: kvalificerade bröllopsleads från Lappland året runt, betala bara för de leads du får, ingen månadsavgift. Första leadet gratis.',
  },
  heroEyebrow: {
    en: 'For wedding professionals', fi: 'Kumppaneille', de: 'Für Hochzeitsprofis', ja: 'ウェディングのプロの方へ',
    es: 'Para profesionales de bodas', 'pt-BR': 'Para profissionais de casamento', 'zh-CN': '致婚礼从业者', ko: '웨딩 전문가를 위해',
    fr: 'Pour les professionnels du mariage', it: 'Per i professionisti del wedding', nl: 'Voor trouwprofessionals', sv: 'För bröllopsproffs',
  },
  heroTitle: {
    en: 'Become a LaplandWeddings partner', fi: 'Liity LaplandWeddings-kumppaniksi',
    de: 'Werden Sie LaplandWeddings-Partner', ja: 'LaplandWeddingsのパートナーになる',
    es: 'Hágase socio de LaplandWeddings', 'pt-BR': 'Torne-se parceiro da LaplandWeddings',
    'zh-CN': '成为 LaplandWeddings 合作伙伴', ko: 'LaplandWeddings 파트너가 되세요',
    fr: 'Devenez partenaire LaplandWeddings', it: 'Diventi partner LaplandWeddings',
    nl: 'Word LaplandWeddings-partner', sv: 'Bli partner till LaplandWeddings',
  },
  heroSubtitle: {
    en: 'You get emails from couples who want to marry in Lapland. You pay only for the enquiries you receive.',
    fi: 'Saatte sähköpostiin kyselyitä pareilta, jotka haluavat mennä naimisiin Lapissa. Maksatte vain niistä kyselyistä, jotka saatte.',
    de: 'Sie bekommen per E-Mail Anfragen von Paaren, die in Lappland heiraten möchten. Sie zahlen nur für die Anfragen, die Sie erhalten.',
    ja: 'ラップランドで結婚したいカップルからのお問い合わせが、メールで届きます。料金は、受け取ったお問い合わせの分だけです。',
    es: 'Reciben por correo electrónico solicitudes de parejas que quieren casarse en Laponia. Solo pagan por las solicitudes que reciben.',
    'pt-BR': 'Vocês recebem por e-mail solicitações de casais que querem se casar na Lapônia. Pagam apenas pelas solicitações que recebem.',
    'zh-CN': '想在拉普兰结婚的新人发来咨询，我们会转到您的邮箱。您只为收到的咨询付费。',
    ko: '라플란드에서 결혼하려는 커플의 문의를 이메일로 받습니다. 받은 문의에 대해서만 비용을 냅니다.',
    fr: 'Vous recevez par e-mail les demandes de couples qui veulent se marier en Laponie. Vous ne payez que les demandes que vous recevez.',
    it: 'Ricevete via email le richieste di coppie che vogliono sposarsi in Lapponia. Pagate solo le richieste che ricevete.',
    nl: 'U krijgt per e-mail aanvragen van paren die in Lapland willen trouwen. U betaalt alleen voor de aanvragen die u krijgt.', sv: 'Ni får förfrågningar per e-post från par som vill gifta sig i Lappland. Ni betalar bara för de förfrågningar ni får.',
  },
  heroImageAlt: {
    en: 'Hikers on the top of Kaunispää in autumn colours, Saariselkä',
    fi: 'Vaeltajia Kaunispään laella ruska-aikaan Saariselällä',
    de: 'Wanderer auf dem Gipfel des Kaunispää im Herbstlaub, Saariselkä',
    ja: '秋の紅葉の中、サーリセルカのカウニスパー山頂を歩くハイカーたち',
    es: 'Senderistas en la cima del Kaunispää con los colores del otoño, Saariselkä',
    'pt-BR': 'Caminhantes no topo do Kaunispää nas cores do outono, Saariselkä',
    'zh-CN': '秋色中萨利色尔卡考尼斯帕山顶的徒步者',
    ko: '가을빛 속 사리셀카 카우니스패 정상의 하이커들',
    fr: 'Randonneurs au sommet du Kaunispää aux couleurs de l’automne, Saariselkä',
    it: 'Escursionisti in cima al Kaunispää nei colori dell’autunno, Saariselkä',
    nl: 'Wandelaars op de top van de Kaunispää in herfstkleuren, Saariselkä',
    sv: 'Vandrare på toppen av Kaunispää i höstfärger, Saariselkä',
  },
  heroCta: {
    en: 'Apply', fi: 'Hae mukaan', de: 'Bewerben Sie sich', ja: '申し込む',
    es: 'Presentar candidatura', 'pt-BR': 'Candidatar-se', 'zh-CN': '申请加入', ko: '신청하기',
    fr: 'Postuler', it: 'Invia la candidatura', nl: 'Aanmelden', sv: 'Ansök',
  },
  conceptEyebrow: {
    en: 'What is LaplandVibes', fi: 'Mikä on LaplandVibes', de: 'Was ist LaplandVibes', ja: 'LaplandVibesとは',
    es: 'Qué es LaplandVibes', 'pt-BR': 'O que é o LaplandVibes', 'zh-CN': '什么是 LaplandVibes', ko: 'LaplandVibes란',
    fr: 'Qu’est-ce que LaplandVibes', it: 'Cos’è LaplandVibes', nl: 'Wat is LaplandVibes', sv: 'Vad är LaplandVibes',
  },
  conceptTitle: {
    en: '27 websites about Lapland',
    fi: '27 sivustoa Lapista',
    de: '27 Websites über Lappland',
    ja: 'ラップランドの27サイト',
    es: '27 webs sobre Laponia',
    'pt-BR': '27 sites sobre a Lapônia',
    'zh-CN': '27个拉普兰网站',
    ko: '라플란드 사이트 27개',
    fr: '27 sites sur la Laponie',
    it: '27 siti sulla Lapponia',
    nl: '27 sites over Lapland', sv: '27 sajter om Lappland',
  },
  conceptSubtitle: {
    en: 'LaplandWeddings is part of the LaplandVibes network. Many people plan their trip on our sites, and those interested in a wedding are led to one form.',
    fi: 'LaplandWeddings kuuluu LaplandVibes-verkostoon. Moni suunnittelee matkaansa sivuillamme, ja häistä kiinnostuneet ohjataan yhdelle lomakkeelle.',
    de: 'LaplandWeddings gehört zum Netzwerk LaplandVibes. Viele planen ihre Reise auf unseren Seiten, und wer sich für eine Hochzeit interessiert, wird zu einem gemeinsamen Formular geleitet.',
    ja: 'LaplandWeddingsは、LaplandVibesネットワークの一員です。多くの人が私たちのサイトで旅を計画していて、結婚式に関心のある人は一つのフォームに案内されます。',
    es: 'LaplandWeddings forma parte de la red LaplandVibes. Muchas personas planean su viaje en nuestras páginas, y a quienes les interesa una boda los dirigimos a un solo formulario.',
    'pt-BR': 'O LaplandWeddings faz parte da rede LaplandVibes. Muita gente planeja a viagem nas nossas páginas, e quem se interessa por casamento é levado a um só formulário.',
    'zh-CN': 'LaplandWeddings属于LaplandVibes网络。许多人在我们的网站上规划旅行，对婚礼感兴趣的人会被引导到同一份表单。',
    ko: 'LaplandWeddings는 LaplandVibes 네트워크에 속합니다. 많은 사람이 저희 사이트에서 여행을 계획하며, 결혼식에 관심 있는 분은 하나의 양식으로 안내됩니다.',
    fr: 'LaplandWeddings fait partie du réseau LaplandVibes. Beaucoup de gens préparent leur voyage sur nos sites, et ceux qui s’intéressent à un mariage sont dirigés vers un seul formulaire.',
    it: 'LaplandWeddings fa parte della rete LaplandVibes. Molti pianificano il viaggio sui nostri siti, e chi è interessato a un matrimonio viene indirizzato a un solo modulo.',
    nl: 'LaplandWeddings hoort bij het LaplandVibes-netwerk. Veel mensen plannen hun reis op onze sites, en wie interesse heeft in een bruiloft komt bij één formulier uit.', sv: 'LaplandWeddings ingår i nätverket LaplandVibes. Många planerar sin resa på våra sidor, och de som är intresserade av bröllop leds till ett och samma formulär.',
  },
  conceptFooter: {
    en: 'Visitors come all year from many countries.',
    fi: 'Kävijöitä tulee ympäri vuoden eri maista.',
    de: 'Die Besucher kommen das ganze Jahr über aus verschiedenen Ländern.',
    ja: '一年を通して、さまざまな国から訪問者が来ます。',
    es: 'Las visitas llegan todo el año desde distintos países.',
    'pt-BR': 'Os visitantes vêm o ano todo, de vários países.',
    'zh-CN': '全年都有来自不同国家的访客。',
    ko: '일 년 내내 여러 나라에서 방문자가 찾아옵니다.',
    fr: 'Les visiteurs viennent toute l’année de différents pays.',
    it: 'I visitatori arrivano tutto l’anno da vari Paesi.',
    nl: 'Het hele jaar komen er bezoekers uit verschillende landen.', sv: 'Besökarna kommer året runt från olika länder.',
  },
  whyEyebrow: {
    en: 'Why join', fi: 'Miksi liittyä', de: 'Warum mitmachen', ja: '参加する理由',
    es: 'Por qué unirse', 'pt-BR': 'Por que entrar', 'zh-CN': '为何加入', ko: '가입 이유',
    fr: 'Pourquoi rejoindre', it: 'Perché unirsi', nl: 'Waarom meedoen', sv: 'Varför gå med',
  },
  whyTitle: {
    en: 'Enquiries straight to you', fi: 'Kyselyitä suoraan teille',
    de: 'Anfragen direkt an Sie', ja: 'お問い合わせを直接お届け',
    es: 'Solicitudes directas para ustedes', 'pt-BR': 'Solicitações direto para vocês',
    'zh-CN': '咨询直接送达贵公司', ko: '귀사로 바로 가는 문의',
    fr: 'Des demandes qui arrivent directement chez vous', it: 'Richieste direttamente a voi',
    nl: 'Aanvragen rechtstreeks naar u', sv: 'Förfrågningar direkt till er',
  },
  whySubtitle: {
    en: 'You arrange the weddings. We bring the enquiries.',
    fi: 'Te järjestätte häät. Me tuomme kyselyt.',
    de: 'Sie richten die Hochzeiten aus. Wir bringen die Anfragen.',
    ja: '結婚式を手がけるのは貴社です。お問い合わせは私たちがお届けします。',
    es: 'Ustedes organizan las bodas. Nosotros traemos las solicitudes.',
    'pt-BR': 'Vocês organizam os casamentos. Nós trazemos as solicitações.',
    'zh-CN': '您承办婚礼。我们带来咨询。',
    ko: '결혼식은 귀사가 진행합니다. 문의는 저희가 가져옵니다.',
    fr: 'Vous organisez les mariages. Nous apportons les demandes.',
    it: 'Voi organizzate i matrimoni. Noi portiamo le richieste.',
    nl: 'U organiseert de bruiloften. Wij brengen de aanvragen.', sv: 'Ni ordnar bröllopen. Vi står för förfrågningarna.',
  },
  howEyebrow: {
    en: 'How it works', fi: 'Näin se toimii', de: 'So funktioniert es', ja: '仕組み',
    es: 'Cómo funciona', 'pt-BR': 'Como funciona', 'zh-CN': '运作方式', ko: '진행 방식',
    fr: 'Comment ça marche', it: 'Come funziona', nl: 'Hoe het werkt', sv: 'Så fungerar det',
  },
  howTitle: {
    en: 'Three steps', fi: 'Kolme askelta', de: 'Drei Schritte', ja: '3つのステップ',
    es: 'Tres pasos', 'pt-BR': 'Três passos', 'zh-CN': '三个步骤', ko: '세 단계',
    fr: 'Trois étapes', it: 'Tre passaggi', nl: 'Drie stappen', sv: 'Tre steg',
  },
  priceEyebrow: {
    en: 'Pricing', fi: 'Hinnoittelu', de: 'Preise', ja: '料金',
    es: 'Precios', 'pt-BR': 'Preços', 'zh-CN': '价格', ko: '요금',
    fr: 'Tarifs', it: 'Prezzi', nl: 'Prijzen', sv: 'Priser',
  },
  priceTitle: {
    en: 'Your first enquiry is free', fi: 'Ensimmäinen kysely ilmaiseksi',
    de: 'Erste Anfrage kostenlos', ja: '最初のお問い合わせは無料',
    es: 'La primera solicitud es gratis', 'pt-BR': 'A primeira solicitação é grátis',
    'zh-CN': '第一条咨询免费', ko: '첫 문의는 무료',
    fr: 'Première demande gratuite', it: 'La prima richiesta è gratuita',
    nl: 'De eerste aanvraag is gratis', sv: 'Första förfrågan gratis',
  },
  priceSubtitle: {
    en: 'No monthly fee and no start-up fee.',
    fi: 'Ei kuukausimaksua eikä aloitusmaksua.',
    de: 'Keine Monatsgebühr und keine Startgebühr.',
    ja: '月額料金も初期費用もありません。',
    es: 'Sin cuota mensual ni cuota de alta.',
    'pt-BR': 'Sem mensalidade e sem taxa de adesão.',
    'zh-CN': '没有月费，也没有启动费。',
    ko: '월 이용료도 가입비도 없습니다.',
    fr: 'Ni abonnement mensuel ni frais de démarrage.',
    it: 'Nessun canone mensile e nessun costo di attivazione.',
    nl: 'Geen maandbedrag en geen opstartkosten.', sv: 'Ingen månadsavgift och ingen startavgift.',
  },
  sharedLead: {
    en: 'Shared enquiry', fi: 'Jaettu kysely', de: 'Geteilte Anfrage', ja: '共有のお問い合わせ',
    es: 'Solicitud compartida', 'pt-BR': 'Solicitação compartilhada', 'zh-CN': '共享咨询', ko: '공유 문의',
    fr: 'Demande partagée', it: 'Richiesta condivisa', nl: 'Gedeelde aanvraag', sv: 'Delad förfrågan',
  },
  exclusiveLead: {
    en: 'Exclusive enquiry', fi: 'Oma kysely', de: 'Exklusive Anfrage', ja: '専用のお問い合わせ',
    es: 'Solicitud exclusiva', 'pt-BR': 'Solicitação exclusiva', 'zh-CN': '专属咨询', ko: '단독 문의',
    fr: 'Demande exclusive', it: 'Richiesta esclusiva', nl: 'Exclusieve aanvraag', sv: 'Egen förfrågan',
  },
  perLead: {
    en: 'enquiry', fi: 'kysely', de: 'Anfrage', ja: 'お問い合わせ1件',
    es: 'solicitud', 'pt-BR': 'solicitação', 'zh-CN': '条咨询', ko: '문의',
    fr: 'demande', it: 'richiesta', nl: 'aanvraag', sv: 'förfrågan',
  },
  sharedBody: {
    en: 'The same enquiry goes to at most three companies. The first one is free.',
    fi: 'Sama kysely lähetetään enintään kolmelle yritykselle. Ensimmäinen on ilmainen.',
    de: 'Dieselbe Anfrage geht an höchstens drei Unternehmen. Die erste ist kostenlos.',
    ja: '同じお問い合わせを、最大3社に送ります。最初の1件は無料です。',
    es: 'La misma solicitud se envía a un máximo de tres empresas. La primera es gratis.',
    'pt-BR': 'A mesma solicitação é enviada a no máximo três empresas. A primeira é grátis.',
    'zh-CN': '同一条咨询最多发给三家公司。第一条免费。',
    ko: '같은 문의를 최대 세 업체에 보냅니다. 첫 문의는 무료입니다.',
    fr: 'La même demande est envoyée à trois entreprises au maximum. La première est gratuite.',
    it: 'La stessa richiesta viene inviata a un massimo di tre aziende. La prima è gratuita.',
    nl: 'Dezelfde aanvraag gaat naar maximaal drie bedrijven. De eerste is gratis.', sv: 'Samma förfrågan skickas till högst tre företag. Den första är gratis.',
  },
  fromPrice: {
    en: 'from €75', fi: 'alk. €75', de: 'ab 75 €', ja: '75ユーロ〜',
    es: 'desde 75 €', 'pt-BR': 'a partir de € 75', 'zh-CN': '75 欧元起', ko: '75유로부터',
    fr: 'à partir de 75 €', it: 'da 75 €', nl: 'vanaf € 75', sv: 'från 75 €',
  },
  exclusiveBody: {
    en: 'Only you receive the enquiry.',
    fi: 'Vain te saatte kyselyn.',
    de: 'Nur Sie erhalten die Anfrage.',
    ja: 'お問い合わせは貴社だけに届きます。',
    es: 'Solo ustedes reciben la solicitud.',
    'pt-BR': 'Só vocês recebem a solicitação.',
    'zh-CN': '只有您会收到这条咨询。',
    ko: '귀사만 문의를 받습니다.',
    fr: 'Vous seuls recevez la demande.',
    it: 'Solo voi ricevete la richiesta.',
    nl: 'Alleen u krijgt de aanvraag.', sv: 'Bara ni får förfrågan.',
  },
  priceFooter: {
    en: 'You pay for enquiries, not for sales. You can stop at any time.',
    fi: 'Maksatte kyselyistä, ette myynnistä. Voitte lopettaa milloin vain.',
    de: 'Sie zahlen für Anfragen, nicht für Verkäufe. Sie können jederzeit aufhören.',
    ja: '料金はお問い合わせに対するもので、売上に対するものではありません。いつでもやめられます。',
    es: 'Pagan por las solicitudes, no por las ventas. Pueden dejarlo cuando quieran.',
    'pt-BR': 'Vocês pagam pelas solicitações, não pelas vendas. Podem parar quando quiserem.',
    'zh-CN': '您为咨询付费，不是为成交付费。您可以随时停止。',
    ko: '판매가 아니라 문의에 대해 비용을 냅니다. 언제든 그만둘 수 있습니다.',
    fr: 'Vous payez les demandes, pas les ventes. Vous pouvez arrêter à tout moment.',
    it: 'Pagate le richieste, non le vendite. Potete smettere in qualsiasi momento.',
    nl: 'U betaalt voor aanvragen, niet voor verkoop. U kunt op elk moment stoppen.', sv: 'Ni betalar för förfrågningar, inte för försäljning. Ni kan sluta när som helst.',
  },
  termsEyebrow: {
    en: 'How we work together', fi: 'Pelisäännöt', de: 'Wie wir zusammenarbeiten', ja: '協働の進め方',
    es: 'Cómo trabajamos juntos', 'pt-BR': 'Como trabalhamos juntos', 'zh-CN': '我们如何合作', ko: '함께 일하는 방식',
    fr: 'Comment nous collaborons', it: 'Come lavoriamo insieme', nl: 'Hoe we samenwerken', sv: 'Så samarbetar vi',
  },
  termsTitle: {
    en: 'Fair, transparent terms', fi: 'Reilut, läpinäkyvät ehdot',
    de: 'Faire, transparente Bedingungen', ja: '公正で透明な条件',
    es: 'Condiciones justas y transparentes', 'pt-BR': 'Condições justas e transparentes',
    'zh-CN': '公平、透明的条款', ko: '공정하고 투명한 조건',
    fr: 'Des conditions justes et transparentes', it: 'Condizioni eque e trasparenti',
    nl: 'Eerlijke, transparante voorwaarden', sv: 'Rättvisa, transparenta villkor',
  },
  termsSubtitle: {
    en: 'Clear ground rules from day one: you know exactly what you pay for, what you commit to, and how we handle the rare bad lead.',
    fi: 'Selkeät pelisäännöt alusta alkaen: tiedät tarkalleen mistä maksat, mihin sitoudut ja miten epäselvät tilanteet hoidetaan.',
    de: 'Klare Grundregeln von Anfang an: Sie wissen genau, wofür Sie zahlen, welche Verpflichtungen Sie eingehen und wie wir mit dem seltenen ungültigen Lead umgehen.',
    ja: '初日から明確な基本ルール：何にお金を払い、何に同意し、まれにある不適切なリードをどう扱うかが正確に分かります。',
    es: 'Reglas claras desde el primer día: usted sabe exactamente por qué paga, a qué se compromete y cómo gestionamos el raro lead fallido.',
    'pt-BR': 'Regras claras desde o primeiro dia: você sabe exatamente pelo que paga, com o que se compromete e como lidamos com o raro lead inválido.',
    'zh-CN': '从第一天起就有清晰的规则，你确切知道你为什么付费、承诺了什么，以及我们如何处理偶尔出现的无效线索。',
    ko: '첫날부터 명확한 기본 원칙: 무엇에 대해 지불하는지, 무엇을 약속하는지, 드물게 발생하는 잘못된 리드를 어떻게 처리하는지 정확히 알 수 있습니다.',
    fr: 'Des règles claires dès le premier jour : vous savez exactement ce que vous payez, ce à quoi vous vous engagez et comment nous gérons le rare lead invalide.',
    it: 'Regole chiare fin dal primo giorno: Lei sa esattamente per che cosa paga, a che cosa si impegna e come gestiamo il raro lead non valido.',
    nl: 'Heldere basisregels vanaf dag één: u weet precies waarvoor u betaalt, waaraan u zich verbindt en hoe we de zeldzame ongeldige lead afhandelen.', sv: 'Tydliga spelregler från dag ett: du vet exakt vad du betalar för, vad du förbinder dig till och hur vi hanterar det sällsynta felaktiga leadet.',
  },
  criteriaEyebrow: {
    en: 'Who we partner with', fi: 'Kumppanikriteerit', de: 'Mit wem wir zusammenarbeiten', ja: 'パートナーの条件',
    es: 'Con quién colaboramos', 'pt-BR': 'Com quem fazemos parceria', 'zh-CN': '我们与谁合作', ko: '우리가 함께하는 파트너',
    fr: 'Avec qui nous nous associons', it: 'Con chi collaboriamo', nl: 'Met wie we samenwerken', sv: 'Vilka vi samarbetar med',
  },
  criteriaTitle: {
    en: 'The companies we look for',
    fi: 'Millaisia yrityksiä etsimme',
    de: 'Welche Unternehmen wir suchen',
    ja: '私たちが探している会社',
    es: 'Qué empresas buscamos',
    'pt-BR': 'Que empresas procuramos',
    'zh-CN': '我们寻找什么样的公司',
    ko: '이런 업체를 찾습니다',
    fr: 'Les entreprises que nous cherchons',
    it: 'Quali aziende cerchiamo',
    nl: 'Welke bedrijven we zoeken', sv: 'Vilka företag vi söker',
  },
  criteriaSubtitle: {
    en: 'Couples often want one company that takes care of everything.',
    fi: 'Pari haluaa usein yhden yrityksen, joka hoitaa kaiken.',
    de: 'Paare möchten oft ein einziges Unternehmen, das sich um alles kümmert.',
    ja: 'カップルは、すべてを任せられる1社を希望することが多いです。',
    es: 'La pareja suele querer una sola empresa que se encargue de todo.',
    'pt-BR': 'O casal muitas vezes quer uma só empresa que cuide de tudo.',
    'zh-CN': '新人往往希望由一家公司包办一切。',
    ko: '커플은 모든 것을 맡아 줄 한 업체를 원하는 경우가 많습니다.',
    fr: 'Un couple veut souvent une seule entreprise qui s’occupe de tout.',
    it: 'Spesso la coppia vuole una sola azienda che si occupi di tutto.',
    nl: 'Een paar wil vaak één bedrijf dat alles regelt.', sv: 'Paret vill ofta ha ett enda företag som sköter allt.',
  },
  applyEyebrow: {
    en: 'Apply', fi: 'Hae mukaan', de: 'Bewerben', ja: '申し込み',
    es: 'Solicitar', 'pt-BR': 'Candidatar-se', 'zh-CN': '申请', ko: '신청',
    fr: 'Postuler', it: 'Candidarsi', nl: 'Aanmelden', sv: 'Ansök',
  },
  applyTitle: {
    en: 'Apply', fi: 'Hae mukaan', de: 'Bewerben Sie sich', ja: '申し込む',
    es: 'Presentar candidatura', 'pt-BR': 'Candidatar-se', 'zh-CN': '申请加入', ko: '신청하기',
    fr: 'Postuler', it: 'Invia la candidatura', nl: 'Aanmelden', sv: 'Ansök',
  },
  applySubtitle: {
    en: 'Tell us about your company. We reply within a few days.',
    fi: 'Kertokaa yrityksestänne. Vastaamme muutamassa päivässä.',
    de: 'Erzählen Sie uns von Ihrem Unternehmen. Wir antworten innerhalb weniger Tage.',
    ja: '貴社について教えてください。数日以内にお返事します。',
    es: 'Háblennos de su empresa. Respondemos en unos días.',
    'pt-BR': 'Falem sobre a sua empresa. Respondemos em alguns dias.',
    'zh-CN': '请介绍一下贵公司。我们会在几天内回复。',
    ko: '업체를 소개해 주세요. 며칠 안에 답변드립니다.',
    fr: 'Parlez-nous de votre entreprise. Nous répondons en quelques jours.',
    it: 'Parlateci della vostra azienda. Rispondiamo in pochi giorni.',
    nl: 'Vertel ons over uw bedrijf. We reageren binnen een paar dagen.', sv: 'Berätta om ert företag. Vi svarar inom några dagar.',
  },
};

const HERO_SUMMER: SeasonalImage = {
  src: '/images/heroes/saariselka-kaunispaa-hikers-rasanen.jpg',
  avifSrcSet: '/images/heroes/saariselka-kaunispaa-hikers-rasanen-800.avif 800w, /images/heroes/saariselka-kaunispaa-hikers-rasanen-1200.avif 1200w',
  webpSrcSet: '/images/heroes/saariselka-kaunispaa-hikers-rasanen-800.webp 800w, /images/heroes/saariselka-kaunispaa-hikers-rasanen-1200.webp 1200w',
  credit: { name: 'Simo Räsänen', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Hikers_on_Kaunisp%C3%A4%C3%A4_in_Saariselk%C3%A4,_Inari,_Lapland,_Finland,_2021_September.jpg' },
  alt: C.heroImageAlt,
};
const HERO_WINTER: SeasonalImage = {
  src: '/images/heroes/lommoltunturi-panorama-winter.jpg',
  /* Panoraama rajaamatta (CC BY-SA: vain pienennys, 25.9.2026). object-cover skaalaa korkeuden
     mukaan, joten piirretty leveys ≈ heron korkeus (compact: 68vh) × kuvasuhde. */
  avifSrcSet: '/images/heroes/lommoltunturi-panorama-winter-1200.avif 1200w, /images/heroes/lommoltunturi-panorama-winter-2400.avif 2400w, /images/heroes/lommoltunturi-panorama-winter.avif 3713w',
  webpSrcSet: '/images/heroes/lommoltunturi-panorama-winter-1200.webp 1200w, /images/heroes/lommoltunturi-panorama-winter-2400.webp 2400w, /images/heroes/lommoltunturi-panorama-winter.webp 3713w',
  sizes: '(min-aspect-ratio: 187/100) 100vw, 187vh',
  credit: { name: 'Simo Räsänen', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Moody_view_towards_Keimi%C3%B6tunturi_and_Sammaltunturi_from_Lommoltunturi_in_Muonio,_Lapland,_Finland,_2019_January.jpg' },
  alt: {
    en: 'Wind-carved snow on the top of Lommoltunturi, distant fells under a pink winter sky',
    fi: 'Tuulen muovaamaa hankea Lommoltunturin laella, kaukana Keimiötunturi ruskean vaaleanpunaisen taivaan alla',
    de: 'Windgeformter Schnee auf dem Gipfel des Lommoltunturi, ferne Fjälls unter rosa Winterhimmel',
    ja: 'ロンモルトゥントゥリの山頂、風が削った雪と桃色の冬空の下に遠い山々',
    es: 'Nieve esculpida por el viento en la cima de Lommoltunturi, con fells lejanos bajo un cielo invernal rosado',
    'pt-BR': 'Neve esculpida pelo vento no alto de Lommoltunturi, com montes distantes sob um céu de inverno rosado',
    'zh-CN': '洛莫尔山顶被风塑形的积雪，远处群山映着粉色的冬日天空',
    ko: '바람이 깎은 롬몰툰투리 정상의 눈, 분홍빛 겨울 하늘 아래 멀리 보이는 산들',
    fr: 'Neige sculptée par le vent au sommet du Lommoltunturi, fjälls lointains sous un ciel d’hiver rose',
    it: 'Neve scolpita dal vento sulla cima del Lommoltunturi, fjäll lontani sotto un cielo invernale rosa',
    nl: 'Door de wind gevormde sneeuw op de top van Lommoltunturi, verre fjälls onder een roze winterhemel',
    sv: 'Vindformad snö på toppen av Lommoltunturi, avlägsna fjäll under en rosa vinterhimmel',
  },
};

export default function PartnerWithUs() {
  const hero = seasonal(HERO_WINTER, HERO_SUMMER);
  const { lang } = useLang();
  const c = (k: CKey) => pickLocalized(C[k], lang);

  // Robust in-page scroll to the application form — works regardless of the
  // browser's native hash behaviour or the SPA router.
  const scrollToApply = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById('apply');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      try { history.replaceState(null, '', '#apply'); } catch { /* ignore */ }
    }
  };

  return (
    <>
      <SEO
        noindex
        title={c('seoTitle')}
        description={c('seoDesc')}
        path="/partner-with-us"
      />

      <PageHero
        compact
        eyebrow={c('heroEyebrow')}
        title={c('heroTitle')}
        subtitle={c('heroSubtitle')}
        image={hero.src}
        avifSrcSet={hero.avifSrcSet}
        webpSrcSet={hero.webpSrcSet}
        sizes={hero.sizes ?? '100vw'}
        objectPosition={hero.objectPosition}
        credit={hero.credit}
        lang={lang}
        imageAlt={c('heroImageAlt')}
      >
        <a
          href="#apply"
          onClick={scrollToApply}
          className="inline-flex items-center justify-center mt-6 px-7 py-3.5 bg-rose hover:bg-pink text-white font-semibold rounded-full transition-colors shadow-lg shadow-rose/30"
        >
          {c('heroCta')}
        </a>
      </PageHero>

      {/* What is LaplandVibes — the concept + reach */}
      <Section
        eyebrow={c('conceptEyebrow')}
        title={c('conceptTitle')}
        subtitle={c('conceptSubtitle')}
      >
        <div className="grid sm:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {conceptStats.map(({ icon: Icon, data }) => {
            const label = pickLocalized(data.label, lang);
            return (
              <div key={label} className="bg-night-light border border-line-light rounded-2xl p-7 text-center">
                <span className="inline-flex w-12 h-12 rounded-full border border-gold/45 bg-gold/10 items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-gold" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <p className="font-heading text-3xl text-white mb-2 tracking-wide">{pickLocalized(data.stat, lang)}</p>
                <p className="text-sm text-gray-300 leading-relaxed max-lg:mx-auto max-lg:w-fit max-lg:text-left">{label}</p>
              </div>
            );
          })}
        </div>
        <p className="text-sm text-gray-400 leading-relaxed text-center max-w-2xl mx-auto max-lg:w-fit max-lg:text-left mt-7">
          {c('conceptFooter')}
        </p>
      </Section>

      {/* Why join */}
      <Section
        className="bg-night-light/40"
        eyebrow={c('whyEyebrow')}
        title={c('whyTitle')}
        subtitle={c('whySubtitle')}
      >
        <div className="grid sm:grid-cols-2 gap-5">
          {valueProps.map(({ icon: Icon, data }) => {
            const title = pickLocalized(data.title, lang);
            return (
              <article key={title} className="bg-night-light border border-line-light rounded-2xl p-7">
                <span className="inline-flex w-12 h-12 rounded-full border border-gold/45 bg-gold/10 items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-gold" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <h3 className="font-heading text-xl text-white tracking-wide mb-2">{title}</h3>
                <p className="text-sm text-gray-300 leading-relaxed">{pickLocalized(data.body, lang)}</p>
              </article>
            );
          })}
        </div>
      </Section>

      {/* How it works */}
      <Section
        eyebrow={c('howEyebrow')}
        title={c('howTitle')}
      >
        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((step) => (
            <div key={step.n} className="text-center sm:text-left">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose to-pink text-white font-heading tracking-wide text-2xl flex items-center justify-center mx-auto sm:mx-0 mb-4 shadow-lg shadow-rose/30">
                {step.n}
              </div>
              <h3 className="font-heading text-xl text-white tracking-wide mb-2">{pickLocalized(step.title, lang)}</h3>
              <p className="text-sm text-gray-300 leading-relaxed max-sm:mx-auto max-sm:w-fit max-sm:text-left">{pickLocalized(step.body, lang)}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Pricing */}
      <Section
        className="bg-night-light/40"
        eyebrow={c('priceEyebrow')}
        title={c('priceTitle')}
        subtitle={c('priceSubtitle')}
      >
        <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
          <article className="bg-night-light border border-white/10 rounded-2xl p-7">
            <p className="text-xs uppercase tracking-wider text-aurora-pink font-semibold mb-2">{c('sharedLead')}</p>
            <p className="font-heading tracking-wide text-4xl text-white mb-1">€35<span className="text-lg text-gray-400 font-body"> / {c('perLead')}</span></p>
            <p className="text-sm text-gray-300 leading-relaxed mt-3">
              {c('sharedBody')}
            </p>
          </article>
          <article className="bg-night-light border border-gold/30 rounded-2xl p-7">
            <p className="text-xs uppercase tracking-wider text-gold font-semibold mb-2">{c('exclusiveLead')}</p>
            <p className="font-heading tracking-wide text-4xl text-white mb-1">{c('fromPrice')}<span className="text-lg text-gray-400 font-body"> / {c('perLead')}</span></p>
            <p className="text-sm text-gray-300 leading-relaxed mt-3">
              {c('exclusiveBody')}
            </p>
          </article>
        </div>
        <p className="text-sm text-gray-400 leading-relaxed text-center max-w-2xl mx-auto max-lg:w-fit max-lg:text-left mt-6">
          {c('priceFooter')}
        </p>
      </Section>

      {/* Fair terms — agreement basis, liability, complaint→credit */}
      <Section
        eyebrow={c('termsEyebrow')}
        title={c('termsTitle')}
        subtitle={c('termsSubtitle')}
      >
        <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {terms.map((term) => {
            const title = pickLocalized(term.title, lang);
            return (
              <div key={title} className="bg-night-light border border-line-light rounded-2xl p-7">
                <h3 className="font-heading text-lg text-white tracking-wide mb-2">{title}</h3>
                <p className="text-sm text-gray-300 leading-relaxed">{pickLocalized(term.body, lang)}</p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* What we look for */}
      <Section
        eyebrow={c('criteriaEyebrow')}
        title={c('criteriaTitle')}
        subtitle={c('criteriaSubtitle')}
      >
        <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {expectations.map((item) => {
            const title = pickLocalized(item.title, lang);
            return (
              <div key={title} className="bg-night-light border border-white/5 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-aurora-green text-lg">✓</span>
                  <h3 className="font-heading text-lg text-white tracking-wide">{title}</h3>
                </div>
                <p className="text-sm text-gray-300 leading-relaxed">{pickLocalized(item.body, lang)}</p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Apply */}
      <Section
        id="apply"
        className="bg-night-light/40"
        eyebrow={c('applyEyebrow')}
        title={c('applyTitle')}
        subtitle={c('applySubtitle')}
      >
        <div className="max-w-3xl mx-auto">
          <PartnerForm />
        </div>
      </Section>
    </>
  );
}
