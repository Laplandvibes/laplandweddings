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
    fi: 'Antakaa sähköpostiosoitteenne, niin lista aukeaa heti. Lähetämme linkin myös sähköpostiin. Uutiskirjeen saatte vain, jos rastitatte sen.',
    en: 'Give your email address and the list opens right away. We also send the link by email. You get the newsletter only if you tick the box.',
    de: 'Geben Sie Ihre E-Mail-Adresse ein, dann öffnet sich die Liste sofort. Den Link schicken wir Ihnen auch per E-Mail. Den Newsletter bekommen Sie nur, wenn Sie das Kästchen ankreuzen.',
    ja: 'メールアドレスを入力すると、すぐにリストが開きます。リンクはメールでもお送りします。ニュースレターは、チェックを入れた場合にだけお届けします。',
    es: 'Dejen su correo electrónico y la lista se abre al momento. También les enviamos el enlace por correo. Solo reciben el boletín si marcan la casilla.',
    'pt-BR': 'Informem seu e-mail e a lista abre na hora. Também enviamos o link por e-mail. Vocês só recebem a newsletter se marcarem a caixa.',
    'zh-CN': '留下您的邮箱地址，清单马上打开。我们也会把链接发到您的邮箱。只有勾选方框，您才会收到电子简报。',
    ko: '이메일 주소를 입력하시면 바로 목록이 열립니다. 링크는 이메일로도 보내 드립니다. 뉴스레터는 체크하신 경우에만 받게 됩니다.',
    fr: 'Indiquez votre adresse e-mail et la liste s’ouvre tout de suite. Nous vous envoyons aussi le lien par e-mail. Vous ne recevez la newsletter que si vous cochez la case.',
    it: 'Inserite il vostro indirizzo email e la lista si apre subito. Vi mandiamo il link anche via email. Ricevete la newsletter solo se spuntate la casella.',
    nl: 'Vul uw e-mailadres in, dan gaat de lijst meteen open. We sturen de link ook per e-mail. De nieuwsbrief krijgt u alleen als u het vakje aanvinkt.',
    sv: 'Ange er e-postadress så öppnas listan direkt. Vi skickar också länken med e-post. Nyhetsbrevet får ni bara om ni kryssar i rutan.',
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
    fi: 'Haluan myös uutiskirjeen häistä Lapissa. Voin perua sen milloin vain.',
    en: 'I also want the newsletter about weddings in Lapland. I can unsubscribe at any time.',
    de: 'Ich möchte auch den Newsletter über Hochzeiten in Lappland. Ich kann ihn jederzeit abbestellen.',
    ja: 'ラップランドの結婚式についてのニュースレターも受け取ります。配信はいつでも停止できます。',
    es: 'También quiero el boletín sobre bodas en Laponia. Puedo darme de baja cuando quiera.',
    'pt-BR': 'Também quero a newsletter sobre casamentos na Lapônia. Posso cancelar quando quiser.',
    'zh-CN': '我也想收到关于拉普兰婚礼的电子简报。我可以随时退订。',
    ko: '라플란드 결혼식 뉴스레터도 받겠습니다. 언제든 구독을 취소할 수 있습니다.',
    fr: 'Je veux aussi recevoir la newsletter sur les mariages en Laponie. Je peux me désinscrire à tout moment.',
    it: 'Voglio anche la newsletter sui matrimoni in Lapponia. Posso annullare l’iscrizione in qualsiasi momento.',
    nl: 'Ik wil ook de nieuwsbrief over bruiloften in Lapland. Ik kan me op elk moment afmelden.',
    sv: 'Jag vill också ha nyhetsbrevet om bröllop i Lappland. Jag kan avsluta det när som helst.',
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
 * Tarkistuslista avautuu heti, kun lukija antaa sähköpostiosoitteensa. Palvelin (/api/newsletter) lähettää siihen listan linkin. Uutiskirjeen
 * listalle osoite menee vain, jos lukija rastittaa ruudun (Hero 25.12.2026), joten rasti ei ole pakollinen.
 * Jos lähetys epäonnistuu, nimi ja osoite jäävät kenttiin ja ilmoitus näkyy napin yläpuolella.
 */
export default function ChecklistGate({ johdanto, sisalto, children }: { /** Listan kohdat ilman ohjeita, jotta lukija näkee, mitä saa. */ sisalto?: ReactNode; /** Listan tärkein ohje, näkyy ennen tilausta. */ johdanto: string; children: ReactNode }) {
  const { lang, tr } = useLang();
  const [unlocked, setUnlocked] = useState(false);
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [virheet, setVirheet] = useState<{ email?: string }>({});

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
    const virhe = !email.trim() ? lomakeTeksti('pakollinen', lang) : onSahkoposti(email) ? undefined : lomakeTeksti('sahkoposti', lang);
    setVirheet({ email: virhe });
    if (virhe) {
      track('checklist_blocked', { ...funnelData, reason: 'email' });
      form.querySelector<HTMLElement>('[name="email"]')?.focus();
      return;
    }
    setSubmitting(true);
    setError(null);
    track('checklist_submit', funnelData);
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), firstName: firstName.trim(), lang, newsletter: consent }),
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
      <div className="wd-kaksi wd-kaksi--ylos">
        <section className="wd-paneeli">
          <h2>{t('eyebrow')}</h2>
          <Pallot rivit={[t('bulletA'), t('bulletB'), t('bulletC'), t('bulletD')]} />
          <div className="wd-nosto"><p>{johdanto}</p></div>
          {sisalto}
          <L to="/practical-guide" className="ev-linkki wd-osan-nappi">{tr.cta.readGuide}<Nuoli /></L>
        </section>
        <form ref={gateRef} onSubmit={submit} noValidate className="wd-paneeli wd-lomake">
          <p>{t('sub')}</p>
          <div className="wd-lomake-rivi">
            <Kentta id="email" nimi={t('emailLabel')} pakollinen virhe={virheet.email}>
              <input id="email" name="email" type="email" autoComplete="email" required value={email} placeholder={t('emailPlaceholder')} onFocus={trackStart} onChange={(e) => { setEmail(e.target.value); setVirheet({}); }} {...kuvaus('email', virheet.email)} />
            </Kentta>
            <Kentta id="firstName" nimi={t('firstNameLabel')}>
              <input id="firstName" name="firstName" autoComplete="given-name" value={firstName} onFocus={trackStart} onChange={(e) => setFirstName(e.target.value)} />
            </Kentta>
          </div>
          <div className="wd-kentta">
            <label className="wd-ruutu">
              <input type="checkbox" name="newsletter" checked={consent} onFocus={trackStart} onChange={(e) => setConsent(e.target.checked)} />
              <span>{t('consent')}</span>
            </label>
          </div>
          {error && <p className="wd-virhe" role="alert">{error}</p>}
          <button type="submit" disabled={submitting} className="ev-nappi ev-nappi--teko">{submitting ? t('submitting') : <>{t('submit')}<Nuoli /></>}</button>
          <p className="wd-kentta-ohje">{t('privacy')}</p>
        </form>
      </div>
    </Osio>
  );
}
