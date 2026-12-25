import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { useLang } from '../i18n/LangContext';
import { pickLocalized, type Localized } from '../data/localized';
import { lomakeTeksti, onSahkoposti } from '../data/lomakeTekstit';
import { Kentta, kuvaus } from './Kentta';
import L from './L';
import { Nuoli, Osio, Pallot } from './evOsat';

/**
 * [LV-FUNNEL 2026-08-21] Lomakesuppilon eventit Umamiin, paikallinen apuri. Ei saa koskaan rikkoa lomaketta.
 */
function track(event: string, data?: Record<string, unknown>) {
  try {
    (window as unknown as { umami?: { track: (e: string, d?: unknown) => void } }).umami?.track(event, data);
  } catch { /* ignore */ }
}

const STORAGE_KEY = 'laplandweddings_checklist_unlocked';

type GateKey =
  | 'eyebrow' | 'sub'
  | 'bulletA' | 'bulletB' | 'bulletC' | 'bulletD'
  | 'firstNameLabel' | 'emailLabel' | 'emailPlaceholder'
  | 'consent' | 'submit' | 'submitting' | 'privacy';

const GATE: Record<GateKey, Localized<string>> = {
  eyebrow: {
    en: 'Free checklist',
    fi: 'Ilmainen lista',
    de: 'Kostenlose Checkliste',
    ja: '無料リスト',
    es: 'Lista gratuita',
    'pt-BR': 'Lista gratuita',
    'zh-CN': '免费清单',
    ko: '무료 목록',
    fr: 'Liste gratuite',
    it: 'Lista gratuita',
    nl: 'Gratis checklist', sv: 'Gratis checklista',
  },
  sub: {
    en: 'Give your email address and you see the list right away. You also get our newsletter about Lapland weddings. You can unsubscribe at any time.',
    fi: 'Antakaa sähköpostiosoitteenne, niin näette listan heti. Saatte myös uutiskirjeen Lapin häistä. Voitte perua sen milloin vain.',
    de: 'Geben Sie Ihre E-Mail-Adresse ein, dann sehen Sie die Liste sofort. Sie bekommen auch unseren Newsletter zu Hochzeiten in Lappland. Sie können ihn jederzeit abbestellen.',
    ja: 'メールアドレスを入力すると、すぐにリストをご覧いただけます。ラップランドの結婚式についてのニュースレターもお届けします。配信はいつでも停止できます。',
    es: 'Dejen su correo electrónico y verán la lista al momento. También recibirán el boletín sobre bodas en Laponia. Pueden darse de baja cuando quieran.',
    'pt-BR': 'Informem seu e-mail e vejam a lista na hora. Vocês também recebem a newsletter sobre casamentos na Lapônia. Podem cancelar quando quiserem.',
    'zh-CN': '留下您的邮箱地址，马上就能看到清单。您还会收到关于拉普兰婚礼的电子简报。您可以随时退订。',
    ko: '이메일 주소를 입력하시면 바로 목록을 볼 수 있습니다. 라플란드 결혼식 뉴스레터도 함께 받게 됩니다. 구독은 언제든 취소할 수 있습니다.',
    fr: 'Indiquez votre adresse e-mail et vous verrez la liste tout de suite. Vous recevrez aussi notre newsletter sur les mariages en Laponie. Vous pouvez vous désinscrire à tout moment.',
    it: 'Inserite il vostro indirizzo email e vedrete subito la lista. Riceverete anche la newsletter sui matrimoni in Lapponia. Potete annullare l’iscrizione in qualsiasi momento.',
    nl: 'Vul uw e-mailadres in, dan ziet u de lijst meteen. U krijgt ook onze nieuwsbrief over bruiloften in Lapland. U kunt zich op elk moment afmelden.', sv: 'Ange er e-postadress så ser ni listan direkt. Ni får också vårt nyhetsbrev om bröllop i Lappland. Ni kan avsluta det när som helst.',
  },
  bulletA: {
    en: 'All the paperwork on one page',
    fi: 'Kaikki paperit yhdellä sivulla',
    de: 'Alle Papiere auf einer Seite',
    ja: '書類をすべて1ページに',
    es: 'Todos los papeles en una sola página',
    'pt-BR': 'Todos os papéis em uma só página',
    'zh-CN': '所有文件都在一页上',
    ko: '모든 서류를 한 페이지에',
    fr: 'Tous les papiers sur une seule page',
    it: 'Tutti i documenti in una sola pagina',
    nl: 'Alle papieren op één pagina', sv: 'Alla papper på en sida',
  },
  bulletB: {
    en: 'What to do before and after the wedding',
    fi: 'Mitä tehdä ennen häitä ja niiden jälkeen',
    de: 'Was vor und nach der Hochzeit zu tun ist',
    ja: '結婚式の前と後にすること',
    es: 'Qué hacer antes y después de la boda',
    'pt-BR': 'O que fazer antes e depois do casamento',
    'zh-CN': '婚礼前后要做什么',
    ko: '결혼식 전과 후에 할 일',
    fr: 'Que faire avant et après le mariage',
    it: 'Cosa fare prima e dopo le nozze',
    nl: 'Wat u voor en na de bruiloft moet doen', sv: 'Vad man gör före och efter bröllopet',
  },
  bulletC: {
    en: 'Links to the official pages',
    fi: 'Linkit viranomaisen omille sivuille',
    de: 'Links zu den Seiten der Behörden',
    ja: '公的機関の公式ページへのリンク',
    es: 'Enlaces a las páginas de las propias autoridades',
    'pt-BR': 'Links para as páginas das próprias autoridades',
    'zh-CN': '主管部门官方网页的链接',
    ko: '관청 공식 페이지 링크',
    fr: 'Liens vers les sites des autorités',
    it: 'Link alle pagine ufficiali delle autorità',
    nl: 'Links naar de pagina’s van de autoriteiten zelf', sv: 'Länkar till myndighetens egna sidor',
  },
  bulletD: {
    en: 'You can print or save the list',
    fi: 'Voitte tulostaa listan tai tallentaa sen',
    de: 'Sie können die Liste ausdrucken oder speichern',
    ja: 'リストは印刷も保存もできる',
    es: 'Pueden imprimir la lista o guardarla',
    'pt-BR': 'Vocês podem imprimir ou salvar a lista',
    'zh-CN': '清单可以打印或保存',
    ko: '목록을 인쇄하거나 저장할 수 있습니다',
    fr: 'Vous pouvez imprimer ou enregistrer la liste',
    it: 'Potete stampare la lista o salvarla',
    nl: 'U kunt de lijst printen of opslaan', sv: 'Ni kan skriva ut eller spara listan',
  },
  firstNameLabel: {
    en: 'First name (optional)',
    fi: 'Etunimi (vapaaehtoinen)',
    de: 'Vorname (optional)',
    ja: '名（任意）',
    es: 'Nombre (opcional)',
    'pt-BR': 'Nome (opcional)',
    'zh-CN': '名字（选填）',
    ko: '이름(선택)',
    fr: 'Prénom (facultatif)',
    it: 'Nome (facoltativo)',
    nl: 'Voornaam (optioneel)', sv: 'Förnamn (valfritt)',
  },
  emailLabel: {
    en: 'Email address',
    fi: 'Sähköpostiosoite',
    de: 'E-Mail-Adresse',
    ja: 'メールアドレス',
    es: 'Correo electrónico',
    'pt-BR': 'Endereço de e-mail',
    'zh-CN': '电子邮箱',
    ko: '이메일 주소',
    fr: 'Adresse e-mail',
    it: 'Indirizzo email',
    nl: 'E-mailadres', sv: 'E-postadress',
  },
  emailPlaceholder: {
    en: 'you@email.com',
    fi: 'sinun@email.fi',
    de: 'name@email.de',
    ja: 'you@email.com',
    es: 'su-correo@example.com',
    'pt-BR': 'você@email.com',
    'zh-CN': 'you@email.com',
    ko: 'you@email.com',
    fr: 'vous@email.com',
    it: 'nome@esempio.com',
    nl: 'uw@email.com', sv: 'du@epost.com',
  },
  consent: {
    en: 'You may email me about weddings in Lapland. I can withdraw this at any time.',
    fi: 'Saatte lähettää minulle sähköpostia häistä Lapissa. Voin perua luvan milloin vain.',
    de: 'Sie dürfen mir E-Mails zu Hochzeiten in Lappland schicken. Ich kann diese Einwilligung jederzeit widerrufen.',
    ja: 'ラップランドの結婚式について、私にメールを送ることに同意します。同意はいつでも取り消せます。',
    es: 'Pueden enviarme correos electrónicos sobre bodas en Laponia. Puedo retirar este permiso en cualquier momento.',
    'pt-BR': 'Vocês podem me enviar e-mails sobre casamentos na Lapônia. Posso retirar esta autorização a qualquer momento.',
    'zh-CN': '我同意你们给我发送关于拉普兰婚礼的电子邮件。我可以随时撤回同意。',
    ko: '라플란드 결혼식에 관한 이메일을 저에게 보내는 것에 동의합니다. 이 동의는 언제든 철회할 수 있습니다.',
    fr: 'Vous pouvez m’envoyer des e-mails sur les mariages en Laponie. Je peux retirer cet accord à tout moment.',
    it: 'Potete inviarmi email sui matrimoni in Lapponia. Posso revocare il consenso in qualsiasi momento.',
    nl: 'U mag mij e-mails sturen over bruiloften in Lapland. Ik kan mijn toestemming op elk moment intrekken.', sv: 'Ni får skicka e-post till mig om bröllop i Lappland. Jag kan ta tillbaka mitt samtycke när som helst.',
  },
  submit: {
    en: 'Open the checklist',
    fi: 'Avaa tarkistuslista',
    de: 'Checkliste öffnen',
    ja: 'チェックリストを開く',
    es: 'Abrir la lista',
    'pt-BR': 'Abrir a checklist',
    'zh-CN': '打开清单',
    ko: '체크리스트 열기',
    fr: 'Ouvrir la checklist',
    it: 'Aprite la checklist',
    nl: 'Open de checklist', sv: 'Öppna checklistan',
  },
  submitting: {
    en: 'Sending…',
    fi: 'Lähetetään…',
    de: 'Wird gesendet…',
    ja: '送信中…',
    es: 'Enviando…',
    'pt-BR': 'Enviando…',
    'zh-CN': '发送中…',
    ko: '전송 중…',
    fr: 'Envoi…',
    it: 'Invio…',
    nl: 'Verzenden…', sv: 'Skickar…',
  },
  privacy: {
    en: 'We do not give your details to anyone else without your permission.',
    fi: 'Emme anna tietojanne muille ilman lupaanne.',
    de: 'Wir geben Ihre Daten ohne Ihre Erlaubnis nicht an andere weiter.',
    ja: 'おふたりの情報を、許可なくほかの人に渡すことはありません。',
    es: 'No damos sus datos a nadie más sin su permiso.',
    'pt-BR': 'Não passamos os dados de vocês a ninguém sem a sua permissão.',
    'zh-CN': '未经你们同意，我们不会把你们的信息交给他人。',
    ko: '허락 없이 두 분의 정보를 다른 사람에게 넘기지 않습니다.',
    fr: 'Nous ne transmettons vos données à personne sans votre accord.',
    it: 'Non diamo i vostri dati a nessun altro senza il vostro permesso.',
    nl: 'We geven uw gegevens niet aan anderen zonder uw toestemming.',
    sv: 'Vi lämnar inte ut era uppgifter till någon annan utan ert tillstånd.',
  },
};

const GATE_ERROR: Localized<string> = {
  en: 'We could not send it. Please try again.',
  fi: 'Lähetys ei onnistunut. Yrittäkää uudelleen.',
  de: 'Das Senden hat nicht geklappt. Bitte versuchen Sie es noch einmal.',
  ja: '送信できませんでした。もう一度お試しください。',
  es: 'No se ha podido enviar. Inténtenlo de nuevo.',
  'pt-BR': 'Não foi possível enviar. Tentem de novo.',
  'zh-CN': '发送失败。请重试。',
  ko: '전송하지 못했습니다. 다시 시도하세요.',
  fr: 'L’envoi a échoué. Veuillez réessayer.',
  it: 'Invio non riuscito. Riprovate.',
  nl: 'Verzenden is niet gelukt. Probeer het opnieuw.', sv: 'Det gick inte att skicka. Försök igen.',
};

/**
 * Tarkistuslista avautuu, kun lukija tilaa uutiskirjeen. Tilaus lähtee osoitteeseen /api/newsletter, ja lista näkyy samalla sivulla heti.
 * Jos lähetys epäonnistuu, nimi ja osoite jäävät kenttiin ja ilmoitus näkyy napin yläpuolella.
 */
export default function ChecklistGate({ johdanto, children }: { /** Listan tärkein ohje, näkyy ennen tilausta. */ johdanto: string; children: ReactNode }) {
  const { lang, tr } = useLang();
  const [unlocked, setUnlocked] = useState(false);
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [virheet, setVirheet] = useState<{ email?: string; consent?: string }>({});

  useEffect(() => {
    try { if (window.localStorage.getItem(STORAGE_KEY) === 'true') setUnlocked(true); } catch { /* selain estää muistin */ }
  }, []);

  const funnelData = { lang };
  const gateRef = useRef<HTMLFormElement | null>(null);
  const startTracked = useRef(false);
  useEffect(() => {
    const el = gateRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((en) => en.isIntersecting)) {
        track('checklist_view', funnelData);
        io.disconnect();
      }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unlocked]);
  const trackStart = () => {
    if (startTracked.current) return;
    startTracked.current = true;
    track('checklist_start', funnelData);
  };

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const v: { email?: string; consent?: string } = {};
    if (!email.trim()) v.email = lomakeTeksti('pakollinen', lang);
    else if (!onSahkoposti(email)) v.email = lomakeTeksti('sahkoposti', lang);
    if (!consent) v.consent = lomakeTeksti('suostumus', lang);
    setVirheet(v);
    const eka = v.email ? 'email' : v.consent ? 'consent' : null;
    if (eka) {
      track('checklist_blocked', { ...funnelData, reason: eka });
      form.querySelector<HTMLElement>(`[name="${eka}"]`)?.focus();
      return;
    }
    setSubmitting(true);
    setError(null);
    track('checklist_submit', funnelData);
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), firstName: firstName.trim(), lang, consent }),
      });
      if (!res.ok) throw new Error('failed');
      try { window.localStorage.setItem(STORAGE_KEY, 'true'); } catch { /* selain estää muistin */ }
      setUnlocked(true);
      track('checklist_success', funnelData);
    } catch {
      setError(pickLocalized(GATE_ERROR, lang));
      track('checklist_error', funnelData);
    } finally {
      setSubmitting(false);
    }
  }

  if (unlocked) return <>{children}</>;
  const t = (k: GateKey) => pickLocalized(GATE[k], lang);

  return (
    <Osio>
      <div className="wd-kaksi">
        <section className="wd-paneeli">
          <h2>{t('eyebrow')}</h2>
          <Pallot rivit={[t('bulletA'), t('bulletB'), t('bulletC'), t('bulletD')]} />
          <div className="wd-nosto"><p>{johdanto}</p></div>
          <L to="/practical-guide" className="ev-linkki wd-osan-nappi">{tr.cta.readGuide}<Nuoli /></L>
        </section>
        <form ref={gateRef} onSubmit={submit} noValidate className="wd-paneeli wd-lomake">
          <p>{t('sub')}</p>
          <div className="wd-lomake-rivi">
            <Kentta id="email" nimi={t('emailLabel')} pakollinen virhe={virheet.email}>
              <input id="email" name="email" type="email" autoComplete="email" required value={email} placeholder={t('emailPlaceholder')} onFocus={trackStart} onChange={(e) => { setEmail(e.target.value); setVirheet((v) => ({ ...v, email: undefined })); }} {...kuvaus('email', virheet.email)} />
            </Kentta>
            <Kentta id="firstName" nimi={t('firstNameLabel')}>
              <input id="firstName" name="firstName" autoComplete="given-name" value={firstName} onFocus={trackStart} onChange={(e) => setFirstName(e.target.value)} />
            </Kentta>
          </div>
          <div className="wd-kentta">
            <label className="wd-ruutu">
              <input type="checkbox" name="consent" required checked={consent} onFocus={trackStart} onChange={(e) => { setConsent(e.target.checked); setVirheet((v) => ({ ...v, consent: undefined })); }} {...kuvaus('consent', virheet.consent)} />
              <span>{t('consent')}</span>
            </label>
            {virheet.consent && <p id="consent-virhe" className="wd-virhe" role="alert">{virheet.consent}</p>}
          </div>
          {error && <p className="wd-virhe" role="alert">{error}</p>}
          <button type="submit" disabled={submitting} className="ev-nappi ev-nappi--teko">{submitting ? t('submitting') : <>{t('submit')}<Nuoli /></>}</button>
          <p className="wd-kentta-ohje">{t('privacy')}</p>
        </form>
      </div>
    </Osio>
  );
}
