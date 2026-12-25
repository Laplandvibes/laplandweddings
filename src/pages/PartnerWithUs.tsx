import PageHero from '../components/PageHero';
import SEO from '../components/SEO';
import PartnerForm from '../components/PartnerForm';
import KuvienTekijat from '../components/KuvienTekijat';
import { Nuoli, Osio } from '../components/evOsat';
import { useLang } from '../i18n/LangContext';
import { ylakuva } from '../data/ylakuvat';
import { pickLocalized, type Localized } from '../data/localized';

/**
 * Sivu häitä järjestäville yrityksille. Hakukoneilta estetty (noindex), linkki on alaosassa ja viesteissä.
 * scripts/prerender-meta.mjs lukee tästä tiedostosta lohkot seoTitle ja seoDesc, joten niiden muoto pysyy samana.
 * Parin tietoja ei anneta yritykselle ilman parin lupaa (Heron päätös 25.12.2026, sama tietosuojaselosteessa).
 */
type Stat = { stat: Localized<string>; label: Localized<string> };
type Card = { title: Localized<string>; body: Localized<string> };
type Step = { n: string; title: Localized<string>; body: Localized<string> };

const conceptStats: { data: Stat }[] = [
  {
    data: {
      stat: { en: '27', fi: '27', de: '27', ja: '27', es: '27', 'pt-BR': '27', 'zh-CN': '27', ko: '27', fr: '27', it: '27', nl: '27' , sv: '27'},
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
    data: {
      stat: {
        en: 'Year-round', fi: 'Ympäri vuoden', de: 'Ganzjährig', ja: '通年',
        es: 'Todo el año', 'pt-BR': 'O ano todo', 'zh-CN': '全年', ko: '연중',
        fr: 'Toute l’année', it: 'Tutto l’anno', nl: 'Het hele jaar', sv: 'Året runt',
      },
      label: {
        fi: 'Talvella lunta ja revontulia, kesällä valoisat yöt.',
        en: 'Snow and northern lights in winter, light nights in summer.',
        de: 'Im Winter Schnee und Polarlichter, im Sommer helle Nächte.',
        ja: '冬は雪とオーロラ、夏は明るい夜。',
        es: 'En invierno nieve y auroras boreales, en verano noches claras.',
        'pt-BR': 'No inverno há neve e aurora boreal, no verão as noites são claras.',
        'zh-CN': '冬天有雪和极光，夏天有明亮的夜晚。',
        ko: '겨울에는 눈과 오로라, 여름에는 환한 밤.',
        fr: 'En hiver la neige et les aurores boréales, en été les nuits claires.',
        it: 'In inverno neve e aurora boreale, in estate notti chiare.',
        nl: 'In de winter sneeuw en noorderlicht, in de zomer lichte nachten.',
        sv: 'Snö och norrsken på vintern, ljusa nätter på sommaren.',
      },
    },
  },
];

const valueProps: { data: Card }[] = [
  {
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
        fi: 'Kun pari on antanut luvan, saatte yhteystiedot, teette tarjouksen ja sovitte kaiken itse.',
        en: 'When the couple has given permission, you get their contact details, make an offer and agree everything yourselves.',
        de: 'Wenn das Paar zugestimmt hat, erhalten Sie die Kontaktdaten, machen ein Angebot und vereinbaren alles selbst.',
        ja: 'カップルの同意を得たうえで連絡先をお渡しします。見積もりを出し、すべてを直接取り決めていただきます。',
        es: 'Cuando la pareja ha dado su permiso, reciben sus datos de contacto, hacen una oferta y lo acuerdan todo ustedes mismos.',
        'pt-BR': 'Quando o casal autoriza, vocês recebem os dados de contato, fazem uma proposta e combinam tudo por conta própria.',
        'zh-CN': '在新人同意后，您会得到联系方式，提交报价，并自行商定一切。',
        ko: '커플의 동의를 받으면 연락처를 전달해 드립니다. 견적을 보내고 모든 것을 직접 협의하시면 됩니다.',
        fr: 'Avec l’accord du couple, vous recevez ses coordonnées, faites un devis et convenez de tout vous-mêmes.',
        it: 'Quando la coppia ha dato il permesso, ricevete i suoi contatti, inviate un preventivo e concordate tutto voi.',
        nl: 'Als het paar toestemming heeft gegeven, krijgt u de contactgegevens, maakt u een offerte en spreekt u alles zelf af.',
        sv: 'När paret har gett sitt tillstånd får ni kontaktuppgifterna, lämnar en offert och kommer överens om allt själva.',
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
      fi: 'Sopimus ensin',
      en: 'The agreement first',
      de: 'Zuerst der Vertrag',
      ja: 'まず契約',
      es: 'Primero el contrato',
      'pt-BR': 'Primeiro o contrato',
      'zh-CN': '先签协议',
      ko: '먼저 계약',
      fr: 'Le contrat d’abord',
      it: 'Prima il contratto',
      nl: 'Eerst het contract',
      sv: 'Avtalet först',
    },
    body: {
      fi: 'Käymme sopimuksen yhdessä läpi ennen ensimmäistä kyselyä. Kuukausimaksua ei ole, ja voitte lopettaa milloin vain.',
      en: 'We go through the agreement together before the first enquiry. There is no monthly fee, and you can stop at any time.',
      de: 'Wir gehen den Vertrag vor der ersten Anfrage gemeinsam durch. Es gibt keine Monatsgebühr, und Sie können jederzeit aufhören.',
      ja: '最初のお問い合わせの前に、契約の内容を一緒に確認します。月額料金はなく、いつでもやめられます。',
      es: 'Repasamos juntos el contrato antes de la primera solicitud. No hay cuota mensual y pueden dejarlo cuando quieran.',
      'pt-BR': 'Revisamos juntos o contrato antes da primeira solicitação. Não há mensalidade, e vocês podem parar quando quiserem.',
      'zh-CN': '在第一条咨询之前，我们会一起过一遍协议。没有月费，您可以随时停止合作。',
      ko: '첫 문의 전에 계약 내용을 함께 확인합니다. 월 이용료가 없으며 언제든 그만둘 수 있습니다.',
      fr: 'Nous parcourons le contrat ensemble avant la première demande. Il n’y a pas d’abonnement mensuel, et vous pouvez arrêter à tout moment.',
      it: 'Esaminiamo insieme il contratto prima della prima richiesta. Non c’è alcun canone mensile e potete smettere quando volete.',
      nl: 'We nemen het contract samen door vóór de eerste aanvraag. Er is geen maandbedrag en u kunt op elk moment stoppen.',
      sv: 'Vi går igenom avtalet tillsammans före den första förfrågan. Det finns ingen månadsavgift, och ni kan sluta när som helst.',
    },
  },
  {
    title: {
      en: 'Quality and responsibility', fi: 'Laatu ja vastuu', de: 'Qualität und Verantwortung', ja: '品質と責任',
      es: 'Calidad y responsabilidad', 'pt-BR': 'Qualidade e responsabilidade', 'zh-CN': '质量与责任', ko: '품질과 책임',
      fr: 'Qualité et responsabilité', it: 'Qualità e responsabilità', nl: 'Kwaliteit en verantwoordelijkheid', sv: 'Kvalitet och ansvar',
    },
    body: {
      fi: 'Pari täyttää tietonsa itse, joten emme voi taata jokaisen kyselyn laatua. Kun olette saaneet kyselyn, te vastaatte parin palvelusta.',
      en: 'Couples fill in their details themselves, so we cannot guarantee the quality of every enquiry. Once you have received an enquiry, you are responsible for serving the couple.',
      de: 'Die Paare geben ihre Daten selbst ein, deshalb können wir nicht für die Qualität jeder Anfrage garantieren. Sobald Sie eine Anfrage erhalten haben, sind Sie für die Betreuung des Paares verantwortlich.',
      ja: '情報はカップルご自身が入力するため、すべてのお問い合わせの質を保証することはできません。お問い合わせをお受け取りになったあとは、カップルへの対応は貴社の責任となります。',
      es: 'Las parejas rellenan sus datos ellas mismas, así que no podemos garantizar la calidad de cada solicitud. Cuando reciben una solicitud, la atención a la pareja es responsabilidad de ustedes.',
      'pt-BR': 'Os próprios casais preenchem os dados, então não podemos garantir a qualidade de cada solicitação. Depois que vocês recebem a solicitação, o atendimento ao casal é responsabilidade de vocês.',
      'zh-CN': '信息由新人自己填写，因此我们无法保证每条咨询的质量。收到咨询后，由您负责为新人服务。',
      ko: '정보는 커플이 직접 입력하므로 모든 문의의 품질을 보장할 수는 없습니다. 문의를 받은 뒤에는 커플 응대를 귀사가 책임집니다.',
      fr: 'Les couples remplissent eux-mêmes leurs informations, nous ne pouvons donc pas garantir la qualité de chaque demande. Une fois la demande reçue, vous êtes responsable du service au couple.',
      it: 'Le coppie compilano da sole i propri dati, quindi non possiamo garantire la qualità di ogni richiesta. Una volta ricevuta la richiesta, siete voi responsabili del servizio alla coppia.',
      nl: 'De paren vullen hun gegevens zelf in, dus we kunnen de kwaliteit van elke aanvraag niet garanderen. Zodra u een aanvraag hebt ontvangen, bent u verantwoordelijk voor de service aan het paar.',
      sv: 'Paren fyller i sina uppgifter själva, så vi kan inte garantera kvaliteten på varje förfrågan. När ni har fått en förfrågan ansvarar ni för servicen till paret.',
    },
  },
  {
    title: {
      fi: 'Hyvitys',
      en: 'Credit',
      de: 'Gutschrift',
      ja: '次回分への充当',
      es: 'Abono',
      'pt-BR': 'Crédito',
      'zh-CN': '补偿',
      ko: '보상',
      fr: 'Avoir',
      it: 'Accredito',
      nl: 'Tegoed',
      sv: 'Kompensation',
    },
    body: {
      fi: 'Jos kysely on virheellinen, esimerkiksi yhteystiedot ovat väärät, kertokaa siitä meille. Hyvitämme sen seuraavasta kyselystä.',
      en: 'If an enquiry is faulty, for example the contact details are wrong, tell us. We credit it against your next enquiry.',
      de: 'Wenn eine Anfrage fehlerhaft ist, zum Beispiel weil die Kontaktdaten falsch sind, sagen Sie uns Bescheid. Wir schreiben sie Ihnen bei der nächsten Anfrage gut.',
      ja: '連絡先が間違っているなど、お問い合わせに不備があった場合はお知らせください。次のお問い合わせの料金から差し引きます。',
      es: 'Si una solicitud es errónea, por ejemplo porque los datos de contacto no son correctos, avísennos. La descontamos de la siguiente solicitud.',
      'pt-BR': 'Se uma solicitação estiver errada, por exemplo com dados de contato incorretos, avisem-nos. Descontamos o valor na próxima solicitação.',
      'zh-CN': '如果咨询有误，例如联系方式不正确，请告诉我们。我们会在下一条咨询中抵扣。',
      ko: '연락처가 틀리는 등 문의에 문제가 있으면 알려 주세요. 다음 문의 비용에서 차감해 드립니다.',
      fr: 'Si une demande est erronée, par exemple si les coordonnées sont fausses, dites-le-nous. Nous la déduisons de la demande suivante.',
      it: 'Se una richiesta è sbagliata, per esempio perché i contatti non sono corretti, ditecelo. La scaliamo dalla richiesta successiva.',
      nl: 'Klopt een aanvraag niet, bijvoorbeeld omdat de contactgegevens onjuist zijn, laat het ons dan weten. We verrekenen die met de volgende aanvraag.',
      sv: 'Om en förfrågan är felaktig, till exempel om kontaktuppgifterna är fel, säg till oss. Vi drar av den från nästa förfrågan.',
    },
  },
];

type CKey =
  | 'seoTitle' | 'seoDesc'
  | 'heroTitle' | 'heroSubtitle' | 'heroCta'
  | 'conceptTitle' | 'conceptSubtitle' | 'conceptFooter'
  | 'whyTitle' | 'whySubtitle'
  | 'howTitle'
  | 'priceTitle' | 'priceSubtitle'
  | 'sharedPrice' | 'sharedLead' | 'exclusiveLead' | 'perLead' | 'sharedBody' | 'fromPrice' | 'exclusiveBody' | 'priceFooter'
  | 'termsTitle' | 'termsSubtitle'
  | 'criteriaTitle' | 'criteriaSubtitle'
  | 'applyTitle' | 'applySubtitle';

const C: Record<CKey, Localized<string>> = {
  sharedPrice: {
    fi: '35 €',
    en: '€35',
    de: '35 €',
    ja: '35ユーロ',
    es: '35 €',
    'pt-BR': '€ 35',
    'zh-CN': '35欧元',
    ko: '35유로',
    fr: '35 €',
    it: '35 €',
    nl: '€ 35',
    sv: '35 €',
  },
  seoTitle: {
    fi: 'Liity kumppaniksi, kyselyitä häistä Lapissa',
    en: 'Become a partner, Lapland wedding enquiries',
    de: 'Partner werden, Hochzeitsanfragen für Lappland',
    ja: 'パートナー募集、ラップランドの結婚式のお問い合わせ',
    es: 'Háganse socios, solicitudes de bodas en Laponia',
    'pt-BR': 'Seja parceiro, solicitações de casamento na Lapônia',
    'zh-CN': '成为合作伙伴，拉普兰婚礼咨询',
    ko: '파트너 모집, 라플란드 결혼식 문의',
    fr: 'Devenir partenaire, demandes de mariage en Laponie',
    it: 'Diventate partner, richieste di matrimonio in Lapponia',
    nl: 'Word partner, bruiloftsaanvragen voor Lapland',
    sv: 'Bli partner, bröllopsförfrågningar i Lappland',
  },
  seoDesc: {
    fi: 'Saatte sähköpostiin kyselyitä pareilta, jotka haluavat mennä naimisiin Lapissa. Ei kuukausimaksua, ja ensimmäinen kysely on ilmainen.',
    en: 'Get enquiries by email from couples who want to marry in Lapland. There is no monthly fee, and the first enquiry is free.',
    de: 'Sie erhalten per E-Mail Anfragen von Paaren, die in Lappland heiraten möchten. Keine Monatsgebühr, und die erste Anfrage ist kostenlos.',
    ja: 'ラップランドで結婚式を挙げたいカップルからのお問い合わせをメールでお届けします。月額料金はなく、最初の1件は無料です。',
    es: 'Reciban por correo solicitudes de parejas que quieren casarse en Laponia. No hay cuota mensual y la primera solicitud es gratis.',
    'pt-BR': 'Recebam por e-mail solicitações de casais que querem se casar na Lapônia. Não há mensalidade, e a primeira solicitação é grátis.',
    'zh-CN': '通过电子邮件接收想在拉普兰结婚的新人的咨询。没有月费，第一条咨询免费。',
    ko: '라플란드에서 결혼하려는 커플의 문의를 이메일로 받으세요. 월 이용료가 없고 첫 문의는 무료입니다.',
    fr: 'Recevez par e-mail les demandes de couples qui veulent se marier en Laponie. Pas d’abonnement mensuel, et la première demande est gratuite.',
    it: 'Ricevete via email le richieste di coppie che vogliono sposarsi in Lapponia. Nessun canone mensile, e la prima richiesta è gratuita.',
    nl: 'Ontvang per e-mail aanvragen van paren die in Lapland willen trouwen. Er is geen maandbedrag en de eerste aanvraag is gratis.',
    sv: 'Få förfrågningar via e-post från par som vill gifta sig i Lappland. Ingen månadsavgift, och den första förfrågan är gratis.',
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
  heroCta: {
    en: 'Apply', fi: 'Hae mukaan', de: 'Bewerben Sie sich', ja: '申し込む',
    es: 'Presentar candidatura', 'pt-BR': 'Candidatar-se', 'zh-CN': '申请加入', ko: '신청하기',
    fr: 'Postuler', it: 'Invia la candidatura', nl: 'Aanmelden', sv: 'Ansök',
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
  howTitle: {
    en: 'Three steps', fi: 'Kolme askelta', de: 'Drei Schritte', ja: '3つのステップ',
    es: 'Tres pasos', 'pt-BR': 'Três passos', 'zh-CN': '三个步骤', ko: '세 단계',
    fr: 'Trois étapes', it: 'Tre passaggi', nl: 'Drie stappen', sv: 'Tre steg',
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
    fi: 'per kysely',
    en: 'per enquiry',
    de: 'pro Anfrage',
    ja: '1件あたり',
    es: 'por solicitud',
    'pt-BR': 'por solicitação',
    'zh-CN': '每条咨询',
    ko: '문의 1건당',
    fr: 'par demande',
    it: 'a richiesta',
    nl: 'per aanvraag',
    sv: 'per förfrågan',
  },
  sharedBody: {
    fi: 'Kun pari on antanut luvan, sama kysely lähetetään enintään kolmelle yritykselle. Ensimmäinen on ilmainen.',
    en: 'When the couple has given permission, the same enquiry goes to at most three companies. The first one is free.',
    de: 'Wenn das Paar zugestimmt hat, geht dieselbe Anfrage an höchstens drei Unternehmen. Die erste ist kostenlos.',
    ja: 'カップルの同意を得たうえで、同じお問い合わせを最大3社に送ります。最初の1件は無料です。',
    es: 'Cuando la pareja ha dado su permiso, la misma solicitud se envía a un máximo de tres empresas. La primera es gratis.',
    'pt-BR': 'Quando o casal autoriza, a mesma solicitação é enviada a no máximo três empresas. A primeira é grátis.',
    'zh-CN': '在新人同意后，同一条咨询最多发给三家公司。第一条免费。',
    ko: '커플의 동의를 받은 뒤 같은 문의를 최대 세 업체에 보냅니다. 첫 문의는 무료입니다.',
    fr: 'Avec l’accord du couple, la même demande est envoyée à trois entreprises au maximum. La première est gratuite.',
    it: 'Quando la coppia ha dato il permesso, la stessa richiesta viene inviata a un massimo di tre aziende. La prima è gratuita.',
    nl: 'Als het paar toestemming heeft gegeven, gaat dezelfde aanvraag naar maximaal drie bedrijven. De eerste is gratis.',
    sv: 'När paret har gett sitt tillstånd skickas samma förfrågan till högst tre företag. Den första är gratis.',
  },
  fromPrice: {
    fi: 'alkaen 75 €',
    en: 'from €75',
    de: 'ab 75 €',
    ja: '75ユーロ〜',
    es: 'desde 75 €',
    'pt-BR': 'a partir de € 75',
    'zh-CN': '75欧元起',
    ko: '75유로부터',
    fr: 'à partir de 75 €',
    it: 'da 75 €',
    nl: 'vanaf € 75',
    sv: 'från 75 €',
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
  termsTitle: {
    fi: 'Yhteistyön ehdot',
    en: 'Terms of working together',
    de: 'Bedingungen der Zusammenarbeit',
    ja: '提携の条件',
    es: 'Condiciones de la colaboración',
    'pt-BR': 'Condições da parceria',
    'zh-CN': '合作条款',
    ko: '협력 조건',
    fr: 'Conditions de la collaboration',
    it: 'Condizioni della collaborazione',
    nl: 'Voorwaarden van de samenwerking',
    sv: 'Villkor för samarbetet',
  },
  termsSubtitle: {
    fi: 'Näistä sovimme ennen ensimmäistä kyselyä.',
    en: 'We agree on these before the first enquiry.',
    de: 'Das vereinbaren wir vor der ersten Anfrage.',
    ja: '最初のお問い合わせをお送りする前に、次のことを取り決めます。',
    es: 'Acordamos esto antes de la primera solicitud.',
    'pt-BR': 'Combinamos isto antes da primeira solicitação.',
    'zh-CN': '在发送第一条咨询之前，我们会先约定以下事项。',
    ko: '첫 문의를 보내기 전에 다음 사항을 함께 정합니다.',
    fr: 'Nous convenons de ces points avant la première demande.',
    it: 'Concordiamo questi punti prima della prima richiesta.',
    nl: 'Dit spreken we af vóór de eerste aanvraag.',
    sv: 'Det här kommer vi överens om före den första förfrågan.',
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

export default function PartnerWithUs() {
  const { lang } = useLang();
  const hero = ylakuva('/partner-with-us');
  const c = (k: CKey) => pickLocalized(C[k], lang);
  const kortti = (k: Card) => (
    <article key={k.title.en} className="wd-paneeli">
      <h3>{pickLocalized(k.title, lang)}</h3>
      <p>{pickLocalized(k.body, lang)}</p>
    </article>
  );

  return (
    <div className="wd-sivu">
      <SEO noindex title={c('seoTitle')} description={c('seoDesc')} path="/partner-with-us" />
      <PageHero title={c('heroTitle')} lead={c('heroSubtitle')} photo={hero.src} photoAlt={pickLocalized(hero.alt, lang)} position={hero.position}>
        <div className="wd-teko"><a href="#apply" className="ev-nappi ev-nappi--teko">{c('heroCta')}<Nuoli suunta="alas" /></a></div>
      </PageHero>

      <Osio otsikko={c('conceptTitle')} johdanto={c('conceptSubtitle')}>
        <div className="wd-kolme">
          {conceptStats.map(({ data }) => (
            <div key={data.label.en} className="wd-paneeli wd-luku"><h3>{pickLocalized(data.stat, lang)}</h3><p>{pickLocalized(data.label, lang)}</p></div>
          ))}
        </div>
      </Osio>

      <Osio otsikko={c('whyTitle')} johdanto={c('whySubtitle')}>
        <div className="wd-kaksi">{valueProps.map(({ data }) => kortti(data))}</div>
      </Osio>

      <Osio otsikko={c('howTitle')}>
        <ol className="wd-vaiheet wd-vaiheet--3">
          {steps.map((s) => <li key={s.n}><div><h3>{pickLocalized(s.title, lang)}</h3><p>{pickLocalized(s.body, lang)}</p></div></li>)}
        </ol>
      </Osio>

      <Osio otsikko={c('priceTitle')} johdanto={c('priceSubtitle')}>
        <div className="wd-hinnat">
          <article className="wd-hinta">
            <h3>{c('sharedLead')}</h3>
            <p className="wd-hinta-luku">{c('sharedPrice')}<small>{c('perLead')}</small></p>
            <div><p>{c('sharedBody')}</p></div>
          </article>
          <article className="wd-hinta">
            <h3>{c('exclusiveLead')}</h3>
            <p className="wd-hinta-luku">{c('fromPrice')}<small>{c('perLead')}</small></p>
            <div><p>{c('exclusiveBody')}</p></div>
          </article>
        </div>
        <p className="wd-pieni wd-huomautus">{c('priceFooter')}</p>
      </Osio>

      <Osio otsikko={c('termsTitle')} johdanto={c('termsSubtitle')}>
        <div className="wd-kolme">{terms.map(kortti)}</div>
      </Osio>

      <Osio otsikko={c('criteriaTitle')} johdanto={c('criteriaSubtitle')}>
        <div className="wd-kolme">{expectations.map(kortti)}</div>
      </Osio>

      <Osio id="apply" otsikko={c('applyTitle')} johdanto={c('applySubtitle')}>
        <PartnerForm />
      </Osio>
      <KuvienTekijat pohja="#E4EDF8" kuvat={[{ nimi: pickLocalized(hero.alt, lang), credit: hero.credit }]} />
    </div>
  );
}
