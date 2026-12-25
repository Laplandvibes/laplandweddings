import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Lock, Mail, CheckCircle2 } from 'lucide-react';
import { useLang } from '../i18n/LangContext';
import { pickLocalized, type Localized } from '../data/localized';

/**
 * [LV-FUNNEL 2026-08-21] Lomakesuppilon eventit Umamiin — paikallinen apuri,
 * ei jaettua importtia (vendoroitu sync on refresh-only). Ei saa koskaan
 * rikkoa lomaketta. Standardi: memory _procedural/lv_form_funnel_events.md.
 */
function track(event: string, data?: Record<string, unknown>) {
  try {
    (window as unknown as { umami?: { track: (e: string, d?: unknown) => void } }).umami?.track(event, data);
  } catch { /* ignore */ }
}

const STORAGE_KEY = 'laplandweddings_checklist_unlocked';

type GateKey =
  | 'eyebrow' | 'title' | 'sub'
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
  title: {
    en: 'DVV wedding checklist for foreign couples',
    fi: 'DVV-tarkistuslista ulkomaalaisille pareille',
    de: 'DVV-Checkliste für ausländische Paare',
    ja: '外国人カップル向けDVV結婚式チェックリスト（印刷可PDF）',
    es: 'Lista DVV para parejas extranjeras',
    'pt-BR': 'Checklist DVV para casais estrangeiros',
    'zh-CN': '外国新人DVV结婚手续清单（可打印PDF）',
    ko: '외국인 커플을 위한 DVV 결혼식 체크리스트(인쇄용 PDF)',
    fr: 'Liste DVV pour couples étrangers',
    it: 'Checklist DVV per coppie straniere',
    nl: 'DVV-checklist voor buitenlandse paren', sv: 'DVV-checklista för utländska par',
  },
  sub: {
    en: 'Give your email address and you see the list right away. You also get our newsletter about Lapland weddings. You can unsubscribe at any time.',
    fi: 'Anna sähköpostiosoitteesi, niin näet listan heti. Saat myös uutiskirjeen Lapin häistä. Voit perua sen milloin vain.',
    de: 'Geben Sie Ihre E-Mail-Adresse ein, dann sehen Sie die Liste sofort. Sie bekommen auch unseren Newsletter zu Hochzeiten in Lappland. Sie können ihn jederzeit abbestellen.',
    ja: 'メールアドレスを入力すると、すぐにリストをご覧いただけます。ラップランドの結婚式についてのニュースレターもお届けします。配信はいつでも停止できます。',
    es: 'Deje su correo electrónico y verá la lista al momento. También recibirá el boletín sobre bodas en Laponia. Puede darse de baja cuando quiera.',
    'pt-BR': 'Informe seu e-mail e veja a lista na hora. Você também recebe a newsletter sobre casamentos na Lapônia. Pode cancelar quando quiser.',
    'zh-CN': '留下您的邮箱地址，马上就能看到清单。您还会收到关于拉普兰婚礼的电子简报。您可以随时退订。',
    ko: '이메일 주소를 입력하시면 바로 목록을 볼 수 있습니다. 라플란드 결혼식 뉴스레터도 함께 받게 됩니다. 구독은 언제든 취소할 수 있습니다.',
    fr: 'Indiquez votre adresse e-mail et vous verrez la liste tout de suite. Vous recevrez aussi notre newsletter sur les mariages en Laponie. Vous pouvez vous désinscrire à tout moment.',
    it: 'Inserisca il Suo indirizzo email e vedrà subito la lista. Riceverà anche la newsletter sui matrimoni in Lapponia. Può annullare l’iscrizione in qualsiasi momento.',
    nl: 'Vul uw e-mailadres in, dan ziet u de lijst meteen. U krijgt ook onze nieuwsbrief over bruiloften in Lapland. U kunt zich op elk moment afmelden.', sv: 'Ange din e-postadress så ser du listan direkt. Du får också vårt nyhetsbrev om bröllop i Lappland. Du kan avsluta det när som helst.',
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
    fi: 'Voit tulostaa listan tai tallentaa sen',
    de: 'Sie können die Liste ausdrucken oder speichern',
    ja: 'リストは印刷も保存もできる',
    es: 'Puede imprimir la lista o guardarla',
    'pt-BR': 'Você pode imprimir ou salvar a lista',
    'zh-CN': '清单可以打印或保存',
    ko: '목록을 인쇄하거나 저장할 수 있습니다',
    fr: 'Vous pouvez imprimer ou enregistrer la liste',
    it: 'Può stampare la lista o salvarla',
    nl: 'U kunt de lijst printen of opslaan', sv: 'Du kan skriva ut eller spara listan',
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
    en: 'Email address *',
    fi: 'Sähköpostiosoite *',
    de: 'E-Mail-Adresse *',
    ja: 'メールアドレス *',
    es: 'Correo electrónico *',
    'pt-BR': 'Endereço de e-mail *',
    'zh-CN': '电子邮箱 *',
    ko: '이메일 주소 *',
    fr: 'Adresse e-mail *',
    it: 'Indirizzo email *',
    nl: 'E-mailadres *', sv: 'E-postadress *',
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
    en: 'Open the checklist →',
    fi: 'Avaa tarkistuslista →',
    de: 'Checkliste öffnen →',
    ja: 'チェックリストを開く →',
    es: 'Abrir la lista →',
    'pt-BR': 'Abrir a checklist →',
    'zh-CN': '打开清单 →',
    ko: '체크리스트 열기 →',
    fr: 'Ouvrir la checklist →',
    it: 'Apra la checklist →',
    nl: 'Open de checklist →', sv: 'Öppna checklistan →',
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
    en: 'Your details are safe with the LaplandVibes network. We never share your email with third parties.',
    fi: 'Tietosi ovat turvassa LaplandVibes-verkostossa. Emme jaa sähköpostiasi kolmansille osapuolille.',
    de: 'Ihre Daten sind im LaplandVibes-Netzwerk sicher. Wir geben Ihre E-Mail niemals an Dritte weiter.',
    ja: 'お客様の情報はLaplandVibesネットワークで安全に保護されます。メールアドレスを第三者と共有することはありません。',
    es: 'Sus datos están seguros en la red LaplandVibes. Nunca compartimos su correo con terceros.',
    'pt-BR': 'Seus dados estão seguros na rede LaplandVibes. Nunca compartilhamos seu e-mail com terceiros.',
    'zh-CN': '您的信息在 LaplandVibes 网络中是安全的。我们绝不会与第三方分享您的邮箱。',
    ko: '귀하의 정보는 LaplandVibes 네트워크에서 안전하게 보호됩니다. 이메일을 제3자와 공유하지 않습니다.',
    fr: 'Vos données sont en sécurité au sein du réseau LaplandVibes. Nous ne partageons jamais votre e-mail avec des tiers.',
    it: 'I Suoi dati sono al sicuro nella rete LaplandVibes. Non condividiamo mai la Sua email con terze parti.',
    nl: 'Uw gegevens zijn veilig binnen het LaplandVibes-netwerk. We delen uw e-mail nooit met derden.', sv: 'Dina uppgifter är trygga hos LaplandVibes-nätverket. Vi delar aldrig din e-postadress med tredje part.',
  },
};

const GATE_ERROR: Localized<string> = {
  en: 'We could not send it. Please try again.',
  fi: 'Lähetys ei onnistunut. Yritä uudelleen.',
  de: 'Das Senden hat nicht geklappt. Bitte versuchen Sie es noch einmal.',
  ja: '送信できませんでした。もう一度お試しください。',
  es: 'No se ha podido enviar. Inténtelo de nuevo.',
  'pt-BR': 'Não foi possível enviar. Tente de novo.',
  'zh-CN': '发送失败。请重试。',
  ko: '전송하지 못했습니다. 다시 시도하세요.',
  fr: 'L’envoi a échoué. Veuillez réessayer.',
  it: 'Invio non riuscito. Riprovi.',
  nl: 'Verzenden is niet gelukt. Probeer het opnieuw.', sv: 'Det gick inte att skicka. Försök igen.',
};

interface Props {
  children: ReactNode;
}

/**
 * Gates the DVV checklist behind a one-time email signup. Once submitted,
 * sets a localStorage flag and reveals the children. The signup hits
 * `/api/newsletter` which subscribes to the LV Resend audience and sends
 * a welcome email with the same checklist URL.
 */
export default function ChecklistGate({ children }: Props) {
  const { lang } = useLang();
  const [unlocked, setUnlocked] = useState(false);
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.localStorage.getItem(STORAGE_KEY) === 'true') {
      setUnlocked(true);
    }
  }, []);

  // [LV-FUNNEL] view = portti vieritetty näkyviin (kerran; IO ei ehdi laueta
  // jos localStorage avaa portin heti mountissa), start = 1. fokus, blocked
  // kerran per submit-yritys (natiivi invalid laukeaa per kenttä).
  const funnelData = { lang };
  const gateRef = useRef<HTMLDivElement | null>(null);
  const startTracked = useRef(false);
  const blockedTracked = useRef(false);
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

  async function submit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    track('checklist_submit', funnelData);
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, firstName, lang, consent }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'failed');
      }
      window.localStorage.setItem(STORAGE_KEY, 'true');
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

  const t = Object.fromEntries(
    (Object.keys(GATE) as GateKey[]).map((k) => [k, pickLocalized(GATE[k], lang)]),
  ) as Record<GateKey, string>;

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div ref={gateRef} className="max-w-xl w-full bg-night-light/70 border border-white/10 rounded-3xl p-7 sm:p-10 shadow-2xl">
        <div className="flex items-center gap-3 text-rose mb-5">
          <Lock className="w-5 h-5" />
          <p className="uppercase tracking-[0.25em] text-[11px] font-semibold">{t.eyebrow}</p>
        </div>
        <h1 className="font-heading text-2xl sm:text-3xl text-white tracking-wide leading-tight mb-3">{t.title}</h1>
        <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-6">{t.sub}</p>

        <ul className="space-y-2 mb-7">
          {[t.bulletA, t.bulletB, t.bulletC, t.bulletD].map((b) => (
            <li key={b} className="flex items-start gap-3 text-sm text-gray-200">
              <CheckCircle2 className="w-5 h-5 text-aurora-green flex-shrink-0 mt-0.5" />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        <form
          onSubmit={submit}
          // [LV-FUNNEL] required-kentät estävät submitin natiivisti ennen
          // submit-handleria — invalid-capture kertoo MIKÄ kenttä pysäytti.
          onInvalidCapture={(e) => {
            if (blockedTracked.current) return;
            blockedTracked.current = true;
            window.setTimeout(() => { blockedTracked.current = false; }, 400);
            const t = e.target as HTMLInputElement;
            track('checklist_blocked', { ...funnelData, reason: t.type === 'checkbox' ? 'consent' : 'email' });
          }}
          className="space-y-4"
        >
          <div>
            <label htmlFor="firstName" className="block text-xs font-medium text-gray-300 mb-1.5">{t.firstNameLabel}</label>
            <input
              id="firstName"
              type="text"
              value={firstName}
              onFocus={trackStart}
              onChange={(e) => setFirstName(e.target.value)}
              className="w-full min-h-[48px] rounded-lg bg-night border border-white/10 focus:border-rose focus:ring-1 focus:ring-rose px-3.5 py-2.5 text-base text-white placeholder-gray-500 outline-none transition-colors"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-xs font-medium text-gray-300 mb-1.5">{t.emailLabel}</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                id="email"
                type="email"
                required
                value={email}
                onFocus={trackStart}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.emailPlaceholder}
                className="w-full min-h-[48px] rounded-lg bg-night border border-white/10 focus:border-rose focus:ring-1 focus:ring-rose pl-10 pr-3.5 py-2.5 text-base text-white placeholder-gray-500 outline-none transition-colors"
              />
            </div>
          </div>
          <label className="flex items-start gap-3 text-xs text-gray-400 leading-relaxed">
            <input
              type="checkbox"
              required
              checked={consent}
              onFocus={trackStart}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded border-white/20 bg-night-light text-rose focus:ring-rose"
            />
            <span>{t.consent}</span>
          </label>

          {error && <p className="text-rose text-sm">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center min-h-[48px] px-6 py-3.5 bg-rose hover:bg-pink disabled:opacity-60 text-white font-semibold rounded-full transition-colors shadow-lg shadow-rose/30"
          >
            {submitting ? t.submitting : t.submit}
          </button>

          <p className="text-[11px] text-gray-500 leading-relaxed text-center">{t.privacy}</p>
        </form>
      </div>
    </div>
  );
}
