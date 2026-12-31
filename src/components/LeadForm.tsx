import { useEffect, useRef, useState, type ChangeEvent, type DragEvent, type FormEvent } from 'react';
import { useLang } from '../i18n/LangContext';
import { weddingTypes } from '../data/weddingTypes';
import { locations } from '../data/locations';
import { pickLocalized, type Localized } from '../data/localized';
import { lomakeTeksti, onSahkoposti } from '../data/lomakeTekstit';
import { PALKKIOLAUSE, TARJOUSLUPA, VAPAAEHTOINEN } from '../data/palkkio';
import { Kentta, Valinta, kuvaus } from './Kentta';
import { Nuoli } from './evOsat';
import L from './L';

/**
 * [LV-FUNNEL 2026-08-21] Lomakesuppilon eventit Umamiin, paikallinen apuri. Ei saa koskaan rikkoa lomaketta.
 */
function track(event: string, data?: Record<string, unknown>) {
  try {
    (window as unknown as { umami?: { track: (e: string, d?: unknown) => void } }).umami?.track(event, data);
  } catch { /* ignore */ }
}

const L11: Record<'countryPlaceholder' | 'datePlaceholder' | 'venueWish' | 'venueWishPlaceholder' | 'venueWishHelp', Localized<string>> = {
  venueWish: {
    en: 'Do you already have a place in mind?',
    fi: 'Onko teillä jo paikka mielessä?',
    de: 'Haben Sie schon einen Ort im Sinn?',
    ja: 'すでに考えている会場はありますか？',
    es: '¿Ya tienen un lugar en mente?',
    'pt-BR': 'Vocês já têm um lugar em mente?',
    'zh-CN': '你们心里已经有场地了吗？',
    ko: '이미 생각해 둔 장소가 있나요?',
    fr: 'Avez-vous déjà un lieu en tête ?',
    it: 'Avete già in mente un luogo?',
    nl: 'Hebt u al een locatie in gedachten?',
    sv: 'Har ni redan en plats i tankarna?',
  },
  venueWishPlaceholder: {
    en: 'e.g. Arctic SnowHotel',
    fi: 'esim. Arctic SnowHotel',
    de: 'z. B. Arctic SnowHotel',
    ja: '例）Arctic SnowHotel',
    es: 'p. ej., Arctic SnowHotel',
    'pt-BR': 'p. ex., Arctic SnowHotel',
    'zh-CN': '例如Arctic SnowHotel',
    ko: '예) Arctic SnowHotel',
    fr: 'par ex. Arctic SnowHotel',
    it: 'es. Arctic SnowHotel',
    nl: 'bijv. Arctic SnowHotel',
    sv: 't.ex. Arctic SnowHotel',
  },
  venueWishHelp: {
    en: 'We tell you about the very place you mention.',
    fi: 'Kerromme juuri siitä paikasta, jonka mainitsette.',
    de: 'Wir informieren Sie genau über den Ort, den Sie nennen.',
    ja: 'お書きいただいた会場そのものについて、お伝えします。',
    ko: '말씀하신 바로 그 장소에 대해 알려 드립니다.',
    es: 'Les hablaremos precisamente del lugar que mencionen.',
    'pt-BR': 'Vamos falar justamente do lugar que vocês mencionarem.',
    'zh-CN': '你们提到哪个场地，我们就介绍哪个场地。',
    fr: 'Nous vous renseignons sur le lieu précis que vous indiquez.',
    it: 'Vi parliamo proprio del luogo che indicate.',
    nl: 'We vertellen u over precies de locatie die u noemt.',
    sv: 'Vi berättar om just den plats ni nämner.',
  },
  countryPlaceholder: {
    en: 'e.g. Finland',
    fi: 'esim. Suomi',
    de: 'z. B. Finnland',
    ja: '例：フィンランド',
    es: 'p. ej. Finlandia',
    'pt-BR': 'ex.: Finlândia',
    'zh-CN': '例如：芬兰',
    ko: '예: 핀란드',
    fr: 'p. ex. Finlande',
    it: 'es. Finlandia',
    nl: 'bijv. Finland', sv: 't.ex. Finland',
  },
  datePlaceholder: {
    en: 'e.g. February 2027',
    fi: 'esim. helmikuu 2027',
    de: 'z. B. Februar 2027',
    ja: '例：2027年2月',
    es: 'p. ej. febrero de 2027',
    'pt-BR': 'ex.: fevereiro de 2027',
    'zh-CN': '例如：2027 年 2 月',
    ko: '예: 2027년 2월',
    fr: 'p. ex. février 2027',
    it: 'es. febbraio 2027',
    nl: 'bijv. februari 2027', sv: 't.ex. februari 2027',
  },
};

interface LeadFormProps {
  presetWeddingType?: string;
  presetLocation?: string;
  presetVenue?: string;
  /** Valmis viesti, esimerkiksi hääkuvauksen sivulla. */
  presetMessage?: string;
}

const LEAD_INBOX = 'info@laplandvibes.com';
const ENDPOINT = '/api/lead';

const MAX_FILES = 5;
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;     // 5 MB
const MAX_VIDEO_SIZE = 25 * 1024 * 1024;    // 25 MB
const MAX_TOTAL_SIZE = 38 * 1024 * 1024;    // 38 MB

const ALLOWED_TYPES = [
  'image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif',
  'video/mp4', 'video/quicktime', 'video/webm',
];

interface AttachedFile { file: File; url: string; isVideo: boolean }

const koko = (bytes: number): string =>
  bytes < 1024 * 1024 ? `${(bytes / 1024).toFixed(0)} kB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

type Virheet = Partial<Record<'yourName' | 'email' | 'consent', string>>;

/**
 * Hääkysely. Pakolliset ovat nimi, sähköposti ja suostumus, ja virhe näkyy kentän alla lukijan kielellä. Jos lähetys epäonnistuu, kaikki
 * kirjoitettu ja liitetyt kuvat jäävät lomakkeelle ja ilmoitus näkyy napin yläpuolella. Sivu ei koskaan avaa sähköpostiohjelmaa itsestään.
 */
export default function LeadForm({ presetWeddingType, presetLocation, presetVenue, presetMessage }: LeadFormProps) {
  const { lang, dataLang, tr } = useLang();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [virheet, setVirheet] = useState<Virheet>({});
  const [tiedostovirhe, setTiedostovirhe] = useState<string | null>(null);
  const [files, setFiles] = useState<AttachedFile[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement | null>(null);
  const kiitosRef = useRef<HTMLDivElement | null>(null);
  const startTracked = useRef(false);
  const funnelData = { lang };

  useEffect(() => {
    const el = formRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((en) => en.isIntersecting)) {
        track('quote_view', funnelData);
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
    track('quote_start', funnelData);
  };
  const korjattu = (k: keyof Virheet) => { if (virheet[k]) setVirheet((v) => ({ ...v, [k]: undefined })); };

  function addFiles(newFiles: FileList | File[]) {
    setTiedostovirhe(null);
    const incoming = Array.from(newFiles);
    if (files.length + incoming.length > MAX_FILES) {
      setTiedostovirhe(tr.form.attachmentsTooMany);
      return;
    }
    const additions: AttachedFile[] = [];
    let totalSize = files.reduce((acc, f) => acc + f.file.size, 0);
    for (const file of incoming) {
      if (!ALLOWED_TYPES.includes(file.type)) {
        setTiedostovirhe(tr.form.attachmentsBadType);
        return;
      }
      const isVideo = file.type.startsWith('video/');
      const limit = isVideo ? MAX_VIDEO_SIZE : MAX_IMAGE_SIZE;
      if (file.size > limit) {
        setTiedostovirhe(tr.form.attachmentsTooBig);
        return;
      }
      totalSize += file.size;
      if (totalSize > MAX_TOTAL_SIZE) {
        setTiedostovirhe(tr.form.attachmentsTotalTooBig);
        return;
      }
      additions.push({ file, url: URL.createObjectURL(file), isVideo });
    }
    setFiles((prev) => [...prev, ...additions]);
  }

  function removeFile(idx: number) {
    setFiles((prev) => {
      const target = prev[idx];
      if (target) URL.revokeObjectURL(target.url);
      return prev.filter((_, i) => i !== idx);
    });
  }

  function onFileInputChange(e: ChangeEvent<HTMLInputElement>) {
    if (e.target.files) addFiles(e.target.files);
    e.target.value = '';
  }

  function onDrop(e: DragEvent<HTMLButtonElement>) {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files) addFiles(e.dataTransfer.files);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const teksti = (k: string) => String(data.get(k) ?? '').trim();
    const v: Virheet = {};
    if (!teksti('yourName')) v.yourName = lomakeTeksti('pakollinen', lang);
    if (!teksti('email')) v.email = lomakeTeksti('pakollinen', lang);
    else if (!onSahkoposti(teksti('email'))) v.email = lomakeTeksti('sahkoposti', lang);
    if (!data.get('consent')) v.consent = lomakeTeksti('suostumus', lang);
    setVirheet(v);
    const eka = (['yourName', 'email', 'consent'] as const).find((k) => v[k]);
    if (eka) {
      track('quote_blocked', { ...funnelData, reason: eka });
      form.querySelector<HTMLElement>(`[name="${eka}"]`)?.focus();
      return;
    }

    setSubmitting(true);
    setError(null);
    data.delete('files');
    for (const f of files) data.append('files', f.file, f.file.name);
    data.set('lang', lang);
    track('quote_submit', funnelData);
    try {
      const res = await fetch(ENDPOINT, { method: 'POST', body: data });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error || 'failed');
      setSubmitted(true);
      track('quote_success', funnelData);
      files.forEach((f) => URL.revokeObjectURL(f.url));
      setFiles([]);
    } catch {
      track('quote_error', funnelData);
      setError(tr.form.error);
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div ref={kiitosRef} tabIndex={-1} className="wd-paneeli wd-kiitos" role="status">
        <p>{tr.form.success}</p>
        <p><a href={`mailto:${LEAD_INBOX}`} className="wd-linkki">{LEAD_INBOX}</a></p>
      </div>
    );
  }

  const seuraavaVuosi = String(new Date().getFullYear() + 1);
  // Oletus on aina "Ei vielä tiedossa", joka lähtee tyhjänä: kyselyyn tulee vain se, minkä pari itse valitsi (Hero 25.12.2026).
  const eiValintaa = ['', lomakeTeksti('eiTiedossa', lang)] as const;

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="wd-paneeli wd-lomake">
      {/* Ansa roboteille. Nimi ei ole tavallinen kenttä, jotta selaimen automaattitäyttö ei pudota oikeaa kyselyä. */}
      <input type="text" name="lp_hpot" tabIndex={-1} autoComplete="off" aria-hidden="true" data-1p-ignore="true" data-lpignore="true" data-form-type="other" className="wd-ansa" />

      <div className="wd-lomake-rivi wd-lomake-rivi--3">
        <Kentta id="yourName" nimi={tr.form.yourName} pakollinen virhe={virheet.yourName}>
          <input id="yourName" name="yourName" autoComplete="name" required onFocus={trackStart} onInput={() => korjattu('yourName')} {...kuvaus('yourName', virheet.yourName)} />
        </Kentta>
        <Kentta id="partnerName" nimi={tr.form.partnerName}>
          <input id="partnerName" name="partnerName" autoComplete="off" onFocus={trackStart} />
        </Kentta>
        <Kentta id="country" nimi={tr.form.country}>
          <input id="country" name="country" autoComplete="country-name" placeholder={pickLocalized(L11.countryPlaceholder, lang)} onFocus={trackStart} />
        </Kentta>
        <Kentta id="email" nimi={tr.form.email} pakollinen virhe={virheet.email}>
          <input id="email" name="email" type="email" autoComplete="email" required onFocus={trackStart} onInput={() => korjattu('email')} {...kuvaus('email', virheet.email)} />
        </Kentta>
        <Kentta id="phone" nimi={tr.form.phone} ohje={tr.form.phoneHelp}>
          <input id="phone" name="phone" type="tel" autoComplete="tel" onFocus={trackStart} {...kuvaus('phone', undefined, tr.form.phoneHelp)} />
        </Kentta>
        <Kentta id="guests" nimi={tr.form.guests} ohje={tr.form.guestsHelp}>
          <input id="guests" name="guests" type="number" inputMode="numeric" min="0" max="500" placeholder="0" onFocus={trackStart} {...kuvaus('guests', undefined, tr.form.guestsHelp)} />
        </Kentta>
        <Kentta id="preferredDate" nimi={tr.form.preferredDate} ohje={tr.form.preferredDateHelp}>
          <input id="preferredDate" name="preferredDate" placeholder={pickLocalized(L11.datePlaceholder, lang).replace('2027', seuraavaVuosi)} onFocus={trackStart} {...kuvaus('preferredDate', undefined, tr.form.preferredDateHelp)} />
        </Kentta>
        <Kentta id="flexibility" nimi={tr.form.flexibility}>
          <Valinta id="flexibility" name="flexibility" onFocus={trackStart} rivit={[
            eiValintaa, ['flexFixed', tr.form.flexFixed], ['flexWeek', tr.form.flexWeek], ['flexMonth', tr.form.flexMonth], ['flexAny', tr.form.flexAny],
          ]} />
        </Kentta>
        <Kentta id="budget" nimi={tr.form.budget}>
          <Valinta id="budget" name="budget" onFocus={trackStart} rivit={[
            eiValintaa, ['budget1', tr.form.budget1], ['budget2', tr.form.budget2], ['budget3', tr.form.budget3], ['budget4', tr.form.budget4], ['budget5', tr.form.budget5],
          ]} />
        </Kentta>
        <Kentta id="weddingType" nimi={tr.form.weddingType}>
          <Valinta id="weddingType" name="weddingType" oletus={presetWeddingType} onFocus={trackStart} rivit={[eiValintaa, ...weddingTypes.map((w) => [w.slug, w.name[dataLang]] as const)]} />
        </Kentta>
        <Kentta id="location" nimi={tr.form.location}>
          <Valinta id="location" name="location" oletus={presetLocation} onFocus={trackStart} rivit={[eiValintaa, ...locations.map((l) => [l.slug, l.name[dataLang]] as const)]} />
        </Kentta>
        <Kentta id="venue" nimi={pickLocalized(L11.venueWish, lang)} ohje={pickLocalized(L11.venueWishHelp, lang)}>
          <input id="venue" name="venue" defaultValue={presetVenue || ''} placeholder={pickLocalized(L11.venueWishPlaceholder, lang)} onFocus={trackStart} {...kuvaus('venue', undefined, 'ohje')} />
        </Kentta>
      </div>

      <div className="wd-lomake-rivi">
        <Kentta id="ceremonyType" nimi={tr.form.ceremonyType} ohje={tr.form.ceremonyHelp}>
          <Valinta id="ceremonyType" name="ceremonyType" onFocus={trackStart} rivit={[
            eiValintaa, ['legal', tr.form.ceremonyLegal], ['symbolic', tr.form.ceremonySymbolic],
          ]} />
        </Kentta>
        <Kentta id="accommodation" nimi={tr.form.accommodation} ohje={tr.form.accommodationHelp}>
          <Valinta id="accommodation" name="accommodation" onFocus={trackStart} rivit={[
            eiValintaa, ['include', tr.form.accInclude], ['separate', tr.form.accSeparate],
          ]} />
        </Kentta>
      </div>

      <Kentta id="message" nimi={tr.form.message}>
        <textarea id="message" name="message" rows={5} placeholder={tr.form.messagePlaceholder} defaultValue={presetMessage} onFocus={trackStart} />
      </Kentta>

      <div className="wd-kentta">
        <p className="wd-kentta-nimi" id="tiedostot-nimi">{tr.form.attachments}</p>
        <button
          type="button"
          aria-describedby="tiedostot-nimi"
          className={dragOver ? 'wd-pudotus wd-pudotus--paalla' : 'wd-pudotus'}
          onClick={() => fileInputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={onDrop}
        >
          <b>{lomakeTeksti('valitseTiedostot', lang)}</b>
          <span>{tr.form.attachmentsHelp}</span>
        </button>
        <input ref={fileInputRef} type="file" name="files" multiple hidden tabIndex={-1} accept={ALLOWED_TYPES.join(',')} aria-label={tr.form.attachments} onChange={onFileInputChange} />
        {tiedostovirhe && <p className="wd-virhe" role="alert">{tiedostovirhe}</p>}
        {files.length > 0 && (
          <ul className="wd-liitteet">
            {files.map((f, i) => (
              <li key={f.url}>
                {f.isVideo ? <video src={f.url} muted playsInline /> : <img src={f.url} alt={f.file.name} width="400" height="400" decoding="async" />}
                <div>
                  <span title={f.file.name}>{koko(f.file.size)}</span>
                  <button type="button" onClick={() => removeFile(i)} aria-label={`${tr.form.attachmentsRemove} ${f.file.name}`}>{tr.form.attachmentsRemove}</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Vapaaehtoinen lupa, ei koskaan valmiiksi rastitettu. Näkyy meille kyselyn sähköpostissa (functions/api/lead.ts). */}
      <div className="wd-kentta">
        <label className="wd-ruutu">
          <input type="checkbox" name="shareWithHotels" value="yes" onFocus={trackStart} aria-describedby="lupa-ohje" />
          <span>{pickLocalized(TARJOUSLUPA, lang)}</span>
        </label>
        <p id="lupa-ohje" className="wd-kentta-ohje">{pickLocalized(VAPAAEHTOINEN, lang)} {pickLocalized(PALKKIOLAUSE, lang)}</p>
      </div>

      <div className="wd-kentta">
        <label className="wd-ruutu">
          <input type="checkbox" name="consent" required onFocus={trackStart} onChange={() => korjattu('consent')} {...kuvaus('consent', virheet.consent)} />
          <span>{tr.form.consent} <L to="/privacy" className="wd-linkki">{tr.legal.privacy.title}</L></span>
        </label>
        {virheet.consent && <p id="consent-virhe" className="wd-virhe" role="alert">{virheet.consent}</p>}
      </div>

      {error && <p className="wd-virhe" role="alert">{error}</p>}

      <button type="submit" disabled={submitting} className="ev-nappi ev-nappi--teko">{submitting ? tr.form.submitting : <>{tr.form.submit}<Nuoli /></>}</button>
    </form>
  );
}
