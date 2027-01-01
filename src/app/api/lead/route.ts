import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// Server-side lead delivery.
//
// Odoo ingests leads by polling the leads@quicksignage.com.au mailbox over
// IMAP (see ODOO-LEAD-SETUP.md), so a real email has to arrive there. This
// used to be done by FormSubmit, whose domain was suspended by its registrar
// on/before 1 Jan 2027 — leads stopped reaching Odoo entirely.
//
// Sending the mail ourselves removes the third-party relay from the chain: it
// goes out through the business's own mailbox, so there is nothing to go dark.
// The credentials live in Vercel environment variables and never reach the
// browser, which is why this needs a route rather than client-side code.

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const LEADS_EMAIL = 'leads@quicksignage.com.au';

// Also posted to GHL so the CRM keeps its copy. Same URL the client used.
const GHL_WEBHOOK_URL =
  process.env.GHL_WEBHOOK_URL ||
  'https://services.leadconnectorhq.com/hooks/Udy7ARsRVnfeTOX58Hqj/webhook-trigger/dTn2vGWJW3lABDXYeixH';

const SMTP_HOST = process.env.SMTP_HOST;
const SMTP_PORT = Number(process.env.SMTP_PORT || 587);
const SMTP_USER = process.env.SMTP_USER;
const SMTP_PASS = process.env.SMTP_PASS;
const SMTP_FROM = process.env.SMTP_FROM || SMTP_USER;

// Odoo's "Parse Website Lead Fields" cron (ID 66) pattern-matches these
// labels out of the body, so the order and spelling matter. Anything not
// listed is appended afterwards rather than dropped.
const FIELD_ORDER = [
  'Source',
  'Request Type',
  'Name',
  'Company',
  'Email',
  'Phone',
  'Business Type',
  'Package',
  'Selected Items',
  'Working Towards',
  'Best Time To Call',
  'Details',
  'Package Summary',
];

function buildBody(payload: Record<string, string>): string {
  const lines: string[] = [];
  for (const key of FIELD_ORDER) {
    if (payload[key]) lines.push(`${key}: ${payload[key]}`);
  }
  for (const [key, value] of Object.entries(payload)) {
    if (!key.startsWith('_') && !FIELD_ORDER.includes(key) && value) {
      lines.push(`${key}: ${value}`);
    }
  }
  return lines.join('\n');
}

async function sendToGhl(payload: Record<string, string>): Promise<void> {
  const response = await fetch(GHL_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error(`GHL responded ${response.status}`);
}

// The mail server's certificate only validates for the apex hostname
// (quicksignage.com.au) — mail.* and webmail.* both fail verification. That
// apex is exactly the name moving to Vercel at the DNS cutover, so SMTP is
// addressed by IP instead, which no DNS change can break.
//
// Connecting by IP means the certificate name can never match, so we try a
// verified connection first and only fall back to an unverified one. The
// session is still TLS-encrypted either way; the fallback drops the identity
// check on a fixed IP inside the same hosting provider. Point SMTP_HOST at a
// covered hostname (e.g. after running AutoSSL for mail.*) and the verified
// path is used automatically.
async function sendEmail(payload: Record<string, string>): Promise<void> {
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    throw new Error('SMTP is not configured');
  }

  const message = {
    from: SMTP_FROM,
    to: LEADS_EMAIL,
    replyTo: payload.Email || undefined,
    subject: payload._subject || `New lead — ${payload.Name || 'Website enquiry'} — Quick Signage`,
    text: buildBody(payload),
  };

  const base = {
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: SMTP_PORT === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
  };

  try {
    await nodemailer.createTransport(base).sendMail(message);
  } catch (verifiedError) {
    console.warn('Verified SMTP failed, retrying without certificate verification', String(verifiedError));
    await nodemailer
      .createTransport({ ...base, tls: { rejectUnauthorized: false, servername: 'quicksignage.com.au' } })
      .sendMail(message);
  }
}

export async function POST(request: Request) {
  let payload: Record<string, string>;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON' }, { status: 400 });
  }

  // Deliver to both. A lead is accepted if either lands, and the response says
  // which succeeded so failures are visible rather than silent.
  const [email, crm] = await Promise.allSettled([sendEmail(payload), sendToGhl(payload)]);

  const delivered = {
    email: email.status === 'fulfilled',
    crm: crm.status === 'fulfilled',
  };

  if (!delivered.email && !delivered.crm) {
    console.error('Lead delivery failed on every route', {
      email: email.status === 'rejected' ? String(email.reason) : null,
      crm: crm.status === 'rejected' ? String(crm.reason) : null,
    });
    return NextResponse.json({ ok: false, delivered }, { status: 502 });
  }

  if (!delivered.email) {
    console.warn('Lead reached the CRM but not the Odoo mailbox', {
      reason: email.status === 'rejected' ? String(email.reason) : null,
    });
  }

  return NextResponse.json({ ok: true, delivered });
}
