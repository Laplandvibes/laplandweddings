/**
 * Cloudflare Pages Function: POST /api/lead
 *
 * Receives a multipart/form-data wedding-enquiry from the LeadForm component,
 * validates payload + attachments, and emails the result via Resend to
 * info@laplandvibes.com (the LaplandVibes ecosystem-wide inbox).
 *
 * Optional confirmation email is sent back to the couple if their email is provided.
 *
 * Env vars (set in Cloudflare Pages → Settings → Environment Variables):
 *   RESEND_API_KEY   — Resend API key (laplandvibe Pro account)
 *   LEAD_FROM        — verified Resend sender, e.g. "noreply@laplandvibes.com"
 *                      (must be on a domain you have verified DKIM/SPF for)
 *   LEAD_TO          — defaults to "info@laplandvibes.com"
 *
 * Limits:
 *   - Max 5 attachments
 *   - Max 5 MB per image, 25 MB per video
 *   - Max 40 MB total payload (Resend hard limit)
 */

import { escapeHtml, kirje, laatikko, linkki, nappi, numerot, otsikko, p, tiedot, valiotsikko } from '../_shared/kirje';

interface Env {
  RESEND_API_KEY?: string;
  LEAD_FROM?: string;
  LEAD_TO?: string;
  /** From-address for the ~1h qualification follow-up (replies land here). */
  QUAL_FROM?: string;
}

const ALLOWED_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/heic',
  'image/heif',
  'video/mp4',
  'video/quicktime',
  'video/webm',
];

const MAX_FILES = 5;
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;       // 5 MB
const MAX_VIDEO_SIZE = 25 * 1024 * 1024;      // 25 MB
const MAX_TOTAL_SIZE = 38 * 1024 * 1024;      // ~38 MB (leave headroom under Resend's 40 MB)

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode.apply(null, Array.from(bytes.subarray(i, i + chunk)) as number[]);
  }
  return btoa(binary);
}

function badRequest(message: string): Response {
  return new Response(JSON.stringify({ ok: false, error: message }), {
    status: 400,
    headers: { 'Content-Type': 'application/json' },
  });
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!env.RESEND_API_KEY) {
    return new Response(JSON.stringify({ ok: false, error: 'Server not configured (RESEND_API_KEY missing)' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const contentType = request.headers.get('content-type') || '';
  if (!contentType.startsWith('multipart/form-data')) {
    return badRequest('Expected multipart/form-data');
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch (err) {
    return badRequest('Invalid form data');
  }

  // Honeypot — if the hidden field is filled, drop silently as if successful.
  // Field renamed from "company" → "lp_hpot": autofill filled "company" on real
  // human submissions and we were silently dropping genuine enquiries. We do NOT
  // also check the old "company" name — cached old clients send an autofilled
  // "company" and must NOT be dropped; the rare bot on a stale page is acceptable.
  const honey = form.get('lp_hpot');
  if (honey) {
    return new Response(JSON.stringify({ ok: true }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  }

  const get = (key: string): string => String(form.get(key) || '').trim();

  const yourName = get('yourName');
  const email = get('email');

  if (!yourName) return badRequest('Name is required');
  if (!email) return badRequest('Email is required');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return badRequest('Email is invalid');

  const partnerName = get('partnerName');
  const phone = get('phone');
  const country = get('country');
  const guests = get('guests');
  const preferredDate = get('preferredDate');
  const flexibility = get('flexibility');
  const weddingType = get('weddingType');
  const location = get('location');
  const venue = get('venue');
  const ceremonyType = get('ceremonyType');
  const accommodation = get('accommodation');
  const budget = get('budget');
  const message = get('message');
  // Parin vapaaehtoinen lupa: toiveet saa lähettää enintään kolmelle hotellille. Ilman rastia ei lähetetä kenellekään.
  const shareOk = get('shareWithHotels') === 'yes';
  const langPref = get('lang') || 'en';

  // Collect attachments. CF Pages Functions FormData entries are string | (File-like).
  // We duck-type the File-like by checking for required properties.
  type FileLike = {
    name?: string;
    size: number;
    type: string;
    arrayBuffer(): Promise<ArrayBuffer>;
  };
  const isFileLike = (v: unknown): v is FileLike =>
    !!v && typeof v === 'object' && 'arrayBuffer' in v && 'size' in v && 'type' in v &&
    typeof (v as FileLike).size === 'number' && (v as FileLike).size > 0;

  const fileEntries: FileLike[] = (form.getAll('files') as unknown[]).filter(isFileLike);
  if (fileEntries.length > MAX_FILES) {
    return badRequest(`Too many attachments (max ${MAX_FILES})`);
  }

  let totalSize = 0;
  const attachments: Array<{ filename: string; content: string }> = [];

  for (const file of fileEntries) {
    if (!ALLOWED_TYPES.includes(file.type)) {
      return badRequest(`Unsupported file type: ${file.type}`);
    }
    const isVideo = file.type.startsWith('video/');
    const limit = isVideo ? MAX_VIDEO_SIZE : MAX_IMAGE_SIZE;
    if (file.size > limit) {
      return badRequest(`File "${file.name || 'unnamed'}" exceeds the ${isVideo ? '25 MB' : '5 MB'} limit`);
    }
    totalSize += file.size;
    if (totalSize > MAX_TOTAL_SIZE) {
      return badRequest('Combined attachments exceed 38 MB');
    }
    const buffer = await file.arrayBuffer();
    attachments.push({
      filename: file.name || `attachment-${attachments.length + 1}`,
      content: arrayBufferToBase64(buffer),
    });
  }

  const subject = `New lead — ${weddingType || 'open'} · ${location || 'open'} · ${budget || '?'}`;

  const html = renderLeadNotificationEmail({
    yourName, partnerName, email, phone, country,
    guests, preferredDate, flexibility,
    weddingType, location, venue, ceremonyType, accommodation, budget,
    langPref, message, shareOk,
    attachmentCount: attachments.length,
    totalSizeMb: totalSize / 1024 / 1024,
  });

  const from = env.LEAD_FROM || 'LaplandWeddings <noreply@laplandvibes.com>';
  const to = env.LEAD_TO || 'info@laplandvibes.com';

  const resendBody = {
    from,
    to: [to],
    reply_to: email,
    subject,
    html,
    attachments: attachments.length ? attachments : undefined,
  };

  const resendRes = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(resendBody),
  });

  if (!resendRes.ok) {
    const text = await resendRes.text();
    return new Response(JSON.stringify({ ok: false, error: 'Email gateway failed', detail: text }), {
      status: 502,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  // Send confirmation to the couple (best-effort — don't fail the request if this fails)
  const firstName = yourName ? yourName.trim().split(/\s+/)[0] : '';
  const greetingFi = firstName ? `Hei ${escapeHtml(firstName)}` : 'Kiitos';
  const greetingEn = firstName ? `Hello ${escapeHtml(firstName)}` : 'Thank you';

  const confirmSubject = langPref === 'fi'
    ? 'Hääkyselynne tuli perille'
    : 'We received your wedding enquiry';

  const confirmHtml = renderConfirmEmail({ lang: langPref, shareOk, greeting: langPref === 'fi' ? greetingFi : greetingEn });

  await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [email],
      reply_to: to,
      subject: confirmSubject,
      html: confirmHtml,
    }),
  }).catch(() => {/* ignore — main email already sent */});

  // Qualification follow-up (Vesa 2026-07-10): ~1 hour after submission the
  // couple gets a short, personalised set of easy questions built from their
  // own answers. A reply = a genuinely warm lead worth a personal answer;
  // silence filters out the cold ones. Sent via Resend scheduled_at (server-
  // side schedule — fires even when nothing of ours is running). From-address
  // is info@ so replies land straight in the monitored inbox.
  try {
    const qual = buildQualificationEmail({
      lang: langPref, firstName, yourName, partnerName, country,
      weddingType, location, venue, ceremonyType, accommodation, budget,
      guests, preferredDate, flexibility, message,
    });
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: env.QUAL_FROM || 'Vesa | LaplandWeddings <info@laplandvibes.com>',
        to: [email],
        subject: qual.subject,
        html: qual.html,
        text: qual.text,
        scheduled_at: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
      }),
    });
  } catch { /* best-effort — lead notification + confirmation already delivered */ }

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};

// ---------------------------------------------------------------------------
// Qualification follow-up email (scheduled ~1h after submission)
// ---------------------------------------------------------------------------

/** Form slugs → human labels for the two languages the mail ships in. */
const TYPE_LABELS: Record<string, [string, string]> = {
  // slug: [en, fi]
  'elopement': ['an elopement for the two of you', 'kahdenkeskinen vihkiminen'],
  'northern-lights': ['a Northern Lights ceremony', 'revontulivihkiminen'],
  'snow-chapel': ['a snow chapel ceremony', 'lumikappelivihkiminen'],
  'glass-igloo': ['a glass igloo wedding', 'lasi-igluhäät'],
  'midnight-sun': ['a Midnight Sun wedding', 'yöttömän yön häät'],
  'vow-renewal': ['a vow renewal', 'lupausten uusiminen'],
};
const REGION_LABELS: Record<string, [string, string]> = {
  'rovaniemi': ['Rovaniemi', 'Rovaniemi'],
  'levi': ['Levi & Kittilä', 'Levi ja Kittilä'],
  'yllas': ['Ylläs', 'Ylläs'],
  'saariselka': ['Saariselkä & Inari', 'Saariselkä ja Inari'],
  'ruka': ['Ruka & Kuusamo', 'Ruka ja Kuusamo'],
  'pyha-luosto': ['Pyhä-Luosto', 'Pyhä-Luosto'],
  'kilpisjarvi': ['Kilpisjärvi', 'Kilpisjärvi'],
};
const BUDGET_LABELS: Record<string, string> = {
  'budget1': 'alle 5 000 € / under €5,000',
  'budget2': '5 000–15 000 €',
  'budget3': '15 000–30 000 €',
  'budget4': '30 000–60 000 €',
};

export function buildQualificationEmail(f: {
  lang: string; firstName: string; yourName: string; partnerName: string;
  country: string; weddingType: string; location: string; venue: string;
  ceremonyType: string; accommodation: string; budget: string;
  guests: string; preferredDate: string; flexibility: string; message: string;
}): { subject: string; html: string; text: string } {
  const isFi = f.lang === 'fi';
  const li = (en: string, fi: string) => (isFi ? fi : en);
  const rd = (m: Record<string, [string, string]>, k: string): string => (m[k] ? m[k][isFi ? 1 : 0] : (k || '').trim());
  const typeLabel = rd(TYPE_LABELS, f.weddingType);
  const regionLabel = rd(REGION_LABELS, f.location);
  const budgetLabel = BUDGET_LABELS[f.budget] || '';
  const hasRegion = !!(regionLabel || f.venue);
  const hasGuests = !!f.guests.trim() && !/^0+$/.test(f.guests.trim());
  const ceremonyKnown = /^(legal|symbolic)$/i.test(f.ceremonyType);
  const accomIncluded = /include/i.test(f.accommodation);
  const accomSeparate = /separate|booking/i.test(f.accommodation);

  // Original-request recap (EN/FI). The answers used to arrive detached from the
  // form data (guests, date, budget, region), so forwarding a lead lost half the
  // picture. We now carry a readable recap inside the follow-up (visible box +
  // reply template) → one reply = a complete, forward-ready lead.
  const budgetReadable: Record<string, [string, string]> = {
    budget1: ['under €5,000', 'alle 5 000 €'],
    budget2: ['€5,000–15,000', '5 000–15 000 €'],
    budget3: ['€15,000–30,000', '15 000–30 000 €'],
    budget4: ['€30,000–60,000', '30 000–60 000 €'],
    budget5: ['over €60,000', 'yli 60 000 €'],
  };
  const flexReadable: Record<string, [string, string]> = {
    flexFixed: ['fixed date', 'kiinteä päivä'],
    flexWeek: ['±1 week', '±1 viikko'],
    flexMonth: ['±1 month', '±1 kuukausi'],
    flexAny: ['flexible, whenever auroras appear', 'joustava, kun revontulet näkyvät'],
  };
  const ceremonyReadable: Record<string, [string, string]> = {
    legal: ['legally binding in Finland', 'virallinen Suomessa'],
    symbolic: ['symbolic / blessing', 'symbolinen / siunaus'],
    unsure: ['still undecided', 'vielä auki'],
  };
  const coupleName = f.partnerName ? `${f.yourName} & ${f.partnerName}` : f.yourName;
  const whereVal = [regionLabel, f.venue].filter(Boolean).join(', ');
  const dateVal = f.preferredDate
    ? `${f.preferredDate}${flexReadable[f.flexibility] ? ` (${flexReadable[f.flexibility][isFi ? 1 : 0]})` : ''}`
    : rd(flexReadable, f.flexibility);
  const recap: Array<[string, string]> = [];
  if (coupleName) recap.push([li('Couple', 'Pari'), coupleName]);
  if (f.country) recap.push([li('From', 'Kotimaa'), f.country]);
  if (typeLabel) recap.push([li('Wedding', 'Häät'), typeLabel]);
  if (whereVal) recap.push([li('Where', 'Missä'), whereVal]);
  if (hasGuests) recap.push([li('Guests', 'Vieraita'), f.guests]);
  if (dateVal) recap.push([li('Date', 'Ajankohta'), dateVal]);
  const budgetVal = rd(budgetReadable, f.budget);
  if (budgetVal) recap.push([li('Budget', 'Budjetti'), budgetVal]);
  const ceremonyVal = ceremonyReadable[f.ceremonyType]?.[isFi ? 1 : 0] || '';
  if (ceremonyVal) recap.push([li('Ceremony', 'Vihkiminen'), ceremonyVal]);

  // Each question carries a short label used in the pre-filled reply template
  // (mailto body) so answering is fill-in-the-blanks easy.
  const questions: Array<{ full: string; short: string }> = [];

  // 1) What should the day include — always (the core qualifier).
  questions.push({
    full: li(
      'Besides the ceremony itself, what would you like the day to include? For example a photographer, a dinner, huskies or reindeer, an aurora evening or a sauna.',
      'Mitä toivoisitte päivän sisältävän vihkimisen lisäksi? Esimerkiksi valokuvaaja, illallinen, huskyt tai porot, revontuli-ilta tai sauna.',
    ),
    short: li('The day should include', 'Päivään toivomme'),
  });

  // 2) Guest count — critical for planners (a budget is meaningless without it:
  //    an elopement vs 36 guests at the same € is a different wedding). Only
  //    asked when the form didn't already capture it.
  if (!hasGuests) {
    questions.push({
      full: li(
        'Will it be just the two of you, or will you have guests? A rough number is enough.',
        'Tuletteko kahdestaan vai onko mukana vieraita? Suunnilleen riittää.',
      ),
      short: li('Guests (just us / about how many)', 'Vieraita (vain me / suunnilleen montako)'),
    });
  }

  // 3) Budget scope — phrased from what they told us.
  if (budgetLabel && accomIncluded) {
    questions.push({
      full: li(
        `Is your budget (${budgetLabel}) for the wedding day itself, or for the whole trip including flights and stay for everyone?`,
        `Koskeeko budjettinne (${budgetLabel}) itse hääpäivää vai koko matkaa lentoineen ja majoituksineen kaikille?`,
      ),
      short: li('Budget is for (the wedding day / the whole trip)', 'Budjetti koskee (hääpäivää / koko matkaa)'),
    });
  } else if (budgetLabel && accomSeparate) {
    questions.push({
      full: li(
        `Is your budget (${budgetLabel}) for the wedding itself, with travel and accommodation booked separately?`,
        `Koskeeko budjettinne (${budgetLabel}) itse häitä, ja hoituvatko matkat ja majoitus erikseen?`,
      ),
      short: li('Budget is for the wedding only (yes / no)', 'Budjetti koskee vain häitä (kyllä / ei)'),
    });
  } else {
    questions.push({
      full: li(
        'Do you have a rough budget in mind, and should it include flights and accommodation?',
        'Minkä suuruinen budjetti teillä on suunnilleen, ja sisältyvätkö siihen lennot ja majoitus?',
      ),
      short: li('Rough budget, and does it include flights and stay', 'Budjetti, ja sisältyvätkö lennot ja majoitus'),
    });
  }

  // 4) Region — only if they left it open.
  if (!hasRegion) {
    questions.push({
      full: li(
        'Is there a part of Lapland you are drawn to? For example Rovaniemi, Levi, Saariselkä or somewhere quieter.',
        'Mikä osa Lappia kiinnostaa teitä eniten? Esimerkiksi Rovaniemi, Levi, Saariselkä tai jokin rauhallisempi paikka.',
      ),
      short: li('Preferred area', 'Toivottu alue'),
    });
  }

  // 5) Legal vs symbolic.
  if (!ceremonyKnown) questions.push({
    full: li(
      'Would you like a legally binding ceremony in Finland or a symbolic celebration? For a legal ceremony, the official requirements must be checked with Finland’s Digital and Population Data Services Agency.',
      'Haluatteko Suomessa laillisen vihkimisen vai symbolisen juhlahetken? Virallisen vihkimisen vaatimukset tarkistetaan Digi- ja väestötietovirastolta.',
    ),
    short: li('Legal or symbolic ceremony', 'Virallinen vai symbolinen vihkiminen'),
  });

  // 6) Date firmness OR their story — whichever adds more.
  if (f.preferredDate) {
    questions.push({
      full: li(
        f.flexibility ? 'How many days would you like to stay in Lapland?' : `How flexible is your date (${f.preferredDate}), and how many days would you like to stay?`,
        f.flexibility ? 'Kuinka monta päivää haluaisitte viipyä Lapissa?' : `Joustaako ajankohtanne (${f.preferredDate}), ja kuinka monta päivää haluaisitte viipyä?`,
      ),
      short: li('How flexible our date is, and how many days we stay', 'Ajankohdan jousto ja matkan kesto'),
    });
  }
  if ((f.message || '').trim().length < 80 && questions.length < 5) {
    questions.push({
      full: li(
        'Tell me a little about you two. How do you picture the day?',
        'Kertokaa vähän itsestänne. Millaisen hääpäivän haluaisitte?',
      ),
      short: li('About us and the day we want', 'Meistä ja hääpäivästä, jonka haluaisimme'),
    });
  }

  const qs = questions.slice(0, 5);

  // Pre-filled reply template: one tap opens a compose window with numbered
  // blanks (mailto body). Short labels keep the URL well under client limits.
  const replySubject = li('Answers about our Lapland wedding', 'Vastaukset häistämme Lapissa');
  const replyTemplate = qs.map((q, i) => `${i + 1}. ${q.short}:\n`).join('\n');
  // The recap rides along at the bottom of the reply so a submitted answer email
  // is self-contained (original enquiry + answers).
  const recapPlain = recap.map(([k, v]) => `${k}: ${v}`).join('\n');
  const recapDivider = li(
    'Your enquiry, for reference (no need to edit)',
    'Kyselynne muistiksi (ei tarvitse muokata)',
  );
  const mailtoBody =
    replyTemplate + '\n' + li('Anything else on your mind:', 'Muuta mielessä:') + '\n\n' +
    recapDivider + '\n' + recapPlain + '\n';
  const mailtoHref =
    'mailto:info@laplandvibes.com' +
    `?subject=${encodeURIComponent(replySubject)}` +
    `&body=${encodeURIComponent(mailtoBody)}`;
  const answerCta = li('Answer the questions', 'Vastaa kysymyksiin');
  const answerHint = li(
    'The button opens a reply with the questions filled in. You can also just reply in your own words.',
    'Napista aukeaa vastaus, jossa kysymykset ovat valmiina. Voitte myös vastata tähän viestiin omin sanoin.',
  );

  // Planning links — the network sites most useful while they wait.
  const planTitle = li('Helpful while you plan', 'Avuksi suunnitteluun');
  const planLinks: Array<[string, string, string]> = [
    ['https://laplandstays.com', li('Stays', 'Majoitus'), li('Glass igloos, cabins and hotels for you and your guests', 'Lasi-iglut, mökit ja hotellit teille ja vieraillenne')],
    ['https://laplandactivities.fi', li('Activities', 'Aktiviteetit'), li('Huskies, reindeer, snowmobiles and aurora tours', 'Huskyt, porot, moottorikelkat ja revontuliretket')],
    ['https://laplandtransport.com', li('Getting there', 'Matkustaminen'), li('Flights, transfers and getting around Lapland', 'Lennot, siirtymät ja liikkuminen Lapissa')],
  ];

  const greeting = f.firstName
    ? li(`Hi ${f.firstName},`, `Hei ${f.firstName},`)
    : li('Hi,', 'Hei,');

  const opener = li(
    'Thank you for telling me about your wedding plans. This message is sent automatically, but I read your enquiry myself and reply to you personally.',
    'Kiitos, että kerroitte hääsuunnitelmistanne. Tämä viesti lähtee automaattisesti, mutta luen kyselynne itse ja vastaan teille henkilökohtaisesti.',
  );

  const why = li(
    'A few more details help me suggest options that suit you.',
    'Muutama lisätieto auttaa minua ehdottamaan teille sopivia vaihtoehtoja.',
  );
  const outro = li(
    'I go through your wishes and help you compare venues and services. Prices, availability and bookings are agreed directly with the providers.',
    'Käyn toiveenne läpi ja autan vertailemaan paikkoja ja palveluja. Hinnat, saatavuus ja varaukset sovitaan suoraan palveluntarjoajien kanssa.',
  );
  // Expectation management (Vesa 2026-07-10): the service language is English
  // (+ Finnish): say it out loud so no one expects a reply in e.g. German.
  const langNote = li(
    'I reply in English and Finnish.',
    'Vastaan suomeksi ja englanniksi.',
  );
  const subject = li(
    'A few questions about your Lapland wedding',
    'Muutama kysymys häistänne Lapissa',
  );

  const text =
`${greeting}

${opener}

${why}

${qs.map((q, i) => `${i + 1}. ${q.full}`).join('\n')}

${li('You can copy this into your reply and fill it in.', 'Voitte kopioida tämän vastaukseen ja täyttää kohdat.')}

${replyTemplate}
${recapDivider}
${recapPlain}

${outro}

${langNote}

${planTitle}:
${planLinks.map(([url, name, desc]) => `${name}\n${desc}\n${url}`).join('\n')}

${li('Warmly,', 'Lämpimin terveisin,')}
Vesa Pesola
LaplandWeddings, ${li('part of the LaplandVibes network', 'osa LaplandVibes-verkostoa')}
info@laplandvibes.com
laplandweddings.fi`;

  const esc = escapeHtml;
  const html = kirje({
    kieli: isFi ? 'fi' : 'en',
    nimi: 'LaplandWeddings',
    esi: esc(why),
    sisalto:
      p(esc(greeting)) + p(esc(opener)) + p(esc(why), 16, '#24324A', 18) +
      numerot(qs.map((q) => esc(q.full))) +
      // mailto avaa vastauksen, jossa kysymykset ovat valmiina
      nappi(esc(answerCta), escapeHtml(mailtoHref), 12) +
      p(esc(answerHint), 15, '#3F5068', 24) +
      laatikko(valiotsikko(esc(li('What you told me', 'Tämän kerroitte'))) + tiedot(recap.map(([k, v]) => [esc(k), esc(v)]))) +
      p(esc(outro), 16, '#24324A', 10) + p(esc(langNote), 16, '#24324A', 24) +
      laatikko(valiotsikko(esc(planTitle)) + planLinks.map(([url, name, desc]) => p(`${linkki(esc(name), url)}<br>${esc(desc)}`, 15, '#24324A', 12)).join('')) +
      p(`${esc(li('Warmly,', 'Lämpimin terveisin,'))}<br><strong style="color:#0F172A">Vesa Pesola</strong>`),
    ala: [
      `LaplandWeddings, ${esc(li('part of the LaplandVibes network', 'osa LaplandVibes-verkostoa'))}`,
      `${linkki('laplandweddings.fi', isFi ? 'https://laplandweddings.fi/fi/' : 'https://laplandweddings.fi/')} &nbsp; ${linkki('info@laplandvibes.com', 'mailto:info@laplandvibes.com')}`,
    ],
  });

  return { subject, html, text };
}

interface LeadEmailData {
  yourName: string; partnerName: string; email: string; phone: string;
  country: string; guests: string; preferredDate: string; flexibility: string;
  weddingType: string; location: string; venue: string;
  ceremonyType: string; accommodation: string; budget: string;
  langPref: string; message: string; shareOk: boolean;
  attachmentCount: number; totalSizeMb: number;
}

export function renderLeadNotificationEmail(d: LeadEmailData): string {
  const budgetLabels: Record<string, { label: string; tier: number }> = {
    budget1: { label: 'Under €5 000', tier: 1 },
    budget2: { label: '€5 000 – €15 000', tier: 2 },
    budget3: { label: '€15 000 – €30 000', tier: 3 },
    budget4: { label: '€30 000 – €60 000', tier: 4 },
    budget5: { label: 'Over €60 000', tier: 5 },
  };
  const flexLabels: Record<string, string> = {
    flexFixed: 'Fixed date',
    flexWeek: '±1 week',
    flexMonth: '±1 month',
    flexAny: 'Whenever auroras come out',
  };
  const typeLabels: Record<string, string> = {
    'northern-lights': 'Northern Lights',
    'snow-chapel': 'Snow Chapel',
    'glass-igloo': 'Glass Igloo',
    'midnight-sun': 'Midnight Sun',
    'elopement': 'Elopement / 2-person',
    'vow-renewal': 'Vow Renewal',
  };
  const locationLabels: Record<string, string> = {
    'rovaniemi': 'Rovaniemi',
    'saariselka': 'Saariselkä & Inari',
    'levi': 'Levi & Kittilä',
    'yllas': 'Ylläs',
    'pyha-luosto': 'Pyhä-Luosto',
    'kilpisjarvi': 'Kilpisjärvi',
  };
  const ceremonyLabels: Record<string, string> = {
    legal: 'Legally binding in Finland, needs DVV paperwork',
    symbolic: 'Symbolic or blessing, no paperwork',
    unsure: 'Not sure yet, wants advice',
  };
  const accommodationLabels: Record<string, string> = {
    include: 'Include in budget',
    separate: 'Booking separately',
    unsure: 'Not sure',
  };

  const budgetInfo = budgetLabels[d.budget] || { label: d.budget || 'Not given', tier: 0 };
  const couple = d.partnerName ? `${escapeHtml(d.yourName)} &amp; ${escapeHtml(d.partnerName)}` : escapeHtml(d.yourName);
  const flex = flexLabels[d.flexibility] || '';
  const wt = typeLabels[d.weddingType] || (d.weddingType ? escapeHtml(d.weddingType) : '');
  const loc = locationLabels[d.location] || (d.location ? escapeHtml(d.location) : '');
  const ceremony = ceremonyLabels[d.ceremonyType] || '';
  const accom = accommodationLabels[d.accommodation] || '';

  // Tyhjät kentät jätetään pois.
  const rivit: Array<[string, string]> = ([
    ['Email', linkki(escapeHtml(d.email), `mailto:${escapeHtml(d.email)}`)],
    ['Phone', d.phone ? linkki(escapeHtml(d.phone), `tel:${escapeHtml(d.phone)}`) : ''],
    ['Country', escapeHtml(d.country)],
    ['Type', wt],
    ['Ceremony', ceremony],
    ['Region', loc],
    ['Venue', escapeHtml(d.venue)],
    ['Guests', escapeHtml(d.guests)],
    ['Date', [escapeHtml(d.preferredDate), flex].filter(Boolean).join(', ')],
    ['Budget', escapeHtml(budgetInfo.label)],
    ['Stay', accom],
    ['Hotel quotes', d.shareOk
      ? 'YES, the couple lets us send their wishes to up to three hotels and ask for an offer'
      : 'NO, do not send their details to any hotel'],
    ['Language', d.langPref === 'fi' ? 'Finnish' : 'English'],
    ['Attachments', d.attachmentCount > 0 ? `${d.attachmentCount} file(s), ${d.totalSizeMb.toFixed(1)} MB` : ''],
  ] as Array<[string, string]>).filter(([, v]) => v);

  return kirje({
    kieli: 'en',
    nimi: 'New lead',
    esi: `New wedding enquiry from ${couple}`,
    sisalto:
      p('New wedding enquiry', 15, '#BE185D', 4) + otsikko(couple, 26, 18) +
      laatikko(tiedot(rivit)) +
      (d.message ? valiotsikko('Their message') + p(escapeHtml(d.message).replace(/\r?\n/g, '<br>'), 16, '#24324A', 22) : '') +
      nappi(`Reply to ${escapeHtml(d.yourName.split(/\s+/)[0] || 'the couple')}`, `mailto:${escapeHtml(d.email)}?subject=Re%3A%20Your%20Lapland%20wedding%20enquiry`),
    ala: [`Sent from the form at ${linkki('laplandweddings.fi', 'https://laplandweddings.fi')}. Reply goes straight to the couple.`],
  });
}

export function renderConfirmEmail({ lang, greeting, shareOk }: { lang: string; greeting: string; shareOk: boolean }): string {
  const isFi = lang === 'fi';
  // Hero image — own brand asset hosted on our domain (JPG for broadest
  // mail-client support; never hotlink third-party photography).
  const heroImage = 'https://laplandweddings.fi/images/heroes/couple-snow-trail-px19478687.jpg';
  const heroAlt = isFi
    ? 'Pari kävelee käsi kädessä lumisella metsätiellä'
    : 'A couple walking hand in hand along a snowy forest path';

  const eyebrow = isFi ? 'Vahvistus tiedustelusta' : 'Enquiry confirmed';
  const heroLine = isFi
    ? 'Kysely tuli perille, ja luemme sen itse.'
    : 'Your enquiry has arrived, and we read it ourselves.';

  const valueProps = isFi
    ? [
        ['Maksuton, eikä sido mihinkään', 'Ette maksa meille mitään. Jos varaatte häät kauttamme, hotelli voi maksaa meille palkkion. Sovimme siitä vain, jos hinta on teille sama kuin suoraan hotellilta.'],
        ['Vastaamme itse', shareOk
          ? 'Annoitte luvan, joten voimme lähettää toiveenne enintään kolmelle hotellille ja pyytää tarjouksen. Emme voi luvata, että hotelli vastaa tai että päivä on vapaa.'
          : 'Kerromme, mitkä paikat sopivat toiveisiinne ja mistä tarjouksia kannattaa pyytää. Emme lähetä tietojanne kenellekään ilman lupaanne.'],
        ['Tiedot lähteineen', 'Sivuston hinnat ja tiedot on luettu yritysten omilta sivuilta, ja lähde on merkitty.'],
      ]
    : [
        ['Free and without commitment', 'You pay us nothing. If you book your wedding through us, the hotel may pay us a commission. We only agree to that when your price stays the same as booking directly.'],
        ['We reply ourselves', shareOk
          ? 'You gave us permission, so we can send your wishes to up to three hotels and ask for an offer. We cannot promise that a hotel replies or that your date is free.'
          : 'We tell you which venues fit your plans and where to ask for quotes. We send your details to no one without your permission.'],
        ['Sourced information', 'Prices and details on the site are read from the businesses’ own pages, with the source shown.'],
      ];

  const stepsTitle = isFi ? 'Mitä seuraavaksi' : 'What happens next';
  const steps = isFi
    ? [
        ['1', 'Noin tunnin kuluttua muutama kysymys', 'Saatte sähköpostin, jossa on muutama tarkentava kysymys. Voitte vastata suoraan siihen viestiin.'],
        ['2', 'Vastaamme henkilökohtaisesti', 'Kun tiedämme enemmän, kerromme, mitkä paikat ja palvelut sopivat teille ja keneen kannattaa olla yhteydessä.'],
        ['3', 'Te päätätte', 'Sovitte ja varaatte suoraan hääpaikan ja palveluiden kanssa.'],
      ]
    : [
        ['1', 'In about an hour, a few questions', 'You get an email with a few follow-up questions. You can simply reply to it.'],
        ['2', 'We reply personally', 'Once we know more, we tell you which venues and services fit you, and who to contact.'],
        ['3', 'You decide', 'You agree and book directly with the venue and the services.'],
      ];

  const networkTitle = isFi ? 'Vinkkejä myös muuhun matkaanne' : 'Ideas for the rest of your trip';
  const networkP = isFi
    ? 'LaplandWeddings on osa LaplandVibes-verkostoa. Löydätte sieltä majoitusta, aktiviteetteja, ravintoloita ja autovuokrausta teille ja vieraillenne.'
    : 'LaplandWeddings is part of the LaplandVibes network. You will find lodging, activities, dining and car rental for you and your guests.';

  const networkLinks: Array<[string, string, string]> = [
    [isFi ? 'Majoitus' : 'Stays', 'https://laplandstays.com', isFi ? 'Lasi-iglut, hotellit, mökit vieraille' : 'Glass igloos, hotels, cabins for guests'],
    [isFi ? 'Aktiviteetit' : 'Activities', 'https://laplandactivities.fi', isFi ? 'Husky, poro, moottorikelkka, revontuliretket' : 'Husky, reindeer, snowmobile, aurora tours'],
    [isFi ? 'Ravintolat' : 'Dining', 'https://laplanddining.com', isFi ? 'Lapin keittiö, fine dining, polttarit' : 'Lapland cuisine, fine dining, hen & stag nights'],
    [isFi ? 'Autovuokraus' : 'Car rental', 'https://laplandcarrental.com', isFi ? 'Suoraan lentokentältä' : 'Straight from the airport'],
  ];

  const ctaTitle = isFi ? 'Selatkaa hotelleja sillä välin' : 'Browse Lapland venues while you wait';
  // "Verified" implied we had vetted or partnered with these venues; we have no
  // agreement with any of them (Vesa 2026-07-28). Em dash also removed, it is
  // banned in LV copy.
  const ctaP = isFi
    ? '19 hotellia ja paikkaa. Seitsemän järjestää häitä itse, muilta kysymme puolestanne, onnistuvatko häät.'
    : '19 hotels and places. Seven of them arrange weddings themselves. At the others, we ask on your behalf whether a wedding is possible.';
  const ctaButton = isFi ? 'Katsokaa hotellit' : 'Browse venues';

  const ps = isFi
    ? 'Sillä välin voitte ladata maksuttoman <a href="https://laplandweddings.fi/fi/checklist/dvv-foreign-couples/" style="color:#002F6C;font-weight:600;text-decoration:underline">Lapin häiden muistilistan</a>, jonka mukana saatte myös suunnitteluvinkkimme sähköpostiinne.'
    : 'In the meantime, grab our free <a href="https://laplandweddings.fi/checklist/dvv-foreign-couples/" style="color:#002F6C;font-weight:600;text-decoration:underline">Lapland wedding checklist</a>, which also signs you up for our occasional planning tips.';

  const sig = isFi
    ? 'LaPeso Oy, LaplandVibes-verkosto'
    : 'LaPeso Oy, LaplandVibes network';

  const koti = isFi ? 'https://laplandweddings.fi/fi/' : 'https://laplandweddings.fi/';
  return kirje({
    kieli: isFi ? 'fi' : 'en',
    nimi: eyebrow,
    esi: heroLine,
    kuva: { src: heroImage, alt: heroAlt },
    sisalto:
      otsikko(greeting) +
      p(isFi
        ? 'Saimme hääkyselynne, kiitos. Kysely tuli suoraan meille, ja <strong>vastaamme teille henkilökohtaisesti</strong>. Vastauksemme on oma arviomme siitä, mikä teille sopii.'
        : 'We received your Lapland wedding enquiry, thank you. It came straight to us, and <strong>we will reply to you personally</strong>. Our reply is our own view of what fits you.', 16, '#24324A', 24) +
      valiotsikko(stepsTitle, 12) +
      numerot(steps.map(([, t, d]) => `<strong style="color:#0F172A">${t}</strong><br>${d}`), 14) +
      laatikko(valueProps.map(([t, d]) => p(`<strong style="color:#002F6C">${t}</strong><br>${d}`, 15, '#24324A', 12)).join('')) +
      valiotsikko(ctaTitle, 6) + p(ctaP) + nappi(ctaButton, `${koti}venues/`, 26) +
      laatikko(valiotsikko(networkTitle, 6) + p(networkP, 15, '#24324A', 14) +
        networkLinks.map(([n, u, d]) => p(`${linkki(n, u)}<br>${d}`, 15, '#24324A', 12)).join('')) +
      p(ps),
    ala: [sig, `${linkki('laplandweddings.fi', koti)} &nbsp; ${linkki('info@laplandvibes.com', 'mailto:info@laplandvibes.com')}`],
  });
}

export const onRequestOptions: PagesFunction = async () => {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
};
