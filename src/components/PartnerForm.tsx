import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useLang } from '../i18n/LangContext';
import { pickLocalized, type Localized } from '../data/localized';
import { lomakeTeksti, onSahkoposti } from '../data/lomakeTekstit';
import { Kentta, kuvaus } from './Kentta';
import { Nuoli } from './evOsat';

/**
 * [LV-FUNNEL 2026-08-21] Lomakesuppilon eventit Umamiin, paikallinen apuri. Ei saa koskaan rikkoa lomaketta.
 */
function track(event: string, data?: Record<string, unknown>) {
  try {
    (window as unknown as { umami?: { track: (e: string, d?: unknown) => void } }).umami?.track(event, data);
  } catch { /* ignore */ }
}

/**
 * Yrityksen hakemus verkostoon 12 kielellä. Lähtee osoitteeseen /api/partner, josta se tulee osoitteeseen info@laplandvibes.com.
 * Ansa "lp_hpot" pysyy piilossa: robotti täyttää sen, ja palvelin hylkää viestin.
 */

const SERVICE_KEYS = [
  'fullPlanning', 'venue', 'ceremony', 'catering',
  'photography', 'accommodation', 'transfers', 'decor',
] as const;
type ServiceKey = (typeof SERVICE_KEYS)[number];

const SERVICE_LABELS: Record<ServiceKey, Localized<string>> = {
  fullPlanning: {
    en: 'Full planning',
    fi: 'Häiden koko suunnittelu',
    de: 'Komplette Planung',
    ja: '結婚式全体の計画',
    es: 'Planificación completa',
    'pt-BR': 'Planejamento completo',
    'zh-CN': '全程策划',
    ko: '결혼식 전체 기획',
    fr: 'Organisation complète',
    it: 'Organizzazione completa',
    nl: 'Volledige planning', sv: 'Hela planeringen',
  },
  venue: {
    en: 'Venues',
    fi: 'Hääpaikat',
    de: 'Locations',
    ja: '会場',
    es: 'Lugares',
    'pt-BR': 'Locais',
    'zh-CN': '婚礼场地',
    ko: '웨딩 장소',
    fr: 'Lieux',
    it: 'Location',
    nl: 'Locaties', sv: 'Bröllopsplatser',
  },
  ceremony: {
    en: 'Ceremony and officiant',
    fi: 'Vihkiminen ja vihkijä',
    de: 'Trauung und Standesbeamte',
    ja: '挙式と司式者',
    es: 'Ceremonia y oficiante',
    'pt-BR': 'Cerimônia e celebrante',
    'zh-CN': '仪式与证婚人',
    ko: '예식과 주례',
    fr: 'Cérémonie et officiant',
    it: 'Cerimonia e celebrante',
    nl: 'Plechtigheid en ambtenaar', sv: 'Vigsel och vigselförrättare',
  },
  catering: {
    en: 'Catering and drinks',
    fi: 'Ruoka ja juoma',
    de: 'Catering und Getränke',
    ja: 'ケータリングとドリンク',
    es: 'Catering y bebidas',
    'pt-BR': 'Buffet e bebidas',
    'zh-CN': '餐饮与饮品',
    ko: '케이터링과 음료',
    fr: 'Traiteur et boissons',
    it: 'Catering e bevande',
    nl: 'Catering en drankjes', sv: 'Catering och dryck',
  },
  photography: {
    en: 'Photography and video',
    fi: 'Valokuvaus ja video',
    de: 'Fotografie und Video',
    ja: '写真と動画',
    es: 'Fotografía y vídeo',
    'pt-BR': 'Fotografia e vídeo',
    'zh-CN': '摄影与摄像',
    ko: '사진과 영상',
    fr: 'Photo et vidéo',
    it: 'Fotografia e video',
    nl: 'Fotografie en video', sv: 'Foto och video',
  },
  accommodation: {
    en: 'Accommodation',
    fi: 'Majoitus',
    de: 'Unterkunft',
    ja: '宿泊',
    es: 'Alojamiento',
    'pt-BR': 'Hospedagem',
    'zh-CN': '住宿',
    ko: '숙박',
    fr: 'Hébergement',
    it: 'Alloggio',
    nl: 'Accommodatie', sv: 'Boende',
  },
  transfers: {
    en: 'Transfers',
    fi: 'Kuljetukset',
    de: 'Transfers',
    ja: '送迎',
    es: 'Traslados',
    'pt-BR': 'Traslados',
    'zh-CN': '接送',
    ko: '이동',
    fr: 'Transferts',
    it: 'Trasferimenti',
    nl: 'Vervoer', sv: 'Transporter',
  },
  decor: {
    en: 'Decorations and flowers',
    fi: 'Koristelu ja kukat',
    de: 'Dekoration und Blumen',
    ja: '装飾と花',
    es: 'Decoración y flores',
    'pt-BR': 'Decoração e flores',
    'zh-CN': '布置与花艺',
    ko: '장식과 꽃',
    fr: 'Décoration et fleurs',
    it: 'Allestimenti e fiori',
    nl: 'Decoratie en bloemen', sv: 'Dekor och blommor',
  },
};

type FormKey =
  | 'businessName' | 'contactName' | 'email' | 'phone' | 'phoneHelp'
  | 'regions' | 'regionsPlaceholder' | 'website'
  | 'years' | 'yearsPlaceholder'
  | 'servicesLabel' | 'servicesHelp'
  | 'message' | 'messagePlaceholder'
  | 'consent' | 'submit' | 'submitting'
  | 'error' | 'successTitle' | 'successBody';

const T: Record<FormKey, Localized<string>> = {
  businessName: {
    en: 'Business name', fi: 'Yrityksen nimi', de: 'Firmenname', ja: '会社名',
    es: 'Nombre de la empresa', 'pt-BR': 'Nome da empresa', 'zh-CN': '公司名称',
    ko: '회사명', fr: 'Nom de l’entreprise', it: 'Nome dell’azienda', nl: 'Bedrijfsnaam', sv: 'Företagsnamn',
  },
  contactName: {
    en: 'Contact name', fi: 'Yhteyshenkilö', de: 'Ansprechpartner', ja: '担当者名',
    es: 'Persona de contacto', 'pt-BR': 'Pessoa de contato', 'zh-CN': '联系人',
    ko: '담당자명', fr: 'Personne de contact', it: 'Referente', nl: 'Contactpersoon', sv: 'Kontaktperson',
  },
  email: {
    en: 'Email', fi: 'Sähköposti', de: 'E-Mail', ja: 'メール',
    es: 'Correo electrónico', 'pt-BR': 'E-mail', 'zh-CN': '电子邮箱',
    ko: '이메일', fr: 'E-mail', it: 'Email', nl: 'E-mail', sv: 'E-post',
  },
  phone: {
    en: 'Phone', fi: 'Puhelin', de: 'Telefon', ja: '電話',
    es: 'Teléfono', 'pt-BR': 'Telefone', 'zh-CN': '电话',
    ko: '전화', fr: 'Téléphone', it: 'Telefono', nl: 'Telefoon', sv: 'Telefon',
  },
  phoneHelp: {
    en: 'WhatsApp works too.',
    fi: 'Myös WhatsApp käy.',
    de: 'WhatsApp geht auch.',
    ja: 'WhatsAppでもかまいません。',
    es: 'También vale WhatsApp.',
    'pt-BR': 'WhatsApp também serve.',
    'zh-CN': '也可以用WhatsApp。',
    ko: 'WhatsApp도 괜찮습니다.',
    fr: 'WhatsApp convient aussi.',
    it: 'Va bene anche WhatsApp.',
    nl: 'WhatsApp kan ook.', sv: 'Det går också bra med WhatsApp.',
  },
  regions: {
    en: 'Regions you serve in Lapland',
    fi: 'Toiminta-alueet Lapissa',
    de: 'Regionen, die Sie in Lappland bedienen',
    ja: 'ラップランドでの対応エリア',
    es: 'Zonas de Laponia donde trabajan',
    'pt-BR': 'Regiões da Lapônia onde vocês atuam',
    'zh-CN': '您在拉普兰服务的地区',
    ko: '라플란드 내 서비스 지역',
    fr: 'Régions desservies en Laponie',
    it: 'Zone in cui lavorate in Lapponia',
    nl: 'Regio’s die u bedient in Lapland', sv: 'Regioner i Lappland där ni är verksamma',
  },
  regionsPlaceholder: {
    en: 'e.g. Rovaniemi, Levi, Saariselkä',
    fi: 'esim. Rovaniemi, Levi, Saariselkä',
    de: 'z. B. Rovaniemi, Levi, Saariselkä',
    ja: '例：ロヴァニエミ、レヴィ、サーリセルカ',
    es: 'p. ej. Rovaniemi, Levi, Saariselkä',
    'pt-BR': 'ex.: Rovaniemi, Levi, Saariselkä',
    'zh-CN': '例如：罗瓦涅米、莱维、萨利色尔卡',
    ko: '예: 로바니에미, 레비, 사리셀카',
    fr: 'p. ex. Rovaniemi, Levi, Saariselkä',
    it: 'es. Rovaniemi, Levi, Saariselkä',
    nl: 'bijv. Rovaniemi, Levi, Saariselkä', sv: 't.ex. Rovaniemi, Levi, Saariselkä',
  },
  website: {
    en: 'Website or Instagram', fi: 'Verkkosivu tai Instagram', de: 'Website oder Instagram',
    ja: 'ウェブサイトまたはInstagram', es: 'Sitio web o Instagram', 'pt-BR': 'Site ou Instagram',
    'zh-CN': '网站或Instagram', ko: '웹사이트 또는 인스타그램', fr: 'Site web ou Instagram',
    it: 'Sito web o Instagram', nl: 'Website of Instagram', sv: 'Webbplats eller Instagram',
  },
  years: {
    en: 'How long have you run Lapland weddings?',
    fi: 'Kuinka kauan olette järjestäneet häitä Lapissa?',
    de: 'Wie lange organisieren Sie schon Hochzeiten in Lappland?',
    ja: 'ラップランドでのウェディングは何年されていますか？',
    es: '¿Cuánto tiempo llevan organizando bodas en Laponia?',
    'pt-BR': 'Há quanto tempo vocês realizam casamentos na Lapônia?',
    'zh-CN': '您在拉普兰举办婚礼多久了？',
    ko: '라플란드 웨딩을 운영하신 지 얼마나 되셨나요?',
    fr: 'Depuis combien de temps organisez-vous des mariages en Laponie ?',
    it: 'Da quanto tempo organizzate matrimoni in Lapponia?',
    nl: 'Hoe lang organiseert u al bruiloften in Lapland?', sv: 'Hur länge har ni ordnat bröllop i Lappland?',
  },
  yearsPlaceholder: {
    en: 'e.g. 6 years, 40+ weddings',
    fi: 'esim. 6 vuotta, 40+ häitä',
    de: 'z. B. 6 Jahre, 40+ Hochzeiten',
    ja: '例：6年、40件以上の挙式',
    es: 'p. ej. 6 años, más de 40 bodas',
    'pt-BR': 'ex.: 6 anos, mais de 40 casamentos',
    'zh-CN': '例如：6 年，40 多场婚礼',
    ko: '예: 6년, 40건 이상의 웨딩',
    fr: 'p. ex. 6 ans, plus de 40 mariages',
    it: 'es. 6 anni, oltre 40 matrimoni',
    nl: 'bijv. 6 jaar, 40+ bruiloften', sv: 't.ex. 6 år, 40+ bröllop',
  },
  servicesLabel: {
    en: 'What do you deliver yourself or through trusted partners?',
    fi: 'Mitä katatte itse tai luotettujen kumppaneiden kautta?',
    de: 'Was bieten Sie selbst oder über vertrauenswürdige Partner an?',
    ja: '自社または信頼できるパートナーを通じて提供できるものは？',
    es: '¿Qué ofrecen ustedes mismos o a través de socios de confianza?',
    'pt-BR': 'O que vocês oferecem por conta própria ou por meio de parceiros de confiança?',
    'zh-CN': '您自身或通过可信合作伙伴能提供哪些服务？',
    ko: '직접 또는 신뢰할 수 있는 파트너를 통해 제공하는 항목은?',
    fr: 'Que proposez-vous vous-même ou via des partenaires de confiance ?',
    it: 'Che cosa offrite direttamente o tramite partner fidati?',
    nl: 'Wat levert u zelf of via vertrouwde partners?', sv: 'Vad erbjuder ni själva eller via betrodda partner?',
  },
  servicesHelp: {
    en: 'We look for companies that can run the whole wedding, alone or with partners.',
    fi: 'Etsimme yrityksiä, jotka voivat hoitaa koko häät itse tai kumppaneiden kanssa.',
    de: 'Wir suchen Unternehmen, die die ganze Hochzeit übernehmen können, allein oder mit Partnern.',
    ja: '結婚式のすべてを、自社だけで、または提携先と一緒に手がけられる会社を探しています。',
    es: 'Buscamos empresas que puedan encargarse de toda la boda, por su cuenta o con colaboradores.',
    'pt-BR': 'Procuramos empresas que possam cuidar do casamento inteiro, por conta própria ou com parceiros.',
    'zh-CN': '我们在寻找能够独自或与合作伙伴一起承办整场婚礼的公司。',
    ko: '직접 또는 파트너와 함께 결혼식 전체를 맡을 수 있는 업체를 찾습니다.',
    fr: 'Nous cherchons des entreprises capables d’assurer tout le mariage, seules ou avec des partenaires.',
    it: 'Cerchiamo aziende in grado di gestire l’intero matrimonio, da sole o con dei partner.',
    nl: 'We zoeken bedrijven die de hele bruiloft kunnen verzorgen, zelf of met partners.', sv: 'Vi söker företag som kan sköta hela bröllopet, själva eller med samarbetspartner.',
  },
  message: {
    en: 'Tell us briefly about yourselves',
    fi: 'Kertokaa lyhyesti itsestänne',
    de: 'Erzählen Sie kurz von sich',
    ja: '貴社について簡単にご紹介ください',
    es: 'Cuéntennos brevemente quiénes son',
    'pt-BR': 'Contem brevemente quem são vocês',
    'zh-CN': '请简要介绍一下你们',
    ko: '간단히 소개해 주세요',
    fr: 'Présentez-vous brièvement',
    it: 'Parlateci brevemente della vostra attività',
    nl: 'Vertel ons kort over uw bedrijf', sv: 'Berätta kort om er',
  },
  messagePlaceholder: {
    en: 'What kind of weddings you arrange and where',
    fi: 'Millaisia häitä järjestätte ja missä',
    de: 'Welche Hochzeiten Sie ausrichten und wo',
    ja: '手がけている結婚式の種類と場所',
    es: 'Qué tipo de bodas organizan y dónde',
    'pt-BR': 'Que tipo de casamento vocês organizam e onde',
    'zh-CN': '您承办什么样的婚礼，在哪里承办',
    ko: '어떤 결혼식을 어디에서 진행하시는지',
    fr: 'Quels mariages vous organisez, et où',
    it: 'Che tipo di matrimoni organizzate e dove',
    nl: 'Wat voor bruiloften u organiseert en waar', sv: 'Vilka slags bröllop ni ordnar och var',
  },
  consent: {
    en: 'You may contact me about working together. I can withdraw this at any time.',
    fi: 'Saatte ottaa minuun yhteyttä yhteistyöstä. Voin perua luvan milloin vain.',
    de: 'Sie dürfen mich wegen einer Zusammenarbeit kontaktieren. Ich kann diese Einwilligung jederzeit widerrufen.',
    ja: '提携について、私に連絡することに同意します。同意はいつでも取り消せます。',
    es: 'Pueden ponerse en contacto conmigo para hablar de una colaboración. Puedo retirar este permiso en cualquier momento.',
    'pt-BR': 'Vocês podem entrar em contato comigo sobre uma parceria. Posso retirar esta autorização a qualquer momento.',
    'zh-CN': '我同意你们就合作事宜与我联系。我可以随时撤回同意。',
    ko: '협력과 관련해 저에게 연락하는 것에 동의합니다. 이 동의는 언제든 철회할 수 있습니다.',
    fr: 'Vous pouvez me contacter au sujet d’une collaboration. Je peux retirer cet accord à tout moment.',
    it: 'Potete contattarmi per una collaborazione. Posso revocare il consenso in qualsiasi momento.',
    nl: 'U mag contact met mij opnemen over samenwerking. Ik kan mijn toestemming op elk moment intrekken.', sv: 'Ni får kontakta mig om samarbete. Jag kan ta tillbaka mitt samtycke när som helst.',
  },
  submit: {
    en: 'Send application', fi: 'Lähetä hakemus', de: 'Bewerbung senden', ja: '申し込みを送信',
    es: 'Enviar solicitud', 'pt-BR': 'Enviar candidatura', 'zh-CN': '提交申请',
    ko: '신청서 보내기', fr: 'Envoyer la candidature', it: 'Inviate la candidatura', nl: 'Aanmelding versturen', sv: 'Skicka ansökan',
  },
  submitting: {
    en: 'Sending…', fi: 'Lähetetään…', de: 'Wird gesendet…', ja: '送信中…',
    es: 'Enviando…', 'pt-BR': 'Enviando…', 'zh-CN': '发送中…', ko: '전송 중…',
    fr: 'Envoi…', it: 'Invio…', nl: 'Verzenden…', sv: 'Skickar…',
  },
  error: {
    en: 'Submission failed. Try again or email info@laplandvibes.com directly.',
    fi: 'Lähetys ei onnistunut. Yrittäkää uudelleen tai kirjoittakaa osoitteeseen info@laplandvibes.com.',
    de: 'Senden fehlgeschlagen. Versuchen Sie es erneut oder schreiben Sie direkt an info@laplandvibes.com.',
    ja: '送信に失敗しました。もう一度お試しいただくか、info@laplandvibes.com まで直接メールしてください。',
    es: 'No se ha podido enviar. Inténtenlo de nuevo o escriban a info@laplandvibes.com.',
    'pt-BR': 'Não foi possível enviar. Tentem de novo ou escrevam para info@laplandvibes.com.',
    'zh-CN': '提交失败。请重试，或直接发送邮件至 info@laplandvibes.com。',
    ko: '전송에 실패했습니다. 다시 시도하거나 info@laplandvibes.com으로 직접 메일을 보내주세요.',
    fr: 'L’envoi a échoué. Réessayez ou écrivez directement à info@laplandvibes.com.',
    it: 'Invio non riuscito. Riprovate o scrivete direttamente a info@laplandvibes.com.',
    nl: 'Verzenden mislukt. Probeer het opnieuw of mail direct naar info@laplandvibes.com.', sv: 'Det gick inte att skicka. Försök igen eller mejla info@laplandvibes.com direkt.',
  },
  successTitle: {
    en: 'Thank you. Your application is in.',
    fi: 'Kiitos. Hakemuksenne on perillä.',
    de: 'Danke. Ihre Bewerbung ist eingegangen.',
    ja: 'ありがとうございます。お申し込みを受け付けました。',
    es: 'Gracias. Hemos recibido su solicitud.',
    'pt-BR': 'Obrigado. Recebemos a sua candidatura.',
    'zh-CN': '谢谢，我们已收到您的申请。',
    ko: '감사합니다. 신청서가 접수되었습니다.',
    fr: 'Merci. Votre candidature est bien arrivée.',
    it: 'Grazie. Abbiamo ricevuto la vostra candidatura.',
    nl: 'Bedankt. Uw aanmelding is binnen.', sv: 'Tack. Vi har fått er ansökan.',
  },
  successBody: {
    en: 'We read your application and reply within a few days. Your first enquiry is free.',
    fi: 'Luemme hakemuksen ja vastaamme muutamassa päivässä. Ensimmäinen kysely on teille maksuton.',
    de: 'Wir lesen Ihre Bewerbung und antworten innerhalb weniger Tage. Die erste Anfrage ist für Sie kostenlos.',
    ja: 'お申し込みの内容を読み、数日以内にお返事します。最初のお問い合わせは無料でお送りします。',
    es: 'Leemos la candidatura y respondemos en unos días. La primera solicitud es gratuita para ustedes.',
    'pt-BR': 'Lemos a candidatura e respondemos em alguns dias. A primeira solicitação é gratuita para vocês.',
    'zh-CN': '我们会阅读申请，并在几天内回复。第一条咨询对您免费。',
    ko: '신청서를 읽고 며칠 안에 답변드립니다. 첫 문의는 무료입니다.',
    fr: 'Nous lisons votre candidature et répondons en quelques jours. La première demande est gratuite pour vous.',
    it: 'Leggiamo la candidatura e rispondiamo in pochi giorni. Per voi la prima richiesta è gratuita.',
    nl: 'We lezen uw aanmelding en reageren binnen een paar dagen. De eerste aanvraag is voor u gratis.', sv: 'Vi läser ansökan och svarar inom några dagar. Den första förfrågan är gratis för er.',
  },
};

type Virheet = Partial<Record<'businessName' | 'contactName' | 'email' | 'consent', string>>;

export default function PartnerForm() {
  const { lang } = useLang();
  const tr = (k: FormKey) => pickLocalized(T[k], lang);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [virheet, setVirheet] = useState<Virheet>({});
  const funnelData = { lang };
  const formRef = useRef<HTMLFormElement | null>(null);
  const kiitosRef = useRef<HTMLDivElement | null>(null);
  const startTracked = useRef(false);
  useEffect(() => {
    const el = formRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((en) => en.isIntersecting)) {
        track('partner_view', funnelData);
        io.disconnect();
      }
    }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // Lomake lyhenee kiitokseksi: tuodaan se näkyviin, jotta lukija ei jää sivun loppuun.
  useEffect(() => {
    if (submitted) { kiitosRef.current?.scrollIntoView({ block: 'center' }); kiitosRef.current?.focus({ preventScroll: true }); }
  }, [submitted]);
  const trackStart = () => {
    if (startTracked.current) return;
    startTracked.current = true;
    track('partner_start', funnelData);
  };
  const korjattu = (k: keyof Virheet) => { if (virheet[k]) setVirheet((v) => ({ ...v, [k]: undefined })); };

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const teksti = (k: string) => String(data.get(k) ?? '').trim();
    const v: Virheet = {};
    for (const k of ['businessName', 'contactName', 'email'] as const) if (!teksti(k)) v[k] = lomakeTeksti('pakollinen', lang);
    if (!v.email && !onSahkoposti(teksti('email'))) v.email = lomakeTeksti('sahkoposti', lang);
    if (!data.get('consent')) v.consent = lomakeTeksti('suostumus', lang);
    setVirheet(v);
    const eka = (['businessName', 'contactName', 'email', 'consent'] as const).find((k) => v[k]);
    if (eka) {
      track('partner_blocked', { ...funnelData, reason: eka });
      form.querySelector<HTMLElement>(`[name="${eka}"]`)?.focus();
      return;
    }

    setSubmitting(true);
    setError(null);
    const payload = {
      lp_hpot: String(data.get('lp_hpot') || ''),
      businessName: teksti('businessName'),
      contactName: teksti('contactName'),
      email: teksti('email'),
      phone: teksti('phone'),
      website: teksti('website'),
      regions: teksti('regions'),
      years: teksti('years'),
      services: data.getAll('services').map(String),
      message: teksti('message'),
      consent: data.get('consent') === 'on',
      lang,
    };
    track('partner_submit', funnelData);
    try {
      const res = await fetch('/api/partner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error || 'failed');
      setSubmitted(true);
      track('partner_success', funnelData);
    } catch {
      setError(tr('error'));
      track('partner_error', funnelData);
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div ref={kiitosRef} tabIndex={-1} className="wd-paneeli wd-kiitos" role="status">
        <h3>{tr('successTitle')}</h3>
        <p>{tr('successBody')}</p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="wd-paneeli wd-lomake">
      <input type="text" name="lp_hpot" tabIndex={-1} autoComplete="off" aria-hidden="true" data-1p-ignore="true" data-lpignore="true" data-form-type="other" className="wd-ansa" />

      <div className="wd-lomake-rivi wd-lomake-rivi--3">
        <Kentta id="businessName" nimi={tr('businessName')} pakollinen virhe={virheet.businessName}>
          <input id="businessName" name="businessName" autoComplete="organization" required onFocus={trackStart} onInput={() => korjattu('businessName')} {...kuvaus('businessName', virheet.businessName)} />
        </Kentta>
        <Kentta id="contactName" nimi={tr('contactName')} pakollinen virhe={virheet.contactName}>
          <input id="contactName" name="contactName" autoComplete="name" required onFocus={trackStart} onInput={() => korjattu('contactName')} {...kuvaus('contactName', virheet.contactName)} />
        </Kentta>
        <Kentta id="email" nimi={tr('email')} pakollinen virhe={virheet.email}>
          <input id="email" name="email" type="email" autoComplete="email" required onFocus={trackStart} onInput={() => korjattu('email')} {...kuvaus('email', virheet.email)} />
        </Kentta>
        <Kentta id="phone" nimi={tr('phone')} ohje={tr('phoneHelp')}>
          <input id="phone" name="phone" type="tel" autoComplete="tel" onFocus={trackStart} {...kuvaus('phone', undefined, 'ohje')} />
        </Kentta>
        <Kentta id="regions" nimi={tr('regions')}>
          <input id="regions" name="regions" onFocus={trackStart} placeholder={tr('regionsPlaceholder')} />
        </Kentta>
        <Kentta id="website" nimi={tr('website')}>
          <input id="website" name="website" autoComplete="url" onFocus={trackStart} placeholder="www.example.fi" />
        </Kentta>
      </div>

      <Kentta id="years" nimi={tr('years')}>
        <input id="years" name="years" onFocus={trackStart} placeholder={tr('yearsPlaceholder')} />
      </Kentta>

      <fieldset className="wd-kentta">
        <legend className="wd-kentta-nimi">{tr('servicesLabel')}</legend>
        <p className="wd-kentta-ohje">{tr('servicesHelp')}</p>
        <div className="wd-ruudut">
          {SERVICE_KEYS.map((key) => (
            <label key={key} className="wd-ruutu">
              <input type="checkbox" name="services" value={key} onFocus={trackStart} />
              <span>{pickLocalized(SERVICE_LABELS[key], lang)}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <Kentta id="message" nimi={tr('message')}>
        <textarea id="message" name="message" rows={4} onFocus={trackStart} placeholder={tr('messagePlaceholder')} />
      </Kentta>

      <div className="wd-kentta">
        <label className="wd-ruutu">
          <input type="checkbox" name="consent" required onFocus={trackStart} onChange={() => korjattu('consent')} {...kuvaus('consent', virheet.consent)} />
          <span>{tr('consent')}</span>
        </label>
        {virheet.consent && <p id="consent-virhe" className="wd-virhe" role="alert">{virheet.consent}</p>}
      </div>

      {error && <p className="wd-virhe" role="alert">{error}</p>}

      <button type="submit" disabled={submitting} className="ev-nappi ev-nappi--teko">{submitting ? tr('submitting') : <>{tr('submit')}<Nuoli /></>}</button>
    </form>
  );
}
