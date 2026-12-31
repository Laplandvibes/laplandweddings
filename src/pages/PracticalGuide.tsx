import PageHero from '../components/PageHero';
import SEO from '../components/SEO';
import RouteFork from '../components/RouteFork';
import SeasonBand from '../components/SeasonBand';
import L from '../components/L';
import Kuva from '../components/Kuva';
import KuvienTekijat from '../components/KuvienTekijat';
import { tarkistuslistanNimi } from '../components/PageBreadcrumb';
import { Kysymykset, Nuoli, Osio, taustat } from '../components/evOsat';
import { useLang } from '../i18n/LangContext';
import type { Lang } from '../i18n/translations';
import { useOtsikot } from '../lib/otsikot';
import { tripToLapland, carRentalLink, AFFILIATE_REL } from '../lib/affiliate';
import { ylakuva } from '../data/ylakuvat';
import { OHJEET } from '../data/ohjeet';
import { pickLocalized, type Localized } from '../data/localized';

interface Step {
  n: number;
  t: Localized<string>;
  p: Localized<string>;
  link?: string;
}

/** Six-step marriage-licence process, fully localised across all 12 locales. */
const STEPS: Step[] = [
  {
    n: 1,
    t: {
      fi: 'Pyytäkää esteiden tutkintaa DVV:ltä',
      en: 'Ask the DVV for the examination of impediments',
      de: 'Beantragen Sie die Ehefähigkeitsprüfung bei der DVV',
      ja: 'DVVに婚姻障害の調査を申請する',
      es: 'Soliciten el examen de impedimentos al DVV',
      'pt-BR': 'Peçam o exame de impedimentos ao DVV',
      'zh-CN': '向DVV申请婚姻障碍审查',
      ko: 'DVV에 혼인 장애 심사를 신청하세요',
      fr: 'Demandez l’examen des empêchements au DVV',
      it: 'Richiedete al DVV l’esame degli impedimenti',
      nl: 'Vraag het onderzoek naar huwelijksbeletselen aan bij het DVV', sv: 'Begär hindersprövning från DVV',
    },
    p: {
      fi: 'Se on maksuton ja pakollinen. Voitte pyytää sitä aikaisintaan neljä kuukautta ennen häitä. Ulkomaisten papereiden kanssa käsittely kestää noin viisi viikkoa, muuten 1–2 viikkoa.',
      en: "It is free and compulsory. You can ask for it at most four months before the wedding. With foreign documents it takes about five weeks, otherwise 1–2 weeks.",
      de: "Sie ist kostenlos und Pflicht. Sie können sie frühestens vier Monate vor der Hochzeit beantragen. Mit ausländischen Papieren dauert die Bearbeitung etwa fünf Wochen, sonst 1–2 Wochen.",
      ja: '無料で、必ず受けなければなりません。申請できるのは、早くても結婚式の4か月前からです。外国の書類がある場合は約5週間、それ以外は1〜2週間かかります。',
      es: "Es gratuito y obligatorio. Pueden pedirlo como muy pronto cuatro meses antes de la boda. Con documentos extranjeros tarda unas cinco semanas, y si no, 1–2 semanas.",
      'pt-BR': "É gratuito e obrigatório. Vocês podem pedir no máximo quatro meses antes do casamento. Com documentos estrangeiros, o processo leva cerca de cinco semanas, senão 1–2 semanas.",
      'zh-CN': '审查免费，并且必须办理。最早可在婚礼前四个月申请。有外国文件时大约需要五周，否则1–2周。',
      ko: '무료이며 필수입니다. 빨라야 결혼식 4개월 전부터 신청할 수 있습니다. 외국 서류가 있으면 처리에 약 5주, 없으면 1~2주가 걸립니다.',
      fr: "Il est gratuit et obligatoire. Vous pouvez le demander au plus tôt quatre mois avant le mariage. Avec des documents étrangers, le traitement prend environ cinq semaines, sinon 1 à 2 semaines.",
      it: "È gratuito e obbligatorio. Potete chiederlo al massimo quattro mesi prima delle nozze. Con documenti esteri la pratica richiede circa cinque settimane, altrimenti 1–2 settimane.",
      nl: "Het is gratis en verplicht. U kunt het op zijn vroegst vier maanden voor de bruiloft aanvragen. Met buitenlandse papieren duurt de behandeling ongeveer vijf weken, anders 1–2 weken.", sv: "Den är gratis och obligatorisk. Ni kan begära den tidigast fyra månader före bröllopet. Med utländska papper tar handläggningen ungefär fem veckor, annars 1–2 veckor.",
    },
    link: 'https://dvv.fi/en/examination-of-impediments-to-marriage',
  },
  {
    n: 2,
    t: {
      fi: 'Hankkikaa todistus siviilisäädystä',
      en: 'Get a certificate of marital status',
      de: 'Besorgen Sie eine Bescheinigung über Ihren Familienstand',
      ja: '婚姻状況の証明書を取る',
      es: 'Consigan un certificado de estado civil',
      'pt-BR': 'Consigam uma certidão de estado civil',
      'zh-CN': '办理婚姻状况证明',
      ko: '혼인 상태 증명서를 받으세요',
      fr: 'Procurez-vous un certificat d’état civil',
      it: 'Procuratevi un certificato di stato civile',
      nl: 'Regel een verklaring van burgerlijke staat', sv: 'Skaffa ett intyg om civilstånd',
    },
    p: {
      fi: 'Pyytäkää se kotimaanne viranomaiselta. DVV tarvitsee alkuperäisen paperin. Se pitää ehkä laillistaa ja kääntää, joten tarkistakaa maanne ohje DVV:n sivulta.',
      en: 'Ask the authorities in your home country. The DVV needs the original. It may have to be legalised and translated, so check the rule for your country on the DVV website.',
      de: 'Beantragen Sie sie bei der Behörde in Ihrem Heimatland. Die DVV braucht das Original. Vielleicht muss es legalisiert und übersetzt werden, prüfen Sie deshalb die Vorgaben für Ihr Land auf der Website der DVV.',
      ja: '母国の役所に申請してください。DVVには原本が必要です。認証と翻訳が必要になることもあるので、自分の国についての案内をDVVのサイトで確認してください。',
      es: 'Pídanlo a las autoridades de su país. El DVV necesita el original. Quizá haya que legalizarlo y traducirlo, así que consulten las instrucciones para su país en la web del DVV.',
      'pt-BR': 'Peçam a certidão às autoridades do seu país. O DVV precisa do original. Talvez seja preciso legalizar e traduzir, então confiram a orientação para o seu país no site do DVV.',
      'zh-CN': '请向本国主管部门申请。DVV需要原件。文件可能需要认证和翻译，请在DVV网站上查看针对本国的说明。',
      ko: '본국의 관청에 신청하세요. DVV에는 원본이 필요합니다. 인증과 번역이 필요할 수도 있으니 DVV 사이트에서 본국에 해당하는 안내를 확인하세요.',
      fr: 'Demandez-le aux autorités de votre pays. Le DVV a besoin de l’original. Il faut peut-être le faire légaliser et traduire, vérifiez donc les consignes pour votre pays sur le site du DVV.',
      it: 'Richiedetelo alle autorità del vostro Paese. Al DVV serve l’originale. Può essere necessario legalizzarlo e tradurlo, quindi controllate le istruzioni per il vostro Paese sul sito del DVV.',
      nl: 'Vraag die aan bij de autoriteiten in uw thuisland. Het DVV heeft het origineel nodig. Misschien moet het gelegaliseerd en vertaald worden, dus kijk op de site van het DVV wat voor uw land geldt.', sv: 'Begär det från myndigheten i ert hemland. DVV behöver originalet. Det måste kanske legaliseras och översättas, så kontrollera anvisningen för ert land på DVV:s webbplats.',
    },
    link: 'https://dvv.fi/en/a-certificate-of-the-right-granted-by-the-finnish-legislation-to-enter-a-marriage-in-a-foreign-country',
  },
  {
    n: 3,
    t: {
      fi: 'Valitkaa vihkijä',
      en: 'Choose the officiant',
      de: 'Wählen Sie, wer Sie traut',
      ja: '司式者を選ぶ',
      es: 'Elijan al oficiante',
      'pt-BR': 'Escolham o celebrante',
      'zh-CN': '选择证婚人',
      ko: '주례를 정하세요',
      fr: 'Choisissez l’officiant',
      it: 'Scegliete il celebrante',
      nl: 'Kies wie het huwelijk voltrekt', sv: 'Välj vigselförrättare',
    },
    p: {
      fi: "DVV vihkii maksutta omassa toimistossaan arkisin klo 9.00–16.15. Muualla ja muulloin vihkiminen maksaa. Virka-ajan ulkopuolella hinta on 250 € ja vihkijän matkat. Kieli voi olla suomi, ruotsi tai englanti. Kirkossa vihitään vain jäseniä.",
      en: "The DVV holds ceremonies free of charge in its own offices on weekdays 9:00–16:15. Elsewhere and at other times there is a fee. Outside office hours it is €250 plus the officiant's travel. The language can be Finnish, Swedish or English. Churches marry only their members.",
      de: "Die DVV traut kostenlos in ihren eigenen Büros, montags bis freitags von 9:00 bis 16:15 Uhr. An anderen Orten und zu anderen Zeiten kostet die Trauung etwas. Außerhalb der Dienstzeit beträgt der Preis 250 € plus Fahrtkosten des Standesbeamten. Die Sprache kann Finnisch, Schwedisch oder Englisch sein. In der Kirche werden nur Mitglieder getraut.",
      ja: 'DVVのオフィスでは、平日9:00〜16:15に無料で挙式ができます。それ以外の場所や時間の挙式は有料です。勤務時間外は、250ユーロと司式者の交通費がかかります。言語はフィンランド語、スウェーデン語、英語のいずれかです。教会で挙式できるのは、教会の会員だけです。',
      es: "El DVV celebra bodas gratis en su propia oficina los días laborables de 9:00 a 16:15. En otros lugares y a otras horas la ceremonia se paga. Fuera del horario de oficina el precio es de 250 € más los viajes del oficiante. El idioma puede ser finés, sueco o inglés. En la iglesia solo pueden casarse sus miembros.",
      'pt-BR': "O DVV celebra casamentos de graça no próprio escritório em dias úteis, das 9h às 16h15. Em outros lugares e horários a cerimônia é paga. Fora do horário de expediente o preço é € 250 mais as viagens do celebrante. O idioma pode ser finlandês, sueco ou inglês. Na igreja, só membros podem se casar.",
      'zh-CN': "DVV工作日9:00–16:15在自己的办公室免费主持仪式。在其他地点或其他时间举行仪式要收费。办公时间以外的价格是250欧元，另加证婚人的交通费。语言可以是芬兰语、瑞典语或英语。教堂只为教会成员主持仪式。",
      ko: "DVV는 평일 9:00~16:15에 자체 사무소에서 무료로 결혼식을 진행합니다. 다른 장소나 다른 시간에는 비용이 듭니다. 근무 시간 외에는 250유로에 주례의 이동 비용이 추가됩니다. 언어는 핀란드어, 스웨덴어, 영어 중 하나입니다. 교회에서는 교인만 결혼할 수 있습니다.",
      fr: "Le DVV célèbre les mariages gratuitement dans ses propres bureaux, en semaine de 9h00 à 16h15. Ailleurs et à d’autres moments, la cérémonie est payante. En dehors des heures de bureau, le prix est de 250 € plus les frais de déplacement de l’officiant. La langue peut être le finnois, le suédois ou l’anglais. L’Église ne marie que ses membres.",
      it: "Il DVV celebra gratuitamente nei propri uffici nei giorni lavorativi dalle 9:00 alle 16:15. Altrove e in altri orari la cerimonia è a pagamento. Fuori dall’orario d’ufficio costa 250 € più il viaggio del celebrante. La lingua può essere il finlandese, lo svedese o l’inglese. In chiesa si sposano solo i membri della Chiesa.",
      nl: "Het DVV trouwt gratis op zijn eigen kantoren, op werkdagen van 9.00 tot 16.15 uur. Op andere plekken en tijden kost de plechtigheid geld. Buiten kantoortijd is de prijs € 250 plus de reiskosten van de ambtenaar. De taal kan Fins, Zweeds of Engels zijn. In de kerk trouwen alleen leden.", sv: "DVV viger gratis på sina egna kontor på vardagar kl. 9.00–16.15. På andra platser och tider kostar vigseln. Utanför kontorstid är priset 250 € plus vigselförrättarens resor. Språket kan vara finska, svenska eller engelska. I kyrkan vigs bara medlemmar.",
    },
  },
  {
    n: 4,
    t: {
      fi: 'Sopikaa kaksi todistajaa',
      en: 'Arrange two witnesses',
      de: 'Vereinbaren Sie zwei Trauzeugen',
      ja: '証人2名を決める',
      es: 'Busquen dos testigos',
      'pt-BR': 'Combinem com duas testemunhas',
      'zh-CN': '约好两名见证人',
      ko: '증인 두 명을 정하세요',
      fr: 'Trouvez deux témoins',
      it: 'Trovate due testimoni',
      nl: 'Regel twee getuigen', sv: 'Kom överens med två vittnen',
    },
    p: {
      fi: 'Todistajien pitää olla vähintään 15-vuotiaita ja ymmärtää vihkimisen kieltä. He voivat olla sukulaisia, eikä heidän tarvitse olla suomalaisia.',
      en: 'Witnesses must be 15 or over and understand the language of the ceremony. They can be relatives and do not have to be Finnish.',
      de: 'Die Trauzeugen müssen mindestens 15 Jahre alt sein und die Sprache der Trauung verstehen. Es dürfen Verwandte sein, und sie müssen nicht aus Finnland kommen.',
      ja: '証人は15歳以上で、挙式の言語がわかる人でなければなりません。親族でもよく、フィンランド人でなくてもかまいません。',
      es: 'Los testigos deben tener al menos 15 años y entender el idioma de la ceremonia. Pueden ser familiares y no hace falta que sean finlandeses.',
      'pt-BR': 'As testemunhas precisam ter pelo menos 15 anos e entender o idioma da cerimônia. Podem ser parentes e não precisam ser finlandesas.',
      'zh-CN': '见证人必须年满15岁，并且听得懂仪式使用的语言。可以是亲属，不必是芬兰人。',
      ko: '증인은 15세 이상이고 결혼식 언어를 이해해야 합니다. 친척이어도 되고 핀란드 사람이 아니어도 됩니다.',
      fr: 'Les témoins doivent avoir au moins 15 ans et comprendre la langue de la cérémonie. Ils peuvent être de la famille et n’ont pas besoin d’être finlandais.',
      it: 'I testimoni devono avere almeno 15 anni e capire la lingua della cerimonia. Possono essere parenti e non devono essere finlandesi.',
      nl: 'De getuigen moeten minstens 15 jaar zijn en de taal van de plechtigheid begrijpen. Het mogen familieleden zijn en ze hoeven niet Fins te zijn.', sv: 'Vittnena måste vara minst 15 år och förstå språket vid vigseln. De kan vara släktingar och behöver inte vara finländare.',
    },
  },
  {
    n: 5,
    t: {
      fi: 'Vihkiminen ja todistus',
      en: 'The ceremony and the certificate',
      de: 'Trauung und Urkunde',
      ja: '挙式と証明書',
      es: 'La ceremonia y el certificado',
      'pt-BR': 'A cerimônia e a certidão',
      'zh-CN': '仪式和证明',
      ko: '결혼식과 증명서',
      fr: 'La cérémonie et le certificat',
      it: 'La cerimonia e il certificato',
      nl: 'De plechtigheid en de akte', sv: 'Vigseln och intyget',
    },
    p: {
      fi: 'Ottakaa passit mukaan. Tilatkaa DVV:ltä vihkimistodistus englanniksi, jos tarvitsette sen kotimaassa. Paperitodistus maksaa 1.1.2027 alkaen 33 €, käsin laadittuna 85 €. Apostille maksaa 38 €, mutta EU-maissa sitä ei yleensä tarvita.',
      en: 'Bring your passports. Order a marriage certificate in English from the DVV if you need it at home. From 1 January 2027 a paper certificate costs €33, or €85 if it is prepared by hand. An apostille costs €38, but EU countries usually do not need one.',
      de: 'Nehmen Sie die Pässe mit. Bestellen Sie bei der DVV eine Eheurkunde auf Englisch, wenn Sie sie zu Hause brauchen. Ab 1. Januar 2027 kostet eine Urkunde auf Papier 33 €, von Hand erstellt 85 €. Eine Apostille kostet 38 €, in EU-Ländern ist sie aber meist nicht nötig.',
      ja: 'パスポートをお持ちください。母国で必要なら、DVVに英語の婚姻証明書を注文してください。2027年1月1日から、紙の証明書は33ユーロ、手作業で作成する場合は85ユーロです。アポスティーユは38ユーロですが、EUの国ではたいてい必要ありません。',
      es: 'Lleven los pasaportes. Pidan al DVV un certificado de matrimonio en inglés si lo necesitan en su país. A partir del 1 de enero de 2027, en papel cuesta 33 €, u 85 € si se prepara a mano. La apostilla cuesta 38 €, pero en los países de la UE no suele hacer falta.',
      'pt-BR': 'Levem os passaportes. Peçam ao DVV uma certidão de casamento em inglês se precisarem dela no seu país. A partir de 1º de janeiro de 2027, em papel ela custa € 33, ou € 85 se for feita à mão. A apostila custa € 38, mas nos países da UE geralmente não é necessária.',
      'zh-CN': '请带上护照。如果在本国需要，请向DVV订一份英文结婚证明。自2027年1月1日起，纸质证明价格为33欧元，人工制作的为85欧元。海牙认证价格为38欧元，但在欧盟国家一般不需要。',
      ko: '여권을 챙기세요. 본국에서 필요하면 DVV에 영문 혼인 증명서를 신청하세요. 2027년 1월 1일부터 종이 증명서는 33유로이고, 수작업으로 작성하면 85유로입니다. 아포스티유는 38유로지만 EU 국가에서는 대개 필요 없습니다.',
      fr: 'Prenez vos passeports. Commandez au DVV un certificat de mariage en anglais si vous en avez besoin dans votre pays. À partir du 1er janvier 2027, un certificat papier coûte 33 €, ou 85 € s’il est établi à la main. Une apostille coûte 38 €, mais elle n’est en général pas nécessaire dans les pays de l’UE.',
      it: 'Portate i passaporti. Ordinate al DVV un certificato di matrimonio in inglese se vi serve nel vostro Paese. Dal 1° gennaio 2027 un certificato cartaceo costa 33 €, oppure 85 € se preparato a mano. L’apostille costa 38 €, ma nei Paesi dell’UE di solito non serve.',
      nl: 'Neem uw paspoorten mee. Bestel bij het DVV een huwelijksakte in het Engels als u die thuis nodig hebt. Vanaf 1 januari 2027 kost een papieren akte € 33, of € 85 als die met de hand wordt opgemaakt. Een apostille kost € 38, maar in EU-landen is die meestal niet nodig.', sv: 'Ta med passen. Beställ ett vigselintyg på engelska från DVV om ni behöver det i hemlandet. Från den 1 januari 2027 kostar ett pappersintyg 33 €, eller 85 € om det görs för hand. En apostille kostar 38 €, men i EU-länder behövs den oftast inte.',
    },
    link: 'https://um.fi/registration-of-marriage-in-the-population-information-system',
  },
  {
    n: 6,
    t: {
      fi: 'Ilmoittakaa avioliitosta kotimaassa',
      en: 'Register the marriage at home',
      de: 'Melden Sie die Ehe zu Hause',
      ja: '母国で結婚を届け出る',
      es: 'Registren el matrimonio en su país',
      'pt-BR': 'Registrem o casamento no seu país',
      'zh-CN': '在本国登记婚姻',
      ko: '본국에 혼인을 신고하세요',
      fr: 'Déclarez le mariage dans votre pays',
      it: 'Registrate il matrimonio nel vostro Paese',
      nl: 'Registreer het huwelijk in uw thuisland', sv: 'Anmäl äktenskapet i hemlandet',
    },
    p: {
      fi: 'Kysykää oman maanne viranomaiselta, mitä papereita siihen tarvitaan.',
      en: 'Ask the authorities in your country which papers they need.',
      de: 'Fragen Sie die Behörde in Ihrem Land, welche Papiere dafür nötig sind.',
      ja: '届け出に必要な書類は、母国の役所に確認してください。',
      es: 'Pregunten a las autoridades de su país qué papeles hacen falta para ello.',
      'pt-BR': 'Perguntem às autoridades do seu país quais papéis são necessários para isso.',
      'zh-CN': '请向本国主管部门询问登记需要哪些文件。',
      ko: '어떤 서류가 필요한지 본국의 관청에 물어보세요.',
      fr: 'Demandez aux autorités de votre pays quels papiers il faut pour cela.',
      it: 'Chiedete alle autorità del vostro Paese quali documenti servono.',
      nl: 'Vraag de autoriteiten in uw land welke papieren daarvoor nodig zijn.', sv: 'Fråga myndigheten i ert eget land vilka papper som behövs för det.',
    },
  },
];

const UI: Record<string, Localized<string>> = {
  /* Two-routes block, added 2026-07-28 (Vesa). This page used to open straight
     into the DVV sequence, which told every reader that marrying in Lapland
     means weeks of Finnish paperwork. For most destination couples it does not:
     they hold a symbolic ceremony here and the marriage is legally registered
     at home. The legal route is the premium add-on, not the default. */
  routesTitle: {
    fi: 'Kaksi tapaa mennä naimisiin Lapissa',
    en: 'Two ways to get married in Lapland',
    de: 'Zwei Wege, in Lappland zu heiraten',
    ja: 'ラップランドで結婚する二つの方法',
    es: 'Dos formas de casarse en Laponia',
    'pt-BR': 'Duas formas de se casar na Lapônia',
    'zh-CN': '在拉普兰结婚的两种方式',
    ko: '라플란드에서 결혼하는 두 가지 방법',
    fr: 'Deux façons de se marier en Laponie',
    it: 'Due modi per sposarsi in Lapponia',
    nl: 'Twee manieren om in Lapland te trouwen',
    sv: 'Två sätt att gifta sig i Lappland',
  },
  routesIntro: {
    fi: 'Päättäkää tämä ensin, sillä se ratkaisee, tarvitsetteko papereita.',
    en: 'Decide this first, because it settles whether you need any paperwork.',
    de: 'Entscheiden Sie das zuerst, denn davon hängt ab, ob Sie Papiere brauchen.',
    ja: 'まずこれを決めてください。書類が必要かどうかは、これで決まります。',
    es: 'Decidan esto primero, porque de ello depende si necesitan papeles.',
    'pt-BR': 'Decidam isto primeiro, porque é o que define se vocês precisam de papéis.',
    'zh-CN': '请先决定这一点，因为它决定你们是否需要文件。',
    ko: '이것부터 정하세요. 서류가 필요한지가 여기에 달려 있습니다.',
    fr: "Décidez cela en premier, car c’est ce qui détermine si vous avez besoin de papiers.",
    it: 'Decidete prima questo, perché da qui dipende se vi servono documenti.',
    nl: 'Beslis dit eerst, want het bepaalt of u papieren nodig hebt.',
    sv: 'Bestäm det här först, för det avgör om ni behöver papper.',
  },
  symbolicTitle: {
    fi: 'Symboliset häät',
    en: 'A symbolic wedding',
    de: 'Symbolische Hochzeit',
    ja: 'シンボリックな結婚式',
    es: 'Boda simbólica',
    'pt-BR': 'Casamento simbólico',
    'zh-CN': '象征性婚礼',
    ko: '상징적 결혼식',
    fr: 'Mariage symbolique',
    it: 'Matrimonio simbolico',
    nl: 'Symbolische bruiloft',
    sv: 'Symboliskt bröllop',
  },
  symbolicBody: {
    fi: 'Pidätte häät Lapissa ja menette virallisesti naimisiin kotimaassa. Papereita ei tarvita, ja voitte valita päivän ja paikan vapaasti. Alla olevat vaiheet eivät koske teitä.',
    en: 'You hold the wedding in Lapland and marry officially at home. You need no paperwork, and you can choose the day and place freely. The steps below do not apply to you.',
    de: 'Sie feiern Ihre Hochzeit in Lappland und heiraten offiziell zu Hause. Papiere sind nicht nötig, und Sie können Tag und Ort frei wählen. Die Schritte unten gelten nicht für Sie.',
    ja: 'ラップランドで結婚式を行い、正式な結婚は母国でします。書類は不要で、日にちと場所を自由に選べます。この場合、下のステップは関係ありません。',
    es: 'Celebran la boda en Laponia y se casan oficialmente en su país. No hacen falta papeles, y pueden elegir libremente el día y el lugar. Los pasos de abajo no se aplican a ustedes.',
    'pt-BR': 'Vocês fazem o casamento na Lapônia e se casam oficialmente no seu país. Não é preciso nenhum papel, e vocês podem escolher o dia e o lugar livremente. As etapas abaixo não se aplicam a vocês.',
    'zh-CN': '你们在拉普兰举行婚礼，在本国正式结婚。不需要文件，可以自由选择日期和地点。下面的步骤与你们无关。',
    ko: '라플란드에서 결혼식을 올리고 공식 결혼은 본국에서 합니다. 서류가 필요 없고 날짜와 장소를 자유롭게 고를 수 있습니다. 아래 단계는 두 분에게 해당되지 않습니다.',
    fr: 'Vous célébrez votre mariage en Laponie et vous vous mariez officiellement dans votre pays. Aucun papier n’est nécessaire, et vous pouvez choisir librement le jour et le lieu. Les étapes ci-dessous ne vous concernent pas.',
    it: 'Festeggiate le nozze in Lapponia e vi sposate ufficialmente nel vostro Paese. Non servono documenti, e potete scegliere liberamente il giorno e il luogo. I passaggi qui sotto non vi riguardano.',
    nl: 'U houdt de bruiloft in Lapland en trouwt officieel in uw thuisland. U hebt geen papieren nodig en kunt de dag en de plek vrij kiezen. De stappen hieronder gelden niet voor u.',
    sv: 'Ni håller bröllopet i Lappland och gifter er officiellt i hemlandet. Det behövs inga papper, och ni kan välja dag och plats fritt. Stegen nedan gäller inte er.',
  },
  legalTitle: {
    fi: 'Virallinen avioliitto Suomessa',
    en: 'An official marriage in Finland',
    de: 'Offizielle Eheschließung in Finnland',
    ja: 'フィンランドでの正式な結婚',
    es: 'Matrimonio oficial en Finlandia',
    'pt-BR': 'Casamento oficial na Finlândia',
    'zh-CN': '在芬兰正式结婚',
    ko: '핀란드에서 하는 공식 결혼',
    fr: 'Mariage officiel en Finlande',
    it: 'Matrimonio ufficiale in Finlandia',
    nl: 'Officieel huwelijk in Finland',
    sv: 'Officiellt äktenskap i Finland',
  },
  legalBody: {
    fi: "Myös ulkomaalainen pari voi mennä virallisesti naimisiin Suomessa. Vihkijän pitää olla DVV:stä, käräjäoikeudesta tai uskonnollisesta yhdyskunnasta. Hoitakaa paperit ennen kuin varaatte lennot.",
    en: "Foreign couples can marry officially in Finland too. The officiant must be from the DVV, a district court or a religious community. Arrange the paperwork before you book flights.",
    de: "Auch ein ausländisches Paar kann in Finnland offiziell heiraten. Wer Sie traut, muss von der DVV, einem Bezirksgericht oder einer Religionsgemeinschaft kommen. Regeln Sie die Papiere, bevor Sie die Flüge buchen.",
    ja: '外国人のカップルも、フィンランドで正式に結婚できます。司式者は、DVV、地方裁判所、宗教団体のいずれかの人でなければなりません。飛行機を予約する前に、書類の手続きを済ませてください。',
    es: "Las parejas extranjeras también pueden casarse oficialmente en Finlandia. El oficiante debe ser del DVV, de un tribunal de distrito o de una comunidad religiosa. Arreglen los papeles antes de reservar los vuelos.",
    'pt-BR': "Casais estrangeiros também podem se casar oficialmente na Finlândia. O celebrante precisa ser do DVV, de um tribunal distrital ou de uma comunidade religiosa. Resolvam os papéis antes de reservar os voos.",
    'zh-CN': "外国新人也可以在芬兰正式结婚。证婚人必须来自DVV、地方法院或宗教团体。请先办好文件，再预订航班。",
    ko: '외국인 커플도 핀란드에서 공식적으로 결혼할 수 있습니다. 주례는 DVV, 지방법원 또는 종교 단체 소속이어야 합니다. 항공권을 예약하기 전에 서류를 처리하세요.',
    fr: "Un couple étranger peut aussi se marier officiellement en Finlande. L’officiant doit appartenir au DVV, à un tribunal de district ou à une communauté religieuse. Réglez les papiers avant de réserver les vols.",
    it: "Anche una coppia straniera può sposarsi ufficialmente in Finlandia. Il celebrante deve essere del DVV, di un tribunale distrettuale o di una comunità religiosa. Sistemate i documenti prima di prenotare i voli.",
    nl: "Ook buitenlandse paren kunnen officieel trouwen in Finland. Wie het huwelijk voltrekt, moet van het DVV, een districtsrechtbank of een geloofsgemeenschap zijn. Regel de papieren voordat u vluchten boekt.",
    sv: "Även utländska par kan gifta sig officiellt i Finland. Vigselförrättaren måste komma från DVV, en tingsrätt eller ett religiöst samfund. Ordna papperen innan ni bokar flyg.",
  },
  howToName: {
    fi: "Näin menette naimisiin Lapissa",
    en: "How to get married in Lapland",
    de: "So heiraten Sie in Lappland",
    ja: 'ラップランドで結婚する方法',
    es: "Cómo casarse en Laponia",
    'pt-BR': "Como se casar na Lapônia",
    'zh-CN': '怎样在拉普兰结婚',
    ko: "라플란드에서 결혼하는 방법",
    fr: "Comment se marier en Laponie",
    it: "Come sposarsi in Lapponia",
    nl: "Zo trouwt u in Lapland", sv: "Så gifter ni er i Lappland",
  },
  downloadEyebrow: {
    fi: 'Lataa tarkistuslista',
    en: 'Download the checklist',
    de: 'Checkliste herunterladen',
    ja: 'チェックリストをダウンロード',
    es: 'Descargue la lista de verificación',
    'pt-BR': 'Baixe a lista de verificação',
    'zh-CN': '下载清单',
    ko: '체크리스트 다운로드',
    fr: 'Télécharger la check-list',
    it: 'Scarichi la checklist',
    nl: 'Download de checklist', sv: 'Ladda ner checklistan',
  },
  downloadTitle: {
    fi: 'DVV-tarkistuslista yhdellä sivulla',
    en: 'DVV checklist on one page',
    de: 'DVV-Checkliste auf einer Seite',
    ja: '1ページのDVVチェックリスト',
    es: 'Lista de comprobación del DVV en una página',
    'pt-BR': 'Checklist do DVV em uma página',
    'zh-CN': '一页DVV清单',
    ko: '한 페이지로 보는 DVV 체크리스트',
    fr: 'Liste DVV sur une seule page',
    it: 'Checklist DVV in una sola pagina',
    nl: 'DVV-checklist op één pagina', sv: 'DVV-checklista på en sida',
  },
  downloadDesc: {
    fi: "Tulostakaa lista ja merkitkää, mitä on tehty.",
    en: "Print the list and tick off what is done.",
    de: "Drucken Sie die Liste aus und haken Sie ab, was erledigt ist.",
    ja: 'リストを印刷して、済んだものに印を付けてください。',
    es: "Impriman la lista y marquen lo que ya está hecho.",
    'pt-BR': "Imprimam a lista e marquem o que já foi feito.",
    'zh-CN': '请打印清单，勾出已经办好的事。',
    ko: "목록을 인쇄해 끝낸 일을 표시하세요.",
    fr: "Imprimez la liste et cochez ce qui est fait.",
    it: "Stampate la lista e segnate quello che avete già fatto.",
    nl: "Print de lijst en vink af wat klaar is.", sv: "Skriv ut listan och bocka av det som är gjort.",
  },
  downloadOpen: {
    fi: 'Avaa lista',
    en: 'Open the checklist',
    de: 'Checkliste öffnen',
    ja: 'チェックリストを開く',
    es: 'Abrir la lista',
    'pt-BR': 'Abrir a lista',
    'zh-CN': '打开清单',
    ko: '체크리스트 열기',
    fr: 'Ouvrir la check-list',
    it: 'Apra la checklist',
    nl: 'Open de checklist', sv: 'Öppna checklistan',
  },
  stepsTitle: {
    fi: "Kuusi vaihetta viralliseen avioliittoon",
    en: "Six steps to an official marriage",
    de: "Sechs Schritte zur amtlichen Eheschließung",
    ja: '正式に結婚するための6つのステップ',
    es: "Seis pasos para un matrimonio oficial",
    'pt-BR': "Seis passos para um casamento oficial",
    'zh-CN': '正式结婚的六个步骤',
    ko: "공식 결혼까지 여섯 단계",
    fr: "Six étapes pour un mariage officiel",
    it: "Sei passi per un matrimonio ufficiale",
    nl: "Zes stappen naar een officieel huwelijk", sv: "Sex steg till ett officiellt äktenskap",
  },
  stepsIntro: {
    fi: 'Aloittakaa kolme tai neljä kuukautta ennen häitä.',
    en: 'Start three or four months before the wedding.',
    de: 'Beginnen Sie drei oder vier Monate vor der Hochzeit.',
    ja: '結婚式の3〜4か月前に始めてください。',
    es: 'Empiecen tres o cuatro meses antes de la boda.',
    'pt-BR': 'Comecem três ou quatro meses antes do casamento.',
    'zh-CN': '请在婚礼前三到四个月开始。',
    ko: '결혼식 서너 달 전에 시작하세요.',
    fr: 'Commencez trois ou quatre mois avant le mariage.',
    it: 'Iniziate tre o quattro mesi prima delle nozze.',
    nl: 'Begin drie of vier maanden voor de bruiloft.', sv: 'Börja tre eller fyra månader före bröllopet.',
  },
  guestsTitle: {
    fi: 'Vieraat ja kulut',
    en: 'Guests and costs',
    de: 'Gäste und Kosten',
    ja: 'ゲストと費用',
    es: 'Invitados y gastos',
    'pt-BR': 'Convidados e custos',
    'zh-CN': '宾客与费用',
    ko: '하객과 비용',
    fr: 'Invités et frais',
    it: 'Invitati e spese',
    nl: 'Gasten en kosten', sv: 'Gäster och kostnader',
  },
  guestsIntro: {
    fi: 'Päättäkää nämä ennen kuin lähetätte kutsut.',
    en: 'Decide these before you send the invitations.',
    de: 'Entscheiden Sie das, bevor Sie die Einladungen verschicken.',
    ja: '招待状を送る前に、次のことを決めてください。',
    es: 'Decidan esto antes de enviar las invitaciones.',
    'pt-BR': 'Decidam isto antes de enviar os convites.',
    'zh-CN': '寄出请柬之前，请先决定这些。',
    ko: '청첩장을 보내기 전에 아래 내용을 정하세요.',
    fr: 'Décidez de ces points avant d’envoyer les invitations.',
    it: 'Decidete queste cose prima di spedire gli inviti.',
    nl: 'Beslis dit voordat u de uitnodigingen verstuurt.', sv: 'Bestäm det här innan ni skickar inbjudningarna.',
  },
  seasonsTitle: {
    fi: 'Milloin häät',
    en: 'When to marry',
    de: 'Wann heiraten',
    ja: '結婚式の時期',
    es: 'Cuándo casarse',
    'pt-BR': 'Quando se casar',
    'zh-CN': '什么时候结婚',
    ko: '결혼식 시기',
    fr: 'Quand se marier',
    it: 'Quando sposarsi',
    nl: 'Wanneer trouwen', sv: 'När ni ska gifta er',
  },
  flightsTitle: {
    fi: 'Näin pääsette perille',
    en: 'How to get there',
    de: 'So kommen Sie hin',
    ja: '現地への行き方',
    es: 'Cómo llegar',
    'pt-BR': 'Como chegar',
    'zh-CN': '如何抵达',
    ko: '가는 방법',
    fr: 'Comment s’y rendre',
    it: 'Come arrivare',
    nl: 'Zo komt u er', sv: 'Så tar ni er dit',
  },
  carTitle: {
    fi: 'Auto ja kyydit',
    en: 'Car and transfers',
    de: 'Auto und Transfers',
    ja: '車と送迎',
    es: 'Coche y traslados',
    'pt-BR': 'Carro e traslados',
    'zh-CN': '用车与接送',
    ko: '차량과 이동',
    fr: 'Voiture et transferts',
    it: 'Auto e transfer',
    nl: 'Auto en transfers', sv: 'Bil och transfer',
  },
  carBody: {
    fi: 'Voitte vuokrata auton Rovaniemen, Kittilän tai Ivalon lentokentältä. Vertailkaa hintoja sivulla laplandcarrental.com.',
    en: 'You can hire a car at Rovaniemi, Kittilä or Ivalo airport. Compare prices at laplandcarrental.com.',
    de: 'Sie können am Flughafen Rovaniemi, Kittilä oder Ivalo ein Auto mieten. Vergleichen Sie die Preise auf laplandcarrental.com.',
    ja: 'ロヴァニエミ、キッティラ、イヴァロの空港で車を借りられます。料金はlaplandcarrental.comで比較してください。',
    es: "Pueden alquilar un coche en el aeropuerto de Rovaniemi, Kittilä o Ivalo. Comparen precios en laplandcarrental.com.",
    'pt-BR': 'Vocês podem alugar um carro no aeroporto de Rovaniemi, Kittilä ou Ivalo. Comparem preços em laplandcarrental.com.',
    'zh-CN': '你们可以在罗瓦涅米、基蒂莱或伊瓦洛机场租车。请在laplandcarrental.com比较价格。',
    ko: '로바니에미, 키틸래, 이발로 공항에서 차를 빌릴 수 있습니다. 가격은 laplandcarrental.com에서 비교하세요.',
    fr: 'Vous pouvez louer une voiture à l’aéroport de Rovaniemi, de Kittilä ou d’Ivalo. Comparez les prix sur laplandcarrental.com.',
    it: 'Potete noleggiare un’auto negli aeroporti di Rovaniemi, Kittilä o Ivalo. Confrontate i prezzi su laplandcarrental.com.',
    nl: 'U kunt een auto huren op de luchthaven van Rovaniemi, Kittilä of Ivalo. Vergelijk prijzen op laplandcarrental.com.', sv: 'Ni kan hyra bil på flygplatsen i Rovaniemi, Kittilä eller Ivalo. Jämför priser på laplandcarrental.com.',
  },
  flightsFromLondon: {
    fi: 'Etsi lentoja Lontoosta',
    en: 'Find flights from London',
    de: 'Flüge ab London suchen',
    ja: 'ロンドン発の航空券を探す',
    es: 'Buscar vuelos desde Londres',
    'pt-BR': 'Buscar voos de Londres',
    'zh-CN': '查找从伦敦出发的航班',
    ko: '런던발 항공편 찾기',
    fr: 'Trouver des vols depuis Londres',
    it: 'Cerchi voli da Londra',
    nl: 'Zoek vluchten vanuit Londen', sv: 'Hitta flyg från London',
  },
  flightsFromHelsinki: {
    fi: 'Etsi lentoja Helsingistä',
    en: 'Find flights from Helsinki',
    de: 'Flüge ab Helsinki suchen',
    ja: 'ヘルシンキ発の航空券を探す',
    es: 'Buscar vuelos desde Helsinki',
    'pt-BR': 'Buscar voos de Helsinque',
    'zh-CN': '查找从赫尔辛基出发的航班',
    ko: '헬싱키발 항공편 찾기',
    fr: 'Trouver des vols depuis Helsinki',
    it: 'Cerchi voli da Helsinki',
    nl: 'Zoek vluchten vanuit Helsinki', sv: 'Hitta flyg från Helsingfors',
  },
};

interface GuestCard {
  t: Localized<string>;
  p: Localized<string>;
}

/** "Guests, flights and who pays" — clarifies the service split: the wedding
    is our package, flights/hotels are booked separately (we don't sell
    flights), and couples decide early who pays for what. Localised ×11. */
const GUEST_CARDS: GuestCard[] = [
  {
    t: {
      fi: 'Lennot ja huoneet varataan erikseen',
      en: 'Flights and rooms are booked separately',
      de: 'Flüge und Zimmer werden separat gebucht',
      ja: '飛行機と部屋は別に予約',
      es: 'Los vuelos y las habitaciones se reservan aparte',
      'pt-BR': 'Voos e quartos são reservados à parte',
      'zh-CN': '航班和房间要另外预订',
      ko: '항공편과 객실은 따로 예약합니다',
      fr: 'Les vols et les chambres se réservent à part',
      it: 'Voli e camere si prenotano a parte',
      nl: 'Vluchten en kamers boekt u apart', sv: 'Flyg och rum bokas separat',
    },
    p: {
      fi: "Hääsuunnittelijan hintaan kuuluu yleensä vihkiminen, paikka ja ohjelma. Varatkaa lennot ja huoneet itse.",
      en: "A wedding planner's price usually covers the ceremony, venue and programme. Book flights and rooms yourselves.",
      de: "Im Preis einer Hochzeitsplanung sind meist Trauung, Ort und Programm enthalten. Flüge und Zimmer buchen Sie selbst.",
      ja: 'ウェディングプランナーの料金には、たいてい挙式、会場、プログラムが含まれます。飛行機と部屋は自分たちで予約してください。',
      es: "El precio de un organizador de bodas suele incluir la ceremonia, el lugar y el programa. Reserven ustedes mismos los vuelos y las habitaciones.",
      'pt-BR': "O preço de um organizador de casamentos geralmente inclui a cerimônia, o local e a programação. Reservem vocês mesmos os voos e os quartos.",
      'zh-CN': '婚礼策划师的价格通常包含仪式、场地和活动安排。请自己预订航班和房间。',
      ko: "웨딩 플래너의 가격에는 보통 결혼식, 장소, 프로그램이 포함됩니다. 항공편과 객실은 직접 예약하세요.",
      fr: "Le prix d’un organisateur de mariage comprend en général la cérémonie, le lieu et le programme. Réservez vous-mêmes les vols et les chambres.",
      it: "Il prezzo di un organizzatore di matrimoni comprende di solito la cerimonia, la location e il programma. I voli e le camere li prenotate voi.",
      nl: "In de prijs van een weddingplanner zitten meestal de plechtigheid, de locatie en het programma. Boek vluchten en kamers zelf.", sv: "I bröllopsplanerarens pris ingår oftast vigsel, plats och program. Boka flyg och rum själva.",
    },
  },
  {
    t: {
      fi: 'Vieraat maksavat yleensä omat matkansa',
      en: 'Guests usually pay their own way',
      de: 'Gäste zahlen ihre Reise meist selbst',
      ja: 'ゲストの旅費は通常自己負担',
      es: 'Los invitados suelen pagar su propio viaje',
      'pt-BR': 'Os convidados costumam pagar a própria viagem',
      'zh-CN': '宾客通常自理旅费',
      ko: '하객은 보통 각자 비용을 부담합니다',
      fr: 'Les invités paient généralement leur voyage',
      it: 'Gli invitati di solito pagano il proprio viaggio',
      nl: 'Gasten betalen meestal hun eigen reis', sv: 'Gästerna betalar oftast själva',
    },
    p: {
      fi: 'Kertokaa kutsussa, mitä te tarjoatte ja mitä vieraat maksavat itse. Näin kukaan ei ylläty.',
      en: 'Say in the invitation what you pay for and what guests pay themselves. Then nobody is surprised.',
      de: 'Schreiben Sie in die Einladung, was Sie übernehmen und was die Gäste selbst bezahlen. So wird niemand überrascht.',
      ja: 'お二人が負担するものと、ゲストが自分で払うものを、招待状に書いてください。そうすれば、誰も戸惑いません。',
      es: "Digan en la invitación qué ofrecen ustedes y qué paga cada invitado. Así nadie se lleva sorpresas.",
      'pt-BR': 'Digam no convite o que vocês oferecem e o que os próprios convidados pagam. Assim ninguém é pego de surpresa.',
      'zh-CN': '请在请柬里写明你们承担什么、宾客自己付什么。这样谁都不会感到意外。',
      ko: "두 분이 무엇을 부담하고 하객이 무엇을 직접 내는지 청첩장에 적으세요. 그러면 아무도 당황하지 않습니다.",
      fr: 'Dites dans l’invitation ce que vous offrez et ce que les invités paient eux-mêmes. Ainsi, personne n’est surpris.',
      it: "Scrivete nell’invito che cosa offrite voi e che cosa pagano gli invitati. Così nessuno ha sorprese.",
      nl: 'Zet in de uitnodiging wat u aanbiedt en wat gasten zelf betalen. Dan komt niemand voor verrassingen te staan.', sv: 'Skriv i inbjudan vad ni bjuder på och vad gästerna betalar själva. Då blir ingen överraskad.',
    },
  },
  {
    t: {
      fi: 'Värit ja kukat',
      en: 'Colours and flowers',
      de: 'Farben und Blumen',
      ja: '色と花',
      es: 'Colores y flores',
      'pt-BR': 'Cores e flores',
      'zh-CN': '颜色和鲜花',
      ko: '색상과 꽃',
      fr: 'Couleurs et fleurs',
      it: 'Colori e fiori',
      nl: 'Kleuren en bloemen', sv: 'Färger och blommor',
    },
    p: {
      fi: "Suunnittelija voi auttaa myös värien, kukkien ja kattauksen kanssa. Kertokaa toiveet ajoissa, sillä talvella kukat tuodaan kaukaa.",
      en: "A planner can also help with colours, flowers and table settings. Tell them early, because in winter flowers come from far away.",
      de: "Die Hochzeitsplanung kann auch bei Farben, Blumen und Tischdekoration helfen. Nennen Sie Ihre Wünsche rechtzeitig, denn im Winter kommen die Blumen von weit her.",
      ja: 'プランナーは、色、花、テーブルコーディネートも手伝ってくれることがあります。冬は花を遠くから運ぶので、希望は早めに伝えてください。',
      es: "El organizador también puede ayudar con los colores, las flores y la decoración de la mesa. Digan con tiempo lo que desean, porque en invierno las flores vienen de lejos.",
      'pt-BR': "O organizador também pode ajudar com as cores, as flores e a decoração da mesa. Digam a tempo o que desejam, porque no inverno as flores vêm de longe.",
      'zh-CN': '策划师也可以在颜色、鲜花和餐桌布置上帮忙。请尽早说明想法，因为冬天的鲜花要从远处运来。',
      ko: "플래너는 색상, 꽃, 테이블 세팅도 도울 수 있습니다. 겨울에는 꽃을 멀리서 들여오니 원하는 것을 미리 알려 주세요.",
      fr: "L’organisateur peut aussi aider pour les couleurs, les fleurs et la décoration de table. Dites vos souhaits à temps, car en hiver les fleurs viennent de loin.",
      it: "L’organizzatore può aiutarvi anche con i colori, i fiori e l’allestimento dei tavoli. Comunicate per tempo i vostri desideri, perché in inverno i fiori arrivano da lontano.",
      nl: "Een weddingplanner kan ook helpen met kleuren, bloemen en tafeldekking. Geef uw wensen op tijd door, want in de winter komen de bloemen van ver.", sv: "Planeraren kan också hjälpa till med färger, blommor och dukning. Berätta om era önskemål i god tid, för på vintern kommer blommorna långt ifrån.",
    },
  },
];

interface SeasonCard {
  period: Localized<string>;
  body: Localized<string>;
}

const SEASONS: SeasonCard[] = [
  {
    period: {
      fi: 'Joulukuusta maaliskuuhun',
      en: "December to March",
      de: 'Dezember bis März',
      ja: '12月から3月まで',
      es: 'De diciembre a marzo',
      'pt-BR': 'De dezembro a março',
      'zh-CN': '12月至3月',
      ko: "12월부터 3월까지",
      fr: 'De décembre à mars',
      it: 'Da dicembre a marzo',
      nl: "Van december tot en met maart", sv: "Från december till mars",
    },
    body: {
      fi: 'Lunta, jäätä ja pimeitä iltoja. Tämä on kallein aika. Joulukuussa aurinko ei nouse pohjoisimmassa Lapissa.',
      en: 'Snow, ice and dark evenings. This is the most expensive time. In December the sun does not rise in the far north.',
      de: 'Schnee, Eis und dunkle Abende. Das ist die teuerste Zeit. Im Dezember geht die Sonne im nördlichsten Lappland nicht auf.',
      ja: '雪と氷、そして暗い夜。一番高い時期です。12月、ラップランドの最北部では太陽が昇りません。',
      es: 'Nieve, hielo y noches oscuras. Es la época más cara. En diciembre no sale el sol en el extremo norte de Laponia.',
      'pt-BR': 'Neve, gelo e noites escuras. É a época mais cara. Em dezembro o sol não nasce no extremo norte da Lapônia.',
      'zh-CN': '有雪、有冰，还有黑暗的夜晚。这是最贵的时期。12月，拉普兰最北部太阳不升起。',
      ko: '눈과 얼음, 어두운 저녁의 계절입니다. 가장 비싼 시기입니다. 12월에는 라플란드 최북단에서 해가 뜨지 않습니다.',
      fr: 'De la neige, de la glace et des soirées sombres. C’est la période la plus chère. En décembre, le soleil ne se lève pas dans l’extrême nord de la Laponie.',
      it: 'Neve, ghiaccio e serate buie. È il periodo più caro. A dicembre il sole non sorge nell’estremo nord della Lapponia.',
      nl: 'Sneeuw, ijs en donkere avonden. Dit is de duurste periode. In december komt de zon in het noordelijkste deel van Lapland niet op.', sv: 'Snö, is och mörka kvällar. Det här är den dyraste tiden. I december går solen inte upp i nordligaste Lappland.',
    },
  },
  {
    period: {
      fi: 'Kesä- ja heinäkuu',
      en: "June and July",
      de: 'Juni und Juli',
      ja: '6月と7月',
      es: 'Junio y julio',
      'pt-BR': 'Junho e julho',
      'zh-CN': '6月和7月',
      ko: "6월과 7월",
      fr: 'Juin et juillet',
      it: 'Giugno e luglio',
      nl: "Juni en juli", sv: "Juni och juli",
    },
    body: {
      fi: 'Aurinko ei laske Rovaniemellä 6.6.–⁠7.7. eikä Inarissa 22.5.–⁠22.7. Hyttysiä on paljon.',
      en: "The sun does not set in Rovaniemi from 6 June to 7 July or in Inari from 22 May to 22 July. There are many mosquitoes.",
      de: 'Die Sonne geht in Rovaniemi vom 6. Juni bis 7. Juli und in Inari vom 22. Mai bis 22. Juli nicht unter. Es gibt viele Mücken.',
      ja: 'ロヴァニエミでは6月6日〜7月7日、イナリでは5月22日〜7月22日に太陽が沈みません。蚊がたくさん出ます。',
      es: 'El sol no se pone en Rovaniemi del 6 de junio al 7 de julio ni en Inari del 22 de mayo al 22 de julio. Hay muchos mosquitos.',
      'pt-BR': 'O sol não se põe em Rovaniemi de 6 de junho a 7 de julho nem em Inari de 22 de maio a 22 de julho. Há muitos mosquitos.',
      'zh-CN': '罗瓦涅米从6月6日至7月7日太阳不落，伊纳里从5月22日至7月22日太阳不落。蚊子很多。',
      ko: '로바니에미에서는 6월 6일부터 7월 7일까지, 이나리에서는 5월 22일부터 7월 22일까지 해가 지지 않습니다. 모기가 많습니다.',
      fr: 'Le soleil ne se couche pas à Rovaniemi du 6 juin au 7 juillet, ni à Inari du 22 mai au 22 juillet. Il y a beaucoup de moustiques.',
      it: 'A Rovaniemi il sole non tramonta dal 6 giugno al 7 luglio, a Inari dal 22 maggio al 22 luglio. Ci sono molte zanzare.',
      nl: 'De zon gaat niet onder in Rovaniemi van 6 juni tot en met 7 juli en in Inari van 22 mei tot en met 22 juli. Er zijn veel muggen.', sv: "Solen går inte ner i Rovaniemi från 6 juni till 7 juli och inte heller i Enare från 22 maj till 22 juli. Det finns mycket mygg.",
    },
  },
  {
    period: {
      fi: 'Syys- ja lokakuu',
      en: "September and October",
      de: 'September und Oktober',
      ja: '9月と10月',
      es: 'Septiembre y octubre',
      'pt-BR': 'Setembro e outubro',
      'zh-CN': '9月和10月',
      ko: "9월과 10월",
      fr: 'Septembre et octobre',
      it: 'Settembre e ottobre',
      nl: "September en oktober", sv: "September och oktober",
    },
    body: {
      fi: 'Syyskuussa lehdet ovat keltaisia ja punaisia, ja illalla voi nähdä revontulia. Lokakuussa on usein pilvistä.',
      en: 'In September the leaves are yellow and red, and you may see the northern lights in the evening. October is often cloudy.',
      de: 'Im September sind die Blätter gelb und rot, und abends kann man Polarlichter sehen. Im Oktober ist es oft bewölkt.',
      ja: '9月は木の葉が黄色や赤に染まり、夜にはオーロラが見えることがあります。10月は曇りの日が多いです。',
      es: "En septiembre las hojas están amarillas y rojas, y por la noche se pueden ver auroras boreales. En octubre suele estar nublado.",
      'pt-BR': 'Em setembro as folhas ficam amarelas e vermelhas, e à noite se pode ver a aurora boreal. Em outubro o tempo muitas vezes fica nublado.',
      'zh-CN': '9月树叶变成黄色和红色，晚上可能看到极光。10月经常多云。',
      ko: '9월에는 나뭇잎이 노랗고 붉게 물들고, 저녁에 오로라를 볼 수도 있습니다. 10월에는 흐린 날이 많습니다.',
      fr: 'En septembre, les feuilles sont jaunes et rouges, et on peut voir des aurores boréales le soir. En octobre, le ciel est souvent couvert.',
      it: 'A settembre le foglie sono gialle e rosse, e la sera si può vedere l’aurora boreale. A ottobre è spesso nuvoloso.',
      nl: 'In september zijn de bladeren geel en rood, en ’s avonds kunt u het noorderlicht zien. In oktober is het vaak bewolkt.', sv: 'I september är löven gula och röda, och på kvällen kan man se norrsken. I oktober är det ofta molnigt.',
    },
  },
];

interface AirportCard {
  code: 'RVN' | 'KTT' | 'IVL';
  name: string;
  body: Localized<string>;
}

const AIRPORTS: AirportCard[] = [
  {
    code: 'RVN',
    name: 'Rovaniemi',
    body: {
      fi: 'Rovaniemi. Lentoja Helsingistä ympäri vuoden ja talvella myös muualta Euroopasta. Kenttä on lähellä keskustaa.',
      en: 'Rovaniemi. Flights from Helsinki all year and in winter from elsewhere in Europe. The airport is close to the centre.',
      de: 'Rovaniemi. Flüge aus Helsinki das ganze Jahr, im Winter auch aus dem übrigen Europa. Der Flughafen liegt nah am Zentrum.',
      ja: 'ロヴァニエミ。ヘルシンキからの便は一年中あり、冬はヨーロッパのほかの場所からの便もあります。空港は中心部の近くです。',
      es: 'Rovaniemi. Vuelos desde Helsinki todo el año y, en invierno, también desde otros puntos de Europa. El aeropuerto está cerca del centro.',
      'pt-BR': 'Rovaniemi. Voos de Helsinque o ano todo e, no inverno, também de outros lugares da Europa. O aeroporto fica perto do centro.',
      'zh-CN': '罗瓦涅米。全年有从赫尔辛基出发的航班，冬天也有从欧洲其他地方出发的航班。机场离市中心很近。',
      ko: '로바니에미. 헬싱키에서 오는 항공편이 일 년 내내 있고, 겨울에는 유럽의 다른 곳에서도 옵니다. 공항은 시내와 가깝습니다.',
      fr: 'Rovaniemi. Des vols depuis Helsinki toute l’année et, en hiver, aussi depuis d’autres pays d’Europe. L’aéroport est proche du centre.',
      it: 'Rovaniemi. Voli da Helsinki tutto l’anno e in inverno anche dal resto d’Europa. L’aeroporto è vicino al centro.',
      nl: 'Rovaniemi. Vluchten vanuit Helsinki het hele jaar en in de winter ook van elders in Europa. De luchthaven ligt dicht bij het centrum.', sv: 'Rovaniemi. Flyg från Helsingfors året runt och på vintern även från andra håll i Europa. Flygplatsen ligger nära centrum.',
    },
  },
  {
    code: 'KTT',
    name: 'Kittilä',
    body: {
      fi: 'Kittilä. Paras kenttä Leville ja Ylläkselle.',
      en: 'Kittilä. The best airport for Levi and Ylläs.',
      de: 'Kittilä. Der beste Flughafen für Levi und Ylläs.',
      ja: 'キッティラ。レヴィとユッラスに一番便利な空港です。',
      es: 'Kittilä. El mejor aeropuerto para Levi e Ylläs.',
      'pt-BR': 'Kittilä. O melhor aeroporto para Levi e Ylläs.',
      'zh-CN': '基蒂莱。去莱维和于拉斯最合适的机场。',
      ko: '키틸래. 레비와 윌래스로 가기에 가장 좋은 공항입니다.',
      fr: 'Kittilä. Le meilleur aéroport pour Levi et Ylläs.',
      it: 'Kittilä. L’aeroporto migliore per Levi e Ylläs.',
      nl: 'Kittilä. De beste luchthaven voor Levi en Ylläs.', sv: 'Kittilä. Den bästa flygplatsen för Levi och Ylläs.',
    },
  },
  {
    code: 'IVL',
    name: 'Ivalo',
    body: {
      fi: 'Ivalo. Paras kenttä Saariselälle ja Inariin. Saariselälle on 25 kilometriä.',
      en: 'Ivalo. The best airport for Saariselkä and Inari. It is 25 kilometres to Saariselkä.',
      de: 'Ivalo. Der beste Flughafen für Saariselkä und Inari. Bis Saariselkä sind es 25 Kilometer.',
      ja: 'イヴァロ。サーリセルカとイナリに一番便利な空港です。サーリセルカまでは25キロです。',
      es: 'Ivalo. El mejor aeropuerto para Saariselkä e Inari. Hasta Saariselkä hay 25 kilómetros.',
      'pt-BR': 'Ivalo. O melhor aeroporto para Saariselkä e Inari. Até Saariselkä são 25 quilômetros.',
      'zh-CN': '伊瓦洛。去萨利色尔卡和伊纳里最合适的机场。到萨利色尔卡25公里。',
      ko: '이발로. 사리셀카와 이나리로 가기에 가장 좋은 공항입니다. 사리셀카까지는 25킬로미터입니다.',
      fr: 'Ivalo. Le meilleur aéroport pour Saariselkä et Inari. Saariselkä est à 25 kilomètres.',
      it: 'Ivalo. L’aeroporto migliore per Saariselkä e Inari. Saariselkä è a 25 chilometri.',
      nl: 'Ivalo. De beste luchthaven voor Saariselkä en Inari. Naar Saariselkä is het 25 kilometer.', sv: 'Ivalo. Den bästa flygplatsen för Saariselkä och Enare. Till Saariselkä är det 25 kilometer.',
    },
  },
];

const FAQ: { q: Localized<string>; a: Localized<string> }[] = [
  {
    q: {
      fi: 'Kuinka kauan DVV:n paperit kestävät ulkomaalaiselle parille?',
      en: 'How long does the DVV paperwork take for a foreign couple?',
      de: 'Wie lange dauert der DVV-Papierkram für ein ausländisches Paar?',
      ja: '外国人カップルの場合、DVVの手続きはどれくらいかかりますか？',
      es: '¿Cuánto tardan los trámites del DVV para una pareja extranjera?',
      'pt-BR': 'Quanto tempo leva a documentação do DVV para um casal estrangeiro?',
      'zh-CN': '外籍新人办理DVV手续需要多久？',
      ko: '외국인 커플의 경우 DVV 서류는 얼마나 걸리나요?',
      fr: 'Combien de temps prennent les démarches DVV pour un couple étranger ?',
      it: 'Quanto tempo richiedono le pratiche DVV per una coppia straniera?',
      nl: 'Hoe lang duurt het DVV-papierwerk voor een buitenlands stel?', sv: 'Hur lång tid tar DVV-pappren för ett utländskt par?',
    },
    a: {
      fi: 'Noin viisi viikkoa, kun mukana on ulkomaisia papereita. Suomalaisilla 1–2 viikkoa. Tutkintaa voi pyytää aikaisintaan neljä kuukautta ennen häitä.',
      en: 'About five weeks when there are foreign documents. For Finns 1–2 weeks. You can ask for it at most four months before the wedding.',
      de: 'Etwa fünf Wochen, wenn ausländische Papiere dabei sind. Für Finnen 1–2 Wochen. Die Prüfung können Sie frühestens vier Monate vor der Hochzeit beantragen.',
      ja: '外国の書類がある場合は約5週間です。フィンランド人の場合は1〜2週間です。調査を申請できるのは、早くても結婚式の4か月前からです。',
      es: 'Unas cinco semanas cuando hay documentos extranjeros. Para finlandeses, 1–2 semanas. El examen se puede pedir como muy pronto cuatro meses antes de la boda.',
      'pt-BR': 'Cerca de cinco semanas quando há documentos estrangeiros. Para finlandeses, 1–2 semanas. O exame pode ser pedido no máximo quatro meses antes do casamento.',
      'zh-CN': '有外国文件时大约五周。芬兰人为1–2周。最早可在婚礼前四个月申请审查。',
      ko: '외국 서류가 있으면 약 5주입니다. 핀란드 사람은 1~2주입니다. 심사는 빨라야 결혼식 4개월 전부터 신청할 수 있습니다.',
      fr: 'Environ cinq semaines avec des documents étrangers. Pour les Finlandais, 1 à 2 semaines. L’examen se demande au plus tôt quatre mois avant le mariage.',
      it: 'Circa cinque settimane quando ci sono documenti esteri. Per i finlandesi 1–2 settimane. L’esame si può chiedere al massimo quattro mesi prima delle nozze.',
      nl: 'Ongeveer vijf weken als er buitenlandse papieren bij zijn. Voor Finnen 1–2 weken. U kunt het onderzoek op zijn vroegst vier maanden voor de bruiloft aanvragen.', sv: 'Ungefär fem veckor när det finns utländska papper. För finländare 1–2 veckor. Prövningen kan begäras tidigast fyra månader före bröllopet.',
    },
  },
  {
    q: {
      fi: 'Kuinka monta todistajaa Suomen lain mukaan tarvitaan?',
      en: 'How many witnesses does Finnish law require?',
      de: 'Wie viele Trauzeugen verlangt das finnische Recht?',
      ja: 'フィンランドの法律では証人は何名必要ですか？',
      es: '¿Cuántos testigos exige la ley finlandesa?',
      'pt-BR': 'Quantas testemunhas a lei finlandesa exige?',
      'zh-CN': '芬兰法律要求几名见证人？',
      ko: '핀란드 법은 증인을 몇 명 요구하나요?',
      fr: 'Combien de témoins la loi finlandaise exige-t-elle ?',
      it: 'Quanti testimoni richiede la legge finlandese?',
      nl: 'Hoeveel getuigen vereist de Finse wet?', sv: 'Hur många vittnen kräver finsk lag?',
    },
    a: {
      fi: 'Kaksi. Heidän pitää olla vähintään 15-vuotiaita ja ymmärtää vihkimisen kieltä.',
      en: 'Two. They must be 15 or over and understand the language of the ceremony.',
      de: 'Zwei. Sie müssen mindestens 15 Jahre alt sein und die Sprache der Trauung verstehen.',
      ja: '2名です。15歳以上で、挙式の言語がわかる人でなければなりません。',
      es: 'Dos. Deben tener al menos 15 años y entender el idioma de la ceremonia.',
      'pt-BR': 'Duas. Elas precisam ter pelo menos 15 anos e entender o idioma da cerimônia.',
      'zh-CN': '两名。他们必须年满15岁，并且听得懂仪式使用的语言。',
      ko: '두 명입니다. 15세 이상이고 결혼식 언어를 이해해야 합니다.',
      fr: 'Deux. Ils doivent avoir au moins 15 ans et comprendre la langue de la cérémonie.',
      it: 'Due. Devono avere almeno 15 anni e capire la lingua della cerimonia.',
      nl: 'Twee. Ze moeten minstens 15 jaar zijn en de taal van de plechtigheid begrijpen.', sv: 'Två. De måste vara minst 15 år och förstå språket vid vigseln.',
    },
  },
  {
    q: {
      fi: 'Onko Suomessa solmittu avioliitto pätevä kotimaassani?',
      en: 'Is a marriage celebrated in Finland valid in my home country?',
      de: 'Ist eine in Finnland geschlossene Ehe in meinem Heimatland gültig?',
      ja: 'フィンランドで挙げた結婚は母国でも有効ですか？',
      es: '¿Es válido en mi país de origen un matrimonio celebrado en Finlandia?',
      'pt-BR': 'Um casamento celebrado na Finlândia é válido no meu país de origem?',
      'zh-CN': '在芬兰缔结的婚姻在我的祖国有效吗？',
      ko: '핀란드에서 한 결혼이 본국에서도 유효한가요?',
      fr: 'Un mariage célébré en Finlande est-il valable dans mon pays d’origine ?',
      it: 'Un matrimonio celebrato in Finlandia è valido nel mio Paese d’origine?',
      nl: 'Is een in Finland voltrokken huwelijk geldig in mijn thuisland?', sv: 'Är en vigsel i Finland giltig i mitt hemland?',
    },
    a: {
      fi: 'Yleensä on, mutta ilmoittakaa siitä kotimaassa. Tilatkaa DVV:ltä todistus englanniksi. Paperitodistus maksaa 1.1.2027 alkaen 33 €, käsin laadittuna 85 €. Kysykää oman maanne viranomaiselta, mitä muuta tarvitaan.',
      en: 'Usually yes, but you must register it at home. Order a certificate in English from the DVV. From 1 January 2027 a paper certificate costs €33, or €85 if it is prepared by hand. Ask the authorities in your country what else they need.',
      de: 'Meist ja, aber melden Sie sie zu Hause. Bestellen Sie bei der DVV eine Urkunde auf Englisch. Ab 1. Januar 2027 kostet eine Urkunde auf Papier 33 €, von Hand erstellt 85 €. Fragen Sie die Behörde in Ihrem Land, was sonst noch nötig ist.',
      ja: 'たいていは有効ですが、母国で届け出てください。DVVに英語の証明書を注文してください。2027年1月1日から、紙の証明書は33ユーロ、手作業で作成する場合は85ユーロです。ほかに何が必要かは、母国の役所に確認してください。',
      es: 'Normalmente sí, pero regístrenlo en su país. Pidan al DVV un certificado en inglés. A partir del 1 de enero de 2027, en papel cuesta 33 €, u 85 € si se prepara a mano. Pregunten a las autoridades de su país qué más hace falta.',
      'pt-BR': 'Geralmente sim, mas registrem no seu país. Peçam ao DVV uma certidão em inglês. A partir de 1º de janeiro de 2027, em papel ela custa € 33, ou € 85 se for feita à mão. Perguntem às autoridades do seu país o que mais é necessário.',
      'zh-CN': '一般有效，但请在本国登记。请向DVV订一份英文证明。自2027年1月1日起，纸质证明价格为33欧元，人工制作的为85欧元。还需要什么，请向本国主管部门询问。',
      ko: '대개 그렇지만 본국에 신고하세요. DVV에 영문 증명서를 신청하세요. 2027년 1월 1일부터 종이 증명서는 33유로이고, 수작업으로 작성하면 85유로입니다. 그 밖에 무엇이 필요한지는 본국의 관청에 물어보세요.',
      fr: 'En général oui, mais déclarez-le dans votre pays. Commandez au DVV un certificat en anglais. À partir du 1er janvier 2027, un certificat papier coûte 33 €, ou 85 € s’il est établi à la main. Demandez aux autorités de votre pays ce qu’il faut d’autre.',
      it: 'Di solito sì, ma registratelo nel vostro Paese. Ordinate al DVV un certificato in inglese. Dal 1° gennaio 2027 un certificato cartaceo costa 33 €, oppure 85 € se preparato a mano. Chiedete alle autorità del vostro Paese che cos’altro serve.',
      nl: 'Meestal wel, maar registreer het in uw thuisland. Bestel bij het DVV een akte in het Engels. Vanaf 1 januari 2027 kost een papieren akte € 33, of € 85 als die met de hand wordt opgemaakt. Vraag de autoriteiten in uw land wat er verder nodig is.', sv: 'Oftast ja, men anmäl det i hemlandet. Beställ ett intyg på engelska från DVV. Från den 1 januari 2027 kostar ett pappersintyg 33 €, eller 85 € om det görs för hand. Fråga myndigheten i ert eget land vad som behövs i övrigt.',
    },
  },
  {
    q: {
      fi: 'Mitä häät Lapissa maksavat?',
      en: 'What does a wedding in Lapland cost?',
      de: 'Was kostet eine Hochzeit in Lappland?',
      ja: 'ラップランドの結婚式はいくらかかりますか？',
      es: '¿Cuánto cuesta una boda en Laponia?',
      'pt-BR': 'Quanto custa um casamento na Lapônia?',
      'zh-CN': '在拉普兰办婚礼要花多少钱？',
      ko: '라플란드 결혼식은 비용이 얼마나 드나요?',
      fr: 'Combien coûte un mariage en Laponie ?',
      it: 'Quanto costa un matrimonio in Lapponia?',
      nl: 'Wat kost een bruiloft in Lapland?',
      sv: 'Vad kostar ett bröllop i Lappland?',
    },
    a: {
      fi: 'Se riippuu eniten vieraiden määrästä ja ajasta. Yritysten julkaisemat hinnat näette hintasivulta.',
      en: 'It depends most on the number of guests and the time of year. See the prices companies publish on the price page.',
      de: 'Das hängt vor allem von der Zahl der Gäste und vom Zeitpunkt ab. Die veröffentlichten Preise der Unternehmen finden Sie auf der Preisseite.',
      ja: '一番影響するのは、ゲストの人数と時期です。各社が公開している料金は、料金ページでご覧ください。',
      es: 'Depende sobre todo del número de invitados y de la época. Los precios que publican las empresas están en la página de precios.',
      'pt-BR': 'Depende principalmente do número de convidados e da época. Os preços publicados pelas empresas estão na página de preços.',
      'zh-CN': '主要取决于宾客人数和时间。各公司公布的价格请看价格页面。',
      ko: '하객 수와 시기에 가장 크게 좌우됩니다. 업체가 공개한 가격은 가격 페이지에서 볼 수 있습니다.',
      fr: 'Cela dépend surtout du nombre d’invités et de la période. Les prix publiés par les entreprises sont sur la page des prix.',
      it: 'Dipende soprattutto dal numero di invitati e dal periodo. I prezzi pubblicati dalle aziende sono nella pagina dei prezzi.',
      nl: 'Dat hangt vooral af van het aantal gasten en de periode. De prijzen die bedrijven publiceren, ziet u op de prijspagina.',
      sv: 'Det beror mest på antalet gäster och tidpunkten. Företagens publicerade priser ser ni på prissidan.',
    },
  },
  {
    q: {
      fi: 'Mikä on paras kuukausi Lapin häille?',
      en: 'When is the best month for a Lapland wedding?',
      de: 'Welcher Monat ist der beste für eine Hochzeit in Lappland?',
      ja: 'ラップランドの結婚式に最適な月はいつですか？',
      es: '¿Cuál es el mejor mes para una boda en Laponia?',
      'pt-BR': 'Qual é o melhor mês para um casamento na Lapônia?',
      'zh-CN': '在拉普兰举办婚礼最佳的月份是？',
      ko: '라플란드 결혼식에 가장 좋은 달은 언제인가요?',
      fr: 'Quel est le meilleur mois pour un mariage en Laponie ?',
      it: 'Qual è il mese migliore per un matrimonio in Lapponia?',
      nl: 'Wat is de beste maand voor een bruiloft in Lapland?', sv: 'Vilken månad är bäst för ett bröllop i Lappland?',
    },
    a: {
      fi: 'Helmikuu ja maaliskuu sopivat monelle, sillä silloin on lunta ja jo valoisaa päivällä. Kesällä voitte olla ulkona ilman talvivaatteita.',
      en: 'February and March suit many couples, because there is snow and daylight. In summer you can be outdoors without winter clothes.',
      de: 'Februar und März passen für viele, denn dann liegt Schnee, und tagsüber ist es schon hell. Im Sommer können Sie ohne Winterkleidung draußen sein.',
      ja: '2月と3月が、多くのカップルに合います。雪があり、日中はもう明るいからです。夏は、冬服なしで外にいられます。',
      es: 'Febrero y marzo van bien a muchas parejas, porque hay nieve y ya hay luz durante el día. En verano pueden estar al aire libre sin ropa de invierno.',
      'pt-BR': 'Fevereiro e março são bons para muitos casais, porque há neve e já está claro durante o dia. No verão vocês podem ficar ao ar livre sem roupa de inverno.',
      'zh-CN': '2月和3月适合很多人，因为那时有雪，白天也已经明亮。夏天你们可以待在户外，不用穿冬装。',
      ko: '2월과 3월이 많은 커플에게 맞습니다. 눈이 있고 낮에는 벌써 환하기 때문입니다. 여름에는 겨울옷 없이 야외에 있을 수 있습니다.',
      fr: 'Février et mars conviennent à beaucoup de couples, car il y a de la neige et il fait déjà clair dans la journée. En été, vous pouvez être dehors sans vêtements d’hiver.',
      it: 'Febbraio e marzo vanno bene per molti, perché c’è la neve e di giorno c’è già luce. In estate potete stare all’aperto senza abiti invernali.',
      nl: 'Februari en maart passen bij veel paren, want dan ligt er sneeuw en is het overdag al licht. In de zomer kunt u zonder winterkleding buiten zijn.', sv: 'Februari och mars passar många, för då finns det snö och det är redan ljust på dagen. På sommaren kan ni vara ute utan vinterkläder.',
    },
  },
];

const KYSYMYKSET: Localized<string> = {
  fi: 'Usein kysyttyä', en: 'Frequently asked questions', de: 'Häufige Fragen', ja: 'よくある質問', es: 'Preguntas frecuentes', 'pt-BR': 'Perguntas frequentes',
  'zh-CN': '常见问题', ko: '자주 묻는 질문', fr: 'Questions fréquentes', it: 'Domande frequenti', nl: 'Veelgestelde vragen', sv: 'Vanliga frågor',
};

/** Kentän kuvaus alkaa kentän nimellä ("Rovaniemi. Lentoja Helsingistä…"). Nimi on jo kortin otsikossa, joten se jätetään pois tekstistä. */
const ilmanNimea = (s: string): string => s.replace(/^[^.。]{1,14}[.。]\s*/u, '');

const VARIT = ['#002F6C', '#DB2777', '#D98324'] as const;

export default function PracticalGuide() {
  const { lang, tr } = useLang();
  const pl = (l: Localized<string>) => pickLocalized(l, lang);
  const o = useOtsikot('/practical-guide');
  const hero = ylakuva('/practical-guide');
  const lista = ylakuva('/checklist/dvv-foreign-couples');
  const lisaa: Record<number, [string, string]> = {
    0: ['/checklist/dvv-foreign-couples', pl(UI.downloadTitle)],
    3: ['/pricing', tr.nav.pricing],
    4: ['/wedding-types', tr.nav.types],
  };

  return (
    <div className="wd-sivu">
      <SEO
        title={o.title}
        description={o.description}
        path="/practical-guide"
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'HowTo',
              name: pl(UI.howToName),
              step: STEPS.map((s) => ({ '@type': 'HowToStep', name: pl(s.t), text: pl(s.p) })),
            },
            {
              '@type': 'FAQPage',
              mainEntity: FAQ.map((f) => ({
                '@type': 'Question',
                name: pl(f.q),
                acceptedAnswer: { '@type': 'Answer', text: pl(f.a) },
              })),
            },
          ],
        }}
      />
      <PageHero title={o.h1} lead={tr.practical.subtitle} photo={hero.src} photoAlt={pl(hero.alt)} position={hero.position}>
        <div className="wd-teko">
          <L to="/checklist/dvv-foreign-couples" className="ev-nappi ev-nappi--teko">{tarkistuslistanNimi(lang)}<Nuoli /></L>
          <a href="#steps" className="ev-nappi wd-nappi-reuna">{pl(UI.stepsTitle)}<Nuoli suunta="alas" /></a>
        </div>
      </PageHero>

      {/* Symboliset vai viralliset häät ensin: useimmat parit eivät tarvitse papereita lainkaan. */}
      <Osio otsikko={pl(UI.routesTitle)} johdanto={pl(UI.routesIntro)}>
        <RouteFork
          lang={lang}
          symbolicTitle={pl(UI.symbolicTitle)} symbolicBody={pl(UI.symbolicBody)}
          legalTitle={pl(UI.legalTitle)} legalBody={pl(UI.legalBody)}
          seeVenues={tr.cta.seeVenues}
        />
      </Osio>

      <Osio id="steps" otsikko={pl(UI.stepsTitle)} johdanto={pl(UI.stepsIntro)}>
        <ol className="wd-vaiheet">
          {STEPS.map((s) => (
            <li key={s.n}>
              <div>
                <h3>{pl(s.t)}</h3>
                <p>{pl(s.p)}</p>
                {s.link && (
                  <a href={s.link} target="_blank" rel="noopener" className="ev-linkki">
                    {pl(s.link.includes('um.fi') ? OHJEET.um : OHJEET.dvv)}<Nuoli suunta="ulos" />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </Osio>

      <section className="ev-osio wd-kutsu" style={taustat('lumi', 'lumi')}>
        <div className="ev-sisus">
          <div className="ev-paneeli ev-jako">
            <div className="ev-jako-teksti ev-jako-teksti--vasen">
              <h2 className="ev-h2">{pl(UI.downloadTitle)}</h2>
              <p>{pl(UI.downloadDesc)}</p>
              <L to="/checklist/dvv-foreign-couples" className="ev-nappi ev-nappi--teko">{pl(UI.downloadOpen)}<Nuoli /></L>
            </div>
            <div className="ev-jako-kuva"><Kuva src={lista.src} alt={pl(lista.alt)} sizes="(min-width: 1536px) 690px, (min-width: 1024px) 47vw, 94vw" position={lista.position} /></div>
          </div>
        </div>
      </section>

      <Osio otsikko={pl(UI.guestsTitle)} johdanto={pl(UI.guestsIntro)}>
        <div className="wd-kolme">
          {GUEST_CARDS.map((c) => (
            <article key={c.t.en} className="wd-paneeli"><h3>{pl(c.t)}</h3><p>{pl(c.p)}</p></article>
          ))}
        </div>
      </Osio>

      <Osio otsikko={pl(UI.seasonsTitle)}>
        <div className="wd-paneeli wd-kausinauha">
          <SeasonBand
            lang={lang}
            segments={[
              { months: [11, 0, 1, 2], color: VARIT[0], label: pl(SEASONS[0].period) },
              { months: [5, 6], color: VARIT[1], label: pl(SEASONS[1].period) },
              { months: [8, 9], color: VARIT[2], label: pl(SEASONS[2].period) },
            ]}
          />
        </div>
        <div className="wd-kolme">
          {SEASONS.map((s) => (
            <article key={s.period.en} className="wd-paneeli"><h3>{pl(s.period)}</h3><p>{pl(s.body)}</p></article>
          ))}
        </div>
      </Osio>

      <Osio otsikko={pl(UI.flightsTitle)}>
        <div className="wd-kolme">
          {AIRPORTS.map((ap) => (
            <article key={ap.code} className="wd-paneeli wd-paneeli--linkki">
              <h3>{ap.name} ({ap.code})</h3>
              <p>{ilmanNimea(pl(ap.body))}</p>
              <div className="wd-linkkirivit">
                <a href={tripToLapland('LHR', ap.code)} target="_blank" rel={AFFILIATE_REL} className="ev-linkki">{pl(UI.flightsFromLondon)}<Nuoli suunta="ulos" /></a>
                <a href={tripToLapland('HEL', ap.code)} target="_blank" rel={AFFILIATE_REL} className="ev-linkki">{pl(UI.flightsFromHelsinki)}<Nuoli suunta="ulos" /></a>
              </div>
            </article>
          ))}
        </div>
      </Osio>

      <Osio otsikko={pl(UI.carTitle)}>
        <div className="wd-paneeli wd-huomio">
          <p>{pl(UI.carBody)}</p>
          <a href={carRentalLink(lang as Lang)} target="_blank" rel="noopener" className="ev-nappi" translate="no">laplandcarrental.com<Nuoli suunta="ulos" /></a>
        </div>
      </Osio>

      {/* Sama sisältö kuin yllä olevassa FAQPage-merkinnässä. */}
      <Osio otsikko={pl(KYSYMYKSET)}>
        <Kysymykset
          items={FAQ.map((f, i) => ({
            q: pl(f.q),
            a: (
              <>
                <p>{pl(f.a)}</p>
                {lisaa[i] && <L to={lisaa[i][0]} className="ev-linkki">{lisaa[i][1]}<Nuoli /></L>}
              </>
            ),
          }))}
        />
      </Osio>

      <KuvienTekijat pohja="#E4EDF8" kumppanit kuvat={[{ nimi: pl(hero.alt), credit: hero.credit }, { nimi: pl(lista.alt), credit: lista.credit }]} />
    </div>
  );
}
