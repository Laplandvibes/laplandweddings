import { useEffect } from 'react';
import { Printer } from 'lucide-react';
import SEO from '../components/SEO';
import { STATIC_META } from '../lib/staticMeta.mjs';
import ChecklistGate from '../components/ChecklistGate';
import { useLang } from '../i18n/LangContext';
import { pickLocalized, type Localized } from '../data/localized';

/**
 * Printable DVV Marriage Licence Checklist for Foreign Couples Marrying in Lapland.
 *
 * Lead-magnet content: a one-page checklist couples can print or save as PDF
 * via browser print. Optimised print CSS injected via <style> below.
 */

interface ChecklistItem {
  sec: 'A' | 'B' | 'C' | 'D';
  do: string;
  why: string;
  link?: { url: string; label: string };
}

interface ChecklistContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  printBtn: string;
  intro: string;
  sectionA: string;
  sectionB: string;
  sectionC: string;
  sectionD: string;
  printNote: string;
  footerNote: string;
  items: ChecklistItem[];
}

// The DVV link (URL + label) points to the official English DVV page and is kept
// verbatim across locales — it is a proper-noun reference to a government resource.
const DVV_LINK = { url: 'https://dvv.fi/en/examination-of-impediments-to-marriage', label: 'DVV: Examination of impediments' };

const CONTENT: Localized<ChecklistContent> = {
  en: {
    eyebrow: 'Free checklist',
    title: 'Marrying in Lapland: DVV checklist for foreign couples',
    subtitle: 'A one-page checklist covering every document and step required when a foreign couple wants to marry in Finnish Lapland. Print or save as PDF for your travel folder.',
    printBtn: 'Print or save as PDF',
    intro: 'Ask for the examination of impediments in good time. You can ask at most four months before the wedding. With foreign documents it now takes about five weeks.',
    sectionA: 'A. 3–4 months before',
    sectionB: 'B. 1–2 months before',
    sectionC: 'C · The wedding week',
    sectionD: 'D · After the wedding',
    printNote: 'This page is optimised for A4 print. Hit Print or save as PDF.',
    footerNote: 'Part of the LaplandVibes network · info@laplandvibes.com · Updated 2026',
    items: [
      { sec: 'A', do: 'Ask the DVV for the examination of impediments', why: 'You cannot marry in Finland without it. It is free.', link: DVV_LINK },
      { sec: 'A', do: 'Get a certificate of marital status from home', why: 'The DVV needs the original. Ask if it has to be legalised and translated, because it depends on the country.' },
      { sec: 'A', do: 'Book a venue or a wedding planner', why: 'Ask at the same time if they can help with the officiant and witnesses.' },
      { sec: 'B', do: 'Send the documents to the DVV', why: 'It takes about five weeks when documents come from abroad. Sometimes longer.' },
      { sec: 'B', do: 'Confirm the officiant and the language', why: 'The DVV holds ceremonies in Finnish, Swedish and English. For other languages you need an interpreter.' },
      { sec: 'B', do: 'Arrange two witnesses', why: 'They must be 15 or over and understand the language of the ceremony. They do not have to be Finnish. Ask them to bring identification.' },
      { sec: 'C', do: 'Check rides and rooms for your guests', why: 'It can be very cold in winter, so nobody should be left waiting outside.' },
      { sec: 'C', do: 'Confirm the time and bring your passports', why: 'You need a valid passport or identity card at the ceremony. It is 0 to −5 °C in a snow chapel.' },
      { sec: 'D', do: 'Order a marriage certificate in English', why: 'You need it to register the marriage at home. A paper certificate from the DVV costs €25 to €85.' },
      { sec: 'D', do: 'Ask if you need an apostille', why: 'It is a stamp that proves a document is genuine. EU countries usually do not need it. An apostille from the DVV costs €38.' },
      { sec: 'D', do: 'Register the marriage at home', why: 'Ask the authorities in your country how and when to do it.' },
    ],
  },
  fi: {
    eyebrow: 'Ilmainen lista',
    title: 'Vihille Lapissa: DVV-tarkistuslista ulkomaalaisille pareille',
    subtitle: 'Tämä yksisivuinen tarkistuslista käy läpi kaikki paperit ja askeleet, jotka tarvitaan kun ulkomaalainen pari haluaa vihille Suomen Lapissa. Printtaa tai tallenna PDF:nä matkalle.',
    printBtn: 'Tulosta tai tallenna PDF',
    intro: 'Pyytäkää avioliiton esteiden tutkintaa hyvissä ajoin. Sitä voi pyytää aikaisintaan neljä kuukautta ennen häitä. Kun mukana on ulkomaisia papereita, käsittely kestää nyt noin viisi viikkoa.',
    sectionA: 'A. 3–4 kuukautta ennen',
    sectionB: 'B. 1–2 kuukautta ennen',
    sectionC: 'C · Vihkimisviikko',
    sectionD: 'D · Vihkimisen jälkeen',
    printNote: 'Tämä sivu on optimoitu tulostettavaksi A4-arkille. Paina Tulosta tai tallenna PDF.',
    footerNote: 'Osa LaplandVibes-verkostoa · info@laplandvibes.com · Päivitetty 2026',
    items: [
      { sec: 'A', do: 'Pyytäkää avioliiton esteiden tutkintaa DVV:ltä', why: 'Ilman sitä ette voi mennä naimisiin Suomessa. Se on maksuton.', link: DVV_LINK },
      { sec: 'A', do: 'Hankkikaa kotimaasta todistus siviilisäädystä', why: 'DVV tarvitsee alkuperäisen paperin. Kysykää, pitääkö se laillistaa ja kääntää, sillä se riippuu maasta.' },
      { sec: 'A', do: 'Varatkaa paikka tai hääsuunnittelija', why: 'Kysykää samalla, auttavatko he vihkijän ja todistajien kanssa.' },
      { sec: 'B', do: 'Lähettäkää paperit DVV:lle', why: 'Käsittely kestää noin viisi viikkoa, kun papereita tulee ulkomailta. Joskus pidempään.' },
      { sec: 'B', do: 'Varmistakaa vihkijä ja kieli', why: 'DVV vihkii suomeksi, ruotsiksi ja englanniksi. Muulla kielellä tarvitsette tulkin.' },
      { sec: 'B', do: 'Sopikaa kaksi todistajaa', why: 'Heidän pitää olla vähintään 15-vuotiaita ja ymmärtää vihkimisen kieltä. Heidän ei tarvitse olla suomalaisia. Pyytäkää heitä ottamaan henkilöllisyystodistus mukaan.' },
      { sec: 'C', do: 'Tarkistakaa vieraiden kyydit ja huoneet', why: 'Talvella voi olla kova pakkanen, joten kukaan ei saa jäädä odottamaan ulos.' },
      { sec: 'C', do: 'Varmistakaa kellonaika ja ottakaa passit mukaan', why: 'Tarvitsette vihkimisessä voimassa olevan passin tai henkilökortin. Lumikappelissa on 0–5 astetta pakkasta.' },
      { sec: 'D', do: 'Tilatkaa vihkimistodistus englanniksi', why: 'Tarvitsette sen, kun ilmoitatte avioliitosta kotimaassa. DVV:n paperitodistus maksaa 25–85 €.' },
      { sec: 'D', do: 'Kysykää, tarvitsetteko apostillen', why: 'Se on leima, joka todistaa paperin oikeaksi. EU-maissa sitä ei yleensä tarvita. DVV:n apostille maksaa 38 €.' },
      { sec: 'D', do: 'Ilmoittakaa avioliitosta kotimaassa', why: 'Kysykää oman maanne viranomaiselta, miten ja milloin se tehdään.' },
    ],
  },
  de: {
    eyebrow: 'Kostenlose Checkliste',
    title: 'Heiraten in Lappland: DVV-Checkliste für ausländische Paare',
    subtitle: 'Eine einseitige Checkliste mit allen Dokumenten und Schritten, die ein ausländisches Paar für eine Hochzeit im finnischen Lappland benötigt. Drucken oder als PDF für Ihre Reiseunterlagen speichern.',
    printBtn: 'Drucken oder als PDF speichern',
    intro: 'Beantragen Sie die Ehefähigkeitsprüfung rechtzeitig. Das geht frühestens vier Monate vor der Hochzeit. Mit ausländischen Papieren dauert die Bearbeitung derzeit etwa fünf Wochen.',
    sectionA: 'A. 3–4 Monate vorher',
    sectionB: 'B. 1–2 Monate vorher',
    sectionC: 'C · Die Hochzeitswoche',
    sectionD: 'D · Nach der Hochzeit',
    printNote: 'Diese Seite ist für den A4-Druck optimiert. Klicken Sie auf Drucken oder speichern Sie sie als PDF.',
    footerNote: 'Teil des LaplandVibes-Netzwerks · info@laplandvibes.com · Aktualisiert 2026',
    items: [
      { sec: 'A', do: 'Beantragen Sie die Ehefähigkeitsprüfung bei der DVV', why: 'Ohne sie können Sie in Finnland nicht heiraten. Sie ist kostenlos.', link: DVV_LINK },
      { sec: 'A', do: 'Besorgen Sie zu Hause eine Bescheinigung über Ihren Familienstand', why: 'Die DVV braucht das Original. Fragen Sie, ob es legalisiert und übersetzt werden muss, denn das hängt vom Land ab.' },
      { sec: 'A', do: 'Buchen Sie einen Ort oder eine Hochzeitsplanung', why: 'Fragen Sie gleich, ob man Ihnen dort mit Standesbeamten und Trauzeugen hilft.' },
      { sec: 'B', do: 'Schicken Sie die Papiere an die DVV', why: 'Die Bearbeitung dauert etwa fünf Wochen, wenn Papiere aus dem Ausland kommen. Manchmal länger.' },
      { sec: 'B', do: 'Klären Sie Standesbeamten und Sprache', why: 'Die DVV traut auf Finnisch, Schwedisch und Englisch. Für andere Sprachen brauchen Sie einen Dolmetscher.' },
      { sec: 'B', do: 'Vereinbaren Sie zwei Trauzeugen', why: 'Sie müssen mindestens 15 Jahre alt sein und die Sprache der Trauung verstehen. Sie müssen nicht aus Finnland kommen. Bitten Sie sie, einen Ausweis mitzubringen.' },
      { sec: 'C', do: 'Prüfen Sie Fahrten und Zimmer der Gäste', why: 'Im Winter kann es sehr kalt sein, deshalb darf niemand draußen warten müssen.' },
      { sec: 'C', do: 'Bestätigen Sie die Uhrzeit und nehmen Sie die Pässe mit', why: 'Bei der Trauung brauchen Sie einen gültigen Reisepass oder Personalausweis. In der Schneekapelle sind es 0 bis −5 °C.' },
      { sec: 'D', do: 'Bestellen Sie eine Eheurkunde auf Englisch', why: 'Sie brauchen sie, wenn Sie die Ehe zu Hause melden. Eine Urkunde auf Papier kostet bei der DVV 25–85 €.' },
      { sec: 'D', do: 'Fragen Sie, ob Sie eine Apostille brauchen', why: 'Das ist ein Stempel, der das Dokument amtlich bestätigt. In EU-Ländern ist er meist nicht nötig. Eine Apostille der DVV kostet 38 €.' },
      { sec: 'D', do: 'Melden Sie die Ehe zu Hause', why: 'Fragen Sie die Behörde in Ihrem Land, wie und wann das geht.' },
    ],
  },
  ja: {
    eyebrow: '無料リスト',
    title: 'ラップランドで結婚：外国人カップル向けDVVチェックリスト',
    subtitle: '外国人カップルがフィンランド領ラップランドで結婚する際に必要な書類とステップをすべて網羅した1ページのチェックリスト。印刷するか、旅行用フォルダにPDFで保存できます。',
    printBtn: '印刷またはPDFで保存',
    intro: '婚姻障害の調査は、余裕をもって申請してください。申請できるのは、早くても結婚式の4か月前からです。外国の書類がある場合、手続きには現在およそ5週間かかります。',
    sectionA: 'A. 3〜4か月前',
    sectionB: 'B. 1〜2か月前',
    sectionC: 'C · 挙式の週',
    sectionD: 'D · 挙式の後',
    printNote: 'このページはA4印刷向けに最適化されています。印刷を押すか、PDFで保存してください。',
    footerNote: 'LaplandVibesネットワークの一部 · info@laplandvibes.com · 2026年更新',
    items: [
      { sec: 'A', do: 'DVVに婚姻障害の調査を申請する', why: 'これがないとフィンランドでは結婚できません。無料です。', link: DVV_LINK },
      { sec: 'A', do: '母国で婚姻状況の証明書を取る', why: 'DVVには原本が必要です。認証と翻訳が必要かどうかは国によって違うので、確認してください。' },
      { sec: 'A', do: '会場かウェディングプランナーを予約する', why: '司式者と証人の手配を手伝ってもらえるか、あわせて聞いてください。' },
      { sec: 'B', do: '書類をDVVに送る', why: '外国からの書類がある場合、手続きには約5週間かかります。もっと長くかかることもあります。' },
      { sec: 'B', do: '司式者と言語を確認する', why: 'DVVの挙式はフィンランド語、スウェーデン語、英語で行われます。ほかの言語の場合は通訳が必要です。' },
      { sec: 'B', do: '証人2名を決める', why: '15歳以上で、挙式の言語がわかる人でなければなりません。フィンランド人でなくてもかまいません。身分証明書を持ってきてもらってください。' },
      { sec: 'C', do: 'ゲストの送迎と部屋を確認する', why: '冬は厳しい寒さになることがあるので、誰も外で待たせないようにしてください。' },
      { sec: 'C', do: '時間を確認し、パスポートを持っていく', why: '挙式には有効なパスポートか身分証明書が必要です。雪のチャペルの中は0〜−5℃です。' },
      { sec: 'D', do: '英語の婚姻証明書を注文する', why: '母国で結婚を届け出るときに必要です。DVVの紙の証明書は25〜85ユーロです。' },
      { sec: 'D', do: 'アポスティーユが必要か確認する', why: '書類が正式なものだと証明するスタンプです。EUの国ではたいてい必要ありません。DVVのアポスティーユは38ユーロです。' },
      { sec: 'D', do: '母国で結婚を届け出る', why: '届け出の方法と時期は、母国の役所に確認してください。' },
    ],
  },
  es: {
    eyebrow: 'Lista gratuita',
    title: 'Casarse en Laponia: lista de verificación DVV para parejas extranjeras',
    subtitle: 'Una lista de una página con todos los documentos y pasos necesarios cuando una pareja extranjera quiere casarse en la Laponia finlandesa. Imprima o guarde como PDF para su carpeta de viaje.',
    printBtn: 'Imprimir o guardar como PDF',
    intro: 'Soliciten el examen de impedimentos con tiempo. Se puede pedir como muy pronto cuatro meses antes de la boda. Con documentos extranjeros, la tramitación tarda ahora unas cinco semanas.',
    sectionA: 'A. 3–4 meses antes',
    sectionB: 'B. 1–2 meses antes',
    sectionC: 'C · La semana de la boda',
    sectionD: 'D · Después de la boda',
    printNote: 'Esta página está optimizada para impresión en A4. Pulse Imprimir o guárdela como PDF.',
    footerNote: 'Parte de la red LaplandVibes · info@laplandvibes.com · Actualizado 2026',
    items: [
      { sec: 'A', do: 'Soliciten el examen de impedimentos al DVV', why: 'Sin él no pueden casarse en Finlandia. Es gratuito.', link: DVV_LINK },
      { sec: 'A', do: 'Consigan en su país un certificado de estado civil', why: 'El DVV necesita el original. Pregunten si hay que legalizarlo y traducirlo, porque depende del país.' },
      { sec: 'A', do: 'Reserven un lugar o un organizador de bodas', why: 'Pregunten al mismo tiempo si les ayudan con el oficiante y los testigos.' },
      { sec: 'B', do: 'Envíen los documentos al DVV', why: 'La tramitación tarda unas cinco semanas cuando los documentos vienen del extranjero. A veces más.' },
      { sec: 'B', do: 'Confirmen el oficiante y el idioma', why: 'El DVV celebra bodas en finés, sueco e inglés. Para otro idioma necesitan un intérprete.' },
      { sec: 'B', do: 'Busquen dos testigos', why: 'Deben tener al menos 15 años y entender el idioma de la ceremonia. No hace falta que sean finlandeses. Pídanles que lleven un documento de identidad.' },
      { sec: 'C', do: 'Revisen el transporte y las habitaciones de los invitados', why: 'En invierno puede hacer mucho frío, así que nadie debe quedarse esperando fuera.' },
      { sec: 'C', do: 'Confirmen la hora y lleven los pasaportes', why: 'En la ceremonia necesitan un pasaporte o documento de identidad en vigor. En la capilla de nieve la temperatura es de 0 a −5 °C.' },
      { sec: 'D', do: 'Pidan un certificado de matrimonio en inglés', why: 'Lo necesitan para registrar el matrimonio en su país. Un certificado en papel del DVV cuesta entre 25 y 85 €.' },
      { sec: 'D', do: 'Pregunten si necesitan una apostilla', why: 'Es un sello que certifica que el documento es válido. En los países de la UE no suele hacer falta. La apostilla del DVV cuesta 38 €.' },
      { sec: 'D', do: 'Registren el matrimonio en su país', why: 'Pregunten a las autoridades de su país cómo y cuándo se hace.' },
    ],
  },
  'pt-BR': {
    eyebrow: 'Lista gratuita',
    title: 'Casar na Lapônia: checklist do DVV para casais estrangeiros',
    subtitle: 'Uma checklist de uma página com todos os documentos e etapas necessários quando um casal estrangeiro quer se casar na Lapônia finlandesa. Imprima ou salve como PDF para sua pasta de viagem.',
    printBtn: 'Imprimir ou salvar como PDF',
    intro: 'Peçam o exame de impedimentos com antecedência. O pedido pode ser feito no máximo quatro meses antes do casamento. Com documentos estrangeiros, o processo leva agora cerca de cinco semanas.',
    sectionA: 'A. 3–4 meses antes',
    sectionB: 'B. 1–2 meses antes',
    sectionC: 'C · A semana do casamento',
    sectionD: 'D · Depois do casamento',
    printNote: 'Esta página é otimizada para impressão em A4. Clique em Imprimir ou salve como PDF.',
    footerNote: 'Parte da rede LaplandVibes · info@laplandvibes.com · Atualizado 2026',
    items: [
      { sec: 'A', do: 'Peçam o exame de impedimentos ao DVV', why: 'Sem ele vocês não podem se casar na Finlândia. É gratuito.', link: DVV_LINK },
      { sec: 'A', do: 'Consigam no seu país uma certidão de estado civil', why: 'O DVV precisa do original. Perguntem se é preciso legalizar e traduzir, porque isso depende do país.' },
      { sec: 'A', do: 'Reservem um local ou um organizador de casamentos', why: 'Perguntem também se eles ajudam com o celebrante e as testemunhas.' },
      { sec: 'B', do: 'Enviem os documentos ao DVV', why: 'O processo leva cerca de cinco semanas quando os documentos vêm do exterior. Às vezes mais.' },
      { sec: 'B', do: 'Confirmem o celebrante e o idioma', why: 'O DVV celebra casamentos em finlandês, sueco e inglês. Para outro idioma, vocês precisam de um intérprete.' },
      { sec: 'B', do: 'Combinem com duas testemunhas', why: 'Elas precisam ter pelo menos 15 anos e entender o idioma da cerimônia. Não precisam ser finlandesas. Peçam que levem um documento de identidade.' },
      { sec: 'C', do: 'Confiram o transporte e os quartos dos convidados', why: 'No inverno pode fazer muito frio, então ninguém deve ficar esperando do lado de fora.' },
      { sec: 'C', do: 'Confirmem o horário e levem os passaportes', why: 'Na cerimônia vocês precisam de passaporte ou documento de identidade válido. Na capela de neve faz de 0 a −5 °C.' },
      { sec: 'D', do: 'Peçam uma certidão de casamento em inglês', why: 'Vocês precisam dela para registrar o casamento no seu país. Uma certidão em papel do DVV custa de € 25 a € 85.' },
      { sec: 'D', do: 'Perguntem se vocês precisam de apostila', why: 'É um carimbo que atesta a validade do documento. Nos países da UE geralmente não é necessário. A apostila do DVV custa € 38.' },
      { sec: 'D', do: 'Registrem o casamento no seu país', why: 'Perguntem às autoridades do seu país como e quando fazer isso.' },
    ],
  },
  'zh-CN': {
    eyebrow: '免费清单',
    title: '在拉普兰结婚，外国情侣 DVV 清单',
    subtitle: '一页清单，涵盖外国情侣在芬兰拉普兰结婚所需的所有文件和步骤。可打印或保存为 PDF 放入旅行资料夹。',
    printBtn: '打印或保存为 PDF',
    intro: '请尽早申请婚姻障碍审查。最早可在婚礼前四个月申请。如果有外国文件，目前办理大约需要五周。',
    sectionA: 'A. 提前3–4个月',
    sectionB: 'B. 提前1–2个月',
    sectionC: 'C · 婚礼当周',
    sectionD: 'D · 婚礼之后',
    printNote: '本页面已针对 A4 打印进行优化。点击打印或保存为 PDF。',
    footerNote: 'LaplandVibes 网络的一部分 · info@laplandvibes.com · 2026 年更新',
    items: [
      { sec: 'A', do: '向DVV申请婚姻障碍审查', why: '没有它，你们不能在芬兰结婚。审查免费。', link: DVV_LINK },
      { sec: 'A', do: '在本国办理婚姻状况证明', why: 'DVV需要原件。是否需要认证和翻译因国家而异，请先询问。' },
      { sec: 'A', do: '预订场地或婚礼策划师', why: '同时问一问，他们能否帮忙安排证婚人和见证人。' },
      { sec: 'B', do: '把文件寄给DVV', why: '有文件来自国外时，办理大约需要五周。有时更久。' },
      { sec: 'B', do: '确认证婚人和语言', why: 'DVV用芬兰语、瑞典语和英语主持仪式。使用其他语言时，你们需要一名口译员。' },
      { sec: 'B', do: '约好两名见证人', why: '他们必须年满15岁，并且听得懂仪式使用的语言。不必是芬兰人。请他们带上身份证件。' },
      { sec: 'C', do: '确认宾客的交通和房间', why: '冬天可能非常寒冷，不要让任何人在室外等候。' },
      { sec: 'C', do: '确认时间，带上护照', why: '仪式上需要有效的护照或身份证。雪教堂里的温度是0至−5 °C。' },
      { sec: 'D', do: '订一份英文结婚证明', why: '在本国登记婚姻时需要它。DVV的纸质证明价格为25–85欧元。' },
      { sec: 'D', do: '问清是否需要海牙认证', why: '这是证明文件有效的印章。在欧盟国家一般不需要。DVV的海牙认证价格为38欧元。' },
      { sec: 'D', do: '在本国登记婚姻', why: '请向本国主管部门询问怎样办理、何时办理。' },
    ],
  },
  ko: {
    eyebrow: '무료 목록',
    title: '라플란드에서 결혼하기: 외국인 커플을 위한 DVV 체크리스트',
    subtitle: '외국인 커플이 핀란드 라플란드에서 결혼할 때 필요한 모든 서류와 단계를 담은 한 장짜리 체크리스트. 인쇄하거나 여행 폴더에 PDF으로 저장하세요.',
    printBtn: '인쇄 또는 PDF으로 저장',
    intro: '혼인 장애 심사는 여유 있게 신청하세요. 빨라야 결혼식 4개월 전부터 신청할 수 있습니다. 외국 서류가 있으면 처리에 지금 약 5주가 걸립니다.',
    sectionA: 'A. 3~4개월 전',
    sectionB: 'B. 1~2개월 전',
    sectionC: 'C · 결혼식 주간',
    sectionD: 'D · 결혼식 후',
    printNote: '이 페이지는 A4 인쇄에 최적화되어 있습니다. 인쇄를 누르거나 PDF으로 저장하세요.',
    footerNote: 'LaplandVibes 네트워크의 일부 · info@laplandvibes.com · 2026년 업데이트',
    items: [
      { sec: 'A', do: 'DVV에 혼인 장애 심사를 신청하세요', why: '이것이 없으면 핀란드에서 결혼할 수 없습니다. 무료입니다.', link: DVV_LINK },
      { sec: 'A', do: '본국에서 혼인 상태 증명서를 받으세요', why: 'DVV에는 원본이 필요합니다. 인증과 번역이 필요한지는 나라마다 다르니 물어보세요.' },
      { sec: 'A', do: '장소나 웨딩 플래너를 예약하세요', why: '주례와 증인을 구하는 일도 도와주는지 함께 물어보세요.' },
      { sec: 'B', do: '서류를 DVV에 보내세요', why: '외국에서 오는 서류가 있으면 처리에 약 5주가 걸립니다. 더 걸릴 때도 있습니다.' },
      { sec: 'B', do: '주례와 언어를 확인하세요', why: 'DVV는 핀란드어, 스웨덴어, 영어로 결혼식을 진행합니다. 다른 언어로 하려면 통역사가 필요합니다.' },
      { sec: 'B', do: '증인 두 명을 정하세요', why: '15세 이상이고 결혼식 언어를 이해해야 합니다. 핀란드 사람이 아니어도 됩니다. 신분증을 가져오도록 부탁하세요.' },
      { sec: 'C', do: '하객의 교통편과 객실을 확인하세요', why: '겨울에는 매우 추울 수 있으니 아무도 밖에서 기다리게 해서는 안 됩니다.' },
      { sec: 'C', do: '시간을 확인하고 여권을 챙기세요', why: '결혼식에는 유효한 여권이나 신분증이 필요합니다. 눈 예배당 안은 0~−5°C입니다.' },
      { sec: 'D', do: '영문 혼인 증명서를 신청하세요', why: '본국에 혼인을 신고할 때 필요합니다. DVV의 종이 증명서는 25~85유로입니다.' },
      { sec: 'D', do: '아포스티유가 필요한지 물어보세요', why: '서류가 공식 문서임을 증명하는 도장입니다. EU 국가에서는 대개 필요 없습니다. DVV의 아포스티유는 38유로입니다.' },
      { sec: 'D', do: '본국에 혼인을 신고하세요', why: '방법과 시기는 본국의 관청에 물어보세요.' },
    ],
  },
  fr: {
    eyebrow: 'Liste gratuite',
    title: 'Se marier en Laponie : checklist DVV pour les couples étrangers',
    subtitle: 'Une checklist d’une page couvrant tous les documents et étapes nécessaires lorsqu’un couple étranger souhaite se marier en Laponie finlandaise. Imprimez-la ou enregistrez-la en PDF pour votre dossier de voyage.',
    printBtn: 'Imprimer ou enregistrer en PDF',
    intro: 'Demandez l’examen des empêchements bien à l’avance. La demande se fait au plus tôt quatre mois avant le mariage. Avec des documents étrangers, le traitement prend actuellement environ cinq semaines.',
    sectionA: 'A. 3 à 4 mois avant',
    sectionB: 'B. 1 à 2 mois avant',
    sectionC: 'C · La semaine du mariage',
    sectionD: 'D · Après le mariage',
    printNote: 'Cette page est optimisée pour l’impression A4. Cliquez sur Imprimer ou enregistrez-la en PDF.',
    footerNote: 'Membre du réseau LaplandVibes · info@laplandvibes.com · Mis à jour en 2026',
    items: [
      { sec: 'A', do: 'Demandez l’examen des empêchements au DVV', why: 'Sans lui, vous ne pouvez pas vous marier en Finlande. Il est gratuit.', link: DVV_LINK },
      { sec: 'A', do: 'Procurez-vous un certificat d’état civil dans votre pays', why: 'Le DVV a besoin de l’original. Demandez s’il doit être légalisé et traduit, car cela dépend du pays.' },
      { sec: 'A', do: 'Réservez un lieu ou un organisateur de mariage', why: 'Demandez en même temps s’ils peuvent vous aider pour l’officiant et les témoins.' },
      { sec: 'B', do: 'Envoyez les documents au DVV', why: 'Le traitement prend environ cinq semaines quand des documents viennent de l’étranger. Parfois plus.' },
      { sec: 'B', do: 'Confirmez l’officiant et la langue', why: 'Le DVV célèbre les mariages en finnois, en suédois et en anglais. Pour une autre langue, il vous faut un interprète.' },
      { sec: 'B', do: 'Trouvez deux témoins', why: 'Ils doivent avoir au moins 15 ans et comprendre la langue de la cérémonie. Ils n’ont pas besoin d’être finlandais. Demandez-leur d’apporter une pièce d’identité.' },
      { sec: 'C', do: 'Vérifiez les trajets et les chambres des invités', why: 'Il peut faire très froid en hiver, personne ne doit donc attendre dehors.' },
      { sec: 'C', do: 'Confirmez l’heure et prenez vos passeports', why: 'Pour la cérémonie, il vous faut un passeport ou une carte d’identité en cours de validité. Dans la chapelle de neige, il fait entre 0 et −5 °C.' },
      { sec: 'D', do: 'Commandez un certificat de mariage en anglais', why: 'Vous en aurez besoin pour déclarer le mariage dans votre pays. Un certificat papier du DVV coûte de 25 à 85 €.' },
      { sec: 'D', do: 'Demandez s’il vous faut une apostille', why: 'C’est un cachet qui certifie le document. Dans les pays de l’UE, il n’est en général pas nécessaire. L’apostille du DVV coûte 38 €.' },
      { sec: 'D', do: 'Déclarez le mariage dans votre pays', why: 'Demandez aux autorités de votre pays comment et quand le faire.' },
    ],
  },
  it: {
    eyebrow: 'Lista gratuita',
    title: 'Sposarsi in Lapponia: checklist DVV per coppie straniere',
    subtitle: 'Una checklist di una pagina con tutti i documenti e i passaggi necessari quando una coppia straniera vuole sposarsi nella Lapponia finlandese. La stampi o la salvi in PDF per la Sua cartella di viaggio.',
    printBtn: 'Stampi o salvi in PDF',
    intro: 'Richiedete per tempo l’esame degli impedimenti. Si può chiedere al massimo quattro mesi prima delle nozze. Con documenti esteri la pratica richiede ora circa cinque settimane.',
    sectionA: 'A. 3–4 mesi prima',
    sectionB: 'B. 1–2 mesi prima',
    sectionC: 'C · La settimana del matrimonio',
    sectionD: 'D · Dopo il matrimonio',
    printNote: 'Questa pagina è ottimizzata per la stampa in A4. Prema Stampa oppure salvi la pagina in PDF.',
    footerNote: 'Parte della rete LaplandVibes · info@laplandvibes.com · Aggiornato 2026',
    items: [
      { sec: 'A', do: 'Richiedete al DVV l’esame degli impedimenti', why: 'Senza non potete sposarvi in Finlandia. È gratuito.', link: DVV_LINK },
      { sec: 'A', do: 'Procuratevi nel vostro Paese un certificato di stato civile', why: 'Al DVV serve l’originale. Chiedete se va legalizzato e tradotto, perché dipende dal Paese.' },
      { sec: 'A', do: 'Prenotate un luogo o un organizzatore di matrimoni', why: 'Chiedete anche se vi aiutano con il celebrante e i testimoni.' },
      { sec: 'B', do: 'Inviate i documenti al DVV', why: 'La pratica richiede circa cinque settimane quando i documenti arrivano dall’estero. A volte di più.' },
      { sec: 'B', do: 'Confermate il celebrante e la lingua', why: 'Il DVV celebra in finlandese, svedese e inglese. Per un’altra lingua vi serve un interprete.' },
      { sec: 'B', do: 'Trovate due testimoni', why: 'Devono avere almeno 15 anni e capire la lingua della cerimonia. Non devono essere finlandesi. Chiedete loro di portare un documento d’identità.' },
      { sec: 'C', do: 'Controllate i trasporti e le camere degli invitati', why: 'In inverno può fare molto freddo, quindi nessuno deve restare fuori ad aspettare.' },
      { sec: 'C', do: 'Confermate l’orario e portate i passaporti', why: 'Alla cerimonia vi serve un passaporto o una carta d’identità validi. Nella cappella di neve ci sono da 0 a −5 °C.' },
      { sec: 'D', do: 'Ordinate un certificato di matrimonio in inglese', why: 'Vi serve per registrare il matrimonio nel vostro Paese. Un certificato cartaceo del DVV costa 25–85 €.' },
      { sec: 'D', do: 'Chiedete se vi serve un’apostille', why: 'È un timbro che attesta la validità del documento. Nei Paesi dell’UE di solito non serve. L’apostille del DVV costa 38 €.' },
      { sec: 'D', do: 'Registrate il matrimonio nel vostro Paese', why: 'Chiedete alle autorità del vostro Paese come e quando farlo.' },
    ],
  },
  nl: {
    eyebrow: 'Gratis checklist',
    title: 'Trouwen in Lapland: DVV-checklist voor buitenlandse stellen',
    subtitle: 'Een checklist van één pagina met elk document en elke stap die nodig is wanneer een buitenlands stel in Fins Lapland wil trouwen. Print of bewaar als pdf voor uw reismap.',
    printBtn: 'Printen of opslaan als pdf',
    intro: 'Vraag het onderzoek naar huwelijksbeletselen op tijd aan. Dat kan op zijn vroegst vier maanden voor de bruiloft. Met buitenlandse papieren duurt de behandeling nu ongeveer vijf weken.',
    sectionA: 'A. 3–4 maanden vooraf',
    sectionB: 'B. 1–2 maanden vooraf',
    sectionC: 'C · De trouwweek',
    sectionD: 'D · Na de bruiloft',
    printNote: 'Deze pagina is geoptimaliseerd voor A4-print. Klik op Printen of bewaar als pdf.',
    footerNote: 'Onderdeel van het LaplandVibes-netwerk · info@laplandvibes.com · Bijgewerkt 2026',
    items: [
      { sec: 'A', do: 'Vraag het onderzoek naar huwelijksbeletselen aan bij het DVV', why: 'Zonder dat onderzoek kunt u niet trouwen in Finland. Het is gratis.', link: DVV_LINK },
      { sec: 'A', do: 'Regel in uw thuisland een verklaring van burgerlijke staat', why: 'Het DVV heeft het origineel nodig. Vraag of het gelegaliseerd en vertaald moet worden, want dat hangt van het land af.' },
      { sec: 'A', do: 'Boek een locatie of een weddingplanner', why: 'Vraag meteen of ze kunnen helpen met de ambtenaar en getuigen.' },
      { sec: 'B', do: 'Stuur de papieren naar het DVV', why: 'De behandeling duurt ongeveer vijf weken als er papieren uit het buitenland komen. Soms langer.' },
      { sec: 'B', do: 'Bevestig de ambtenaar en de taal', why: 'Het DVV trouwt in het Fins, Zweeds en Engels. Voor een andere taal hebt u een tolk nodig.' },
      { sec: 'B', do: 'Regel twee getuigen', why: 'Ze moeten minstens 15 jaar zijn en de taal van de plechtigheid begrijpen. Ze hoeven niet Fins te zijn. Vraag hun een identiteitsbewijs mee te nemen.' },
      { sec: 'C', do: 'Controleer het vervoer en de kamers van uw gasten', why: 'In de winter kan het heel koud zijn, dus niemand mag buiten hoeven wachten.' },
      { sec: 'C', do: 'Bevestig de tijd en neem uw paspoorten mee', why: 'Bij de plechtigheid hebt u een geldig paspoort of een geldige identiteitskaart nodig. In de sneeuwkapel is het 0 tot −5 °C.' },
      { sec: 'D', do: 'Bestel een huwelijksakte in het Engels', why: 'U hebt die nodig om het huwelijk in uw thuisland te registreren. Een papieren akte van het DVV kost € 25–85.' },
      { sec: 'D', do: 'Vraag of u een apostille nodig hebt', why: 'Dat is een stempel die aantoont dat het document geldig is. In EU-landen is die meestal niet nodig. Een apostille van het DVV kost € 38.' },
      { sec: 'D', do: 'Registreer het huwelijk in uw thuisland', why: 'Vraag de autoriteiten in uw land hoe en wanneer dat moet.' },
    ],
  }, sv: {
    eyebrow: 'Gratis checklista',
    title: 'Marrying in Lapland: DVV checklist for foreign couples',
    subtitle: 'A one-page checklist covering every document and step required when a foreign couple wants to marry in Finnish Lapland. Print or save as PDF for your travel folder.',
    printBtn: 'Print or save as PDF',
    intro: 'Begär hindersprövning i god tid. Den kan begäras tidigast fyra månader före bröllopet. När det finns utländska papper tar handläggningen nu ungefär fem veckor.',
    sectionA: 'A. 3–4 månader före',
    sectionB: 'B. 1–2 månader före',
    sectionC: 'C · The wedding week',
    sectionD: 'D · After the wedding',
    printNote: 'This page is optimised for A4 print. Hit Print or save as PDF.',
    footerNote: 'Part of the LaplandVibes network · info@laplandvibes.com · Updated 2026',
    items: [
      { sec: 'A', do: 'Begär hindersprövning från DVV', why: 'Utan den kan ni inte gifta er i Finland. Den är gratis.', link: DVV_LINK },
      { sec: 'A', do: 'Skaffa ett intyg om civilstånd från hemlandet', why: 'DVV behöver originalet. Fråga om det måste legaliseras och översättas, för det beror på landet.' },
      { sec: 'A', do: 'Boka plats eller bröllopsplanerare', why: 'Fråga samtidigt om de kan hjälpa till med vigselförrättare och vittnen.' },
      { sec: 'B', do: 'Skicka papperen till DVV', why: 'Handläggningen tar ungefär fem veckor när papperen kommer från utlandet. Ibland längre.' },
      { sec: 'B', do: 'Bekräfta vigselförrättaren och språket', why: 'DVV viger på finska, svenska och engelska. På andra språk behöver ni en tolk.' },
      { sec: 'B', do: 'Kom överens med två vittnen', why: 'De måste vara minst 15 år och förstå språket vid vigseln. De behöver inte vara finländare. Be dem ta med legitimation.' },
      { sec: 'C', do: 'Kontrollera gästernas resor och rum', why: 'På vintern kan det vara mycket kallt, så ingen får bli stående och vänta utomhus.' },
      { sec: 'C', do: 'Bekräfta tiden och ta med passen', why: 'Vid vigseln behöver ni ett giltigt pass eller identitetskort. I snökapellet är det mellan 0 och −5 °C.' },
      { sec: 'D', do: 'Beställ ett vigselintyg på engelska', why: 'Ni behöver det när ni anmäler äktenskapet i hemlandet. Ett pappersintyg från DVV kostar 25–85 €.' },
      { sec: 'D', do: 'Fråga om ni behöver en apostille', why: 'Det är en stämpel som bekräftar handlingen. I EU-länder behövs den oftast inte. En apostille från DVV kostar 38 €.' },
      { sec: 'D', do: 'Anmäl äktenskapet i hemlandet', why: 'Fråga myndigheten i ert eget land hur och när det görs.' },
    ],
  },
};

export default function Checklist() {
  const { lang, localePath } = useLang();

  // Inject print CSS once on mount
  useEffect(() => {
    const id = 'checklist-print-style';
    if (!document.getElementById(id)) {
      const style = document.createElement('style');
      style.id = id;
      style.textContent = `
        @media print {
          html, body { background: white !important; color: #0F172A !important; }
          header, footer, nav, [data-print-hide] { display: none !important; }
          main { padding: 0 !important; }
          .checklist-print {
            background: white !important;
            color: #0F172A !important;
            box-shadow: none !important;
            border: none !important;
            padding: 0 !important;
            max-width: 100% !important;
          }
          .checklist-print h1, .checklist-print h2, .checklist-print h3 {
            color: #0F172A !important;
            page-break-after: avoid;
          }
          .checklist-print p, .checklist-print li, .checklist-print td {
            color: #1F2937 !important;
          }
          .checklist-print .step {
            page-break-inside: avoid;
            border-top: 1px solid #E2E8F0 !important;
            background: white !important;
          }
          .checklist-print a { color: #0F172A !important; text-decoration: underline; }
          .checklist-print .step-num {
            background: #FCE7F3 !important;
            color: #BE185D !important;
            border: 1px solid #F9A8D4 !important;
          }
          @page { margin: 18mm 14mm; }
        }
      `;
      document.head.appendChild(style);
    }
  }, []);

  const print = () => window.print();

  const t = pickLocalized(CONTENT, lang);

  const sections: Array<{ key: 'A' | 'B' | 'C' | 'D'; title: string }> = [
    { key: 'A', title: t.sectionA },
    { key: 'B', title: t.sectionB },
    { key: 'C', title: t.sectionC },
    { key: 'D', title: t.sectionD },
  ];

  return (
    <>
      <SEO title={STATIC_META['/checklist/dvv-foreign-couples'][lang].title} description={STATIC_META['/checklist/dvv-foreign-couples'][lang].description} path="/checklist/dvv-foreign-couples" />

      <ChecklistGate>
      <div className="checklist-print bg-white text-night max-w-4xl mx-auto px-5 sm:px-10 py-12 sm:py-16">
        {/* Print toolbar (hidden in print) */}
        <div className="flex flex-wrap items-center gap-3 mb-8" data-print-hide>
          <button
            onClick={print}
            className="inline-flex items-center gap-2 bg-rose hover:bg-pink text-white font-semibold px-5 py-2.5 rounded-full text-sm transition-colors"
          >
            <Printer className="w-4 h-4" />
            {t.printBtn}
          </button>
          <p className="text-xs text-gray-500">{t.printNote}</p>
        </div>

        {/* Header */}
        <p className="uppercase tracking-[0.3em] text-[11px] sm:text-xs text-aurora-pink font-semibold mb-2">
          {t.eyebrow}
        </p>
        <h1 className="font-heading text-3xl sm:text-4xl text-night mb-3 leading-tight tracking-wide">
          {t.title}
        </h1>
        <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-8">{t.subtitle}</p>

        <div className="bg-pink/5 border-l-4 border-rose px-5 py-4 rounded-r-lg mb-10">
          <p className="text-[15px] text-gray-800 leading-relaxed">{t.intro}</p>
        </div>

        {/* Sections */}
        {sections.map((sec) => {
          const items = t.items.filter((it) => it.sec === sec.key);
          return (
            <section key={sec.key} className="mb-10">
              <h2 className="font-heading text-2xl text-night mb-4 tracking-wide border-b border-gray-200 pb-2">
                {sec.title}
              </h2>
              <ul className="space-y-4">
                {items.map((it, i) => (
                  <li key={i} className="step flex gap-4 pt-2">
                    <span className="step-num shrink-0 w-7 h-7 rounded-full bg-rose/15 text-rose font-bold text-sm flex items-center justify-center mt-0.5">
                      ☐
                    </span>
                    <div className="flex-1">
                      <p className="text-base sm:text-[17px] font-semibold text-night mb-1.5 leading-snug">{it.do}</p>
                      <p className="text-sm text-gray-700 leading-relaxed">{it.why}</p>
                      {it.link && (
                        <a
                          href={it.link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-aurora-pink hover:underline mt-1.5 inline-block"
                        >
                          {it.link.label} →
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}

        {/* Footer */}
        <div className="border-t border-gray-200 pt-6 mt-10 text-xs text-gray-500 leading-relaxed">
          <p className="font-semibold text-night mb-1">LaplandWeddings.online</p>
          <p>{t.footerNote}</p>
        </div>

        {/* Back-to-site CTA (hidden in print) */}
        <div className="mt-10 pt-8 border-t border-gray-200 text-center" data-print-hide>
          <a
            href={localePath('/')}
            className="inline-flex items-center px-6 py-3 bg-night text-white font-semibold rounded-full hover:bg-night-light transition-colors"
          >
            ← LaplandWeddings.online
          </a>
        </div>
      </div>
      </ChecklistGate>
    </>
  );
}
