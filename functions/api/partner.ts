/**
 * Cloudflare Pages Function: POST /api/partner
 *
 * Receives a partner-network application from the PartnerForm component and
 * emails it via Resend to info@laplandvibes.com. JSON payload (no attachments).
 *
 * Env vars (Cloudflare Pages → Settings → Environment Variables):
 *   RESEND_API_KEY  — Resend API key (laplandvibe Pro account)
 *   LEAD_FROM       — verified Resend sender, e.g. "LaplandWeddings <noreply@laplandvibes.com>"
 *   PARTNER_TO      — defaults to "info@laplandvibes.com"
 */

import { escapeHtml, kirje, laatikko, linkki, nappi, otsikko, p, tiedot, valiotsikko } from '../_shared/kirje';

interface Env {
  RESEND_API_KEY?: string;
  LEAD_FROM?: string;
  PARTNER_TO?: string;
}

interface PartnerPayload {
  lp_hpot?: string;        // honeypot — must stay empty (non-autofill name)
  businessName?: string;
  contactName?: string;
  email?: string;
  phone?: string;
  website?: string;
  regions?: string;
  years?: string;
  services?: string[] | string;
  message?: string;
  lang?: string;
  consent?: boolean;
}

function bad(message: string, status = 400): Response {
  return new Response(JSON.stringify({ ok: false, error: message }), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

const SERVICE_LABELS: Record<string, string> = {
  fullPlanning: 'Full planning / coordination',
  venue: 'Venue',
  ceremony: 'Ceremony / officiant',
  catering: 'Catering & drinks',
  photography: 'Photography / video',
  accommodation: 'Accommodation',
  transfers: 'Transfers / logistics',
  decor: 'Décor / florals',
};

export function partnerHtml(d: {
  businessName: string; contactName: string; email: string; phone: string; website: string;
  regions: string; years: string; message: string; lang: string; serviceList: string[];
}): string {
  const e = escapeHtml;
  const rivit = ([
    ['Contact', e(d.contactName)],
    ['Email', linkki(e(d.email), `mailto:${e(d.email)}`)],
    ['Phone', d.phone ? linkki(e(d.phone), `tel:${e(d.phone)}`) : ''],
    ['Website', d.website ? linkki(e(d.website), /^https?:\/\//.test(d.website) ? e(d.website) : `https://${e(d.website)}`) : ''],
    ['Regions', e(d.regions)],
    ['Experience', e(d.years)],
    ['Services', e(d.serviceList.join(', '))],
    ['Language', d.lang === 'fi' ? 'Finnish' : 'English'],
  ] as Array<[string, string]>).filter(([, v]) => v);
  return kirje({
    kieli: 'en',
    nimi: 'Partner application',
    esi: `New partner application from ${e(d.businessName)}`,
    sisalto:
      p('New partner application', 15, '#BE185D', 4) + otsikko(e(d.businessName), 26, 18) +
      laatikko(tiedot(rivit)) +
      (d.message ? valiotsikko('Their message') + p(e(d.message).replace(/\r?\n/g, '<br>'), 16, '#24324A', 22) : '') +
      nappi(`Reply to ${e(d.contactName.split(/\s+/)[0] || 'them')}`, `mailto:${e(d.email)}?subject=Re%3A%20Your%20LaplandWeddings%20partner%20application`),
    ala: [`Sent from the form at ${linkki('laplandweddings.fi', 'https://laplandweddings.fi')}. Reply goes straight to the applicant.`],
  });
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!env.RESEND_API_KEY) {
    return bad('Server not configured (RESEND_API_KEY missing)', 500);
  }

  let body: PartnerPayload;
  try {
    body = await request.json();
  } catch {
    return bad('Invalid JSON');
  }

  // Honeypot — bots fill the hidden field, humans never see it. Drop silently as success.
  if (body.lp_hpot) {
    return new Response(JSON.stringify({ ok: true }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  }

  const businessName = (body.businessName || '').trim();
  const contactName = (body.contactName || '').trim();
  const email = (body.email || '').trim();

  if (!businessName) return bad('Business name is required');
  if (!contactName) return bad('Contact name is required');
  if (!email) return bad('Email is required');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return bad('Email is invalid');
  if (!body.consent) return bad('Consent required');

  const phone = (body.phone || '').trim();
  const website = (body.website || '').trim();
  const regions = (body.regions || '').trim();
  const years = (body.years || '').trim();
  const message = (body.message || '').trim();
  const lang = body.lang === 'fi' ? 'fi' : 'en';
  const services = Array.isArray(body.services) ? body.services : (body.services ? [body.services] : []);
  const serviceList = services.map((s) => SERVICE_LABELS[s] || s).filter(Boolean);

  const from = env.LEAD_FROM || 'LaplandWeddings <noreply@laplandvibes.com>';
  const to = env.PARTNER_TO || 'info@laplandvibes.com';
  const subject = `Partner application — ${businessName}`;

  const html = partnerHtml({ businessName, contactName, email, phone, website, regions, years, message, lang, serviceList });

  const resendRes = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ from, to: [to], reply_to: email, subject, html }),
  });

  if (!resendRes.ok) {
    const text = await resendRes.text();
    return new Response(JSON.stringify({ ok: false, error: 'Email gateway failed', detail: text }), {
      status: 502,
      headers: { 'Content-Type': 'application/json' },
    });
  }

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
