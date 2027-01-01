/**
 * Cloudflare Pages Function: POST /api/newsletter
 *
 * Subscribes the email to the shared LaplandVibes Resend audience and
 * sends a welcome email with the DVV checklist PDF link.
 *
 * Returns { ok: true } on success — the client then unlocks the checklist
 * content. The submitter receives the welcome email containing the
 * permanent /checklist/dvv-foreign-couples URL.
 *
 * Env vars (Cloudflare Pages → Settings → Environment Variables):
 *   RESEND_API_KEY        — laplandvibe Pro account
 *   RESEND_AUDIENCE_ID    — shared LV audience (default: 3b9d288a-d18d-45cb-b9ee-dad6a4c97da4)
 *   LEAD_FROM             — verified Resend sender, e.g. "LaplandWeddings <noreply@laplandvibes.com>"
 */

import { escapeHtml, kirje, linkki, nappi, otsikko, p } from '../_shared/kirje';

interface Env {
  RESEND_API_KEY?: string;
  RESEND_AUDIENCE_ID?: string;
  LEAD_FROM?: string;
}

const DEFAULT_AUDIENCE_ID = '3b9d288a-d18d-45cb-b9ee-dad6a4c97da4';

function bad(message: string, status = 400): Response {
  return new Response(JSON.stringify({ ok: false, error: message }), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export function welcomeHtml(lang: string, firstName: string): string {
  const isFi = lang === 'fi';
  const koti = `https://laplandweddings.fi${isFi ? '/fi' : ''}/`;
  const nimi = escapeHtml(firstName);
  return kirje({
    kieli: isFi ? 'fi' : 'en',
    nimi: 'LaplandWeddings',
    esi: isFi ? 'Häiden muistilista on tässä.' : 'Your wedding checklist is here.',
    sisalto:
      otsikko(isFi ? (nimi ? `Hei ${nimi}` : 'Tervetuloa') : (nimi ? `Hello ${nimi}` : 'Welcome')) +
      p(isFi
        ? 'Kiitos, että liityit listalle. Lähetämme silloin tällöin vinkkejä Lapin häiden suunnitteluun.'
        : 'Thanks for joining the list. We send occasional tips for planning a wedding in Lapland.') +
      p(isFi
        ? 'Tästä pääset muistilistaan, jossa on virallisen vihkimisen vaiheet ja paperit.'
        : 'Here is the checklist with the steps and papers for a legal ceremony in Finland.', 16, '#24324A', 20) +
      nappi(isFi ? 'Avaa muistilista' : 'Open the checklist', `${koti}checklist/dvv-foreign-couples/`) +
      p(isFi
        ? 'Sivun voi tulostaa tai tallentaa PDF-tiedostoksi selaimen tulostusvalikosta.'
        : 'You can print the page or save it as a PDF from your browser\u2019s print menu.', 15, '#3F5068', 16),
    ala: [
      isFi ? 'LaPeso Oy, LaplandVibes-verkosto' : 'LaPeso Oy, LaplandVibes network',
      `${linkki('laplandweddings.fi', koti)} &nbsp; ${linkki('info@laplandvibes.com', 'mailto:info@laplandvibes.com')}`,
    ],
  });
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!env.RESEND_API_KEY) {
    return bad('Server not configured (RESEND_API_KEY missing)', 500);
  }

  let body: { email?: string; firstName?: string; lang?: string; consent?: boolean };
  try {
    body = await request.json();
  } catch {
    return bad('Invalid JSON');
  }

  const email = (body.email || '').trim();
  const firstName = (body.firstName || '').trim().slice(0, 40);
  const lang = body.lang === 'fi' ? 'fi' : 'en';

  if (!email) return bad('Email required');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return bad('Invalid email');
  if (!body.consent) return bad('Consent required');

  const audienceId = env.RESEND_AUDIENCE_ID || DEFAULT_AUDIENCE_ID;
  const from = env.LEAD_FROM || 'LaplandWeddings <noreply@laplandvibes.com>';

  // 1) Add to Resend audience (idempotent — Resend ignores duplicates with 200/201)
  const audienceRes = await fetch(`https://api.resend.com/audiences/${audienceId}/contacts`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, first_name: firstName, unsubscribed: false }),
  });

  if (!audienceRes.ok && audienceRes.status !== 422) {
    // 422 typically means already subscribed — treat as success
    const text = await audienceRes.text();
    return new Response(JSON.stringify({ ok: false, error: 'Audience add failed', detail: text }), {
      status: 502,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  // 2) Send welcome email with checklist link (best-effort)
  const subject = lang === 'fi'
    ? 'Häiden muistilista on tässä'
    : 'Your wedding checklist is here';

  await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [email],
      reply_to: 'info@laplandvibes.com',
      subject,
      html: welcomeHtml(lang, firstName),
    }),
  }).catch(() => {/* silent */});

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};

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
