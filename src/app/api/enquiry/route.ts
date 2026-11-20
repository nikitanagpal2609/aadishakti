import { NextResponse } from 'next/server';
import { SERVICE_OPTIONS } from '@/lib/site';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/* ------------------------------------------------------------------------------------------------
   POST /api/enquiry
   Receives the contact form, validates it on the server (never trust the browser), and emails it
   through Resend using a key that only exists in server environment variables.

   Required env vars (see .env.example):  RESEND_API_KEY   ENQUIRY_TO   ENQUIRY_FROM
------------------------------------------------------------------------------------------------- */

const MAX_BODY = 10_000; // bytes of JSON accepted
const WINDOW_MS = 10 * 60 * 1000; // rate-limit window
const MAX_PER_WINDOW = 5; // submissions per IP per window

// Best-effort limiter. On serverless this map lives per warm instance, so use Upstash/Vercel KV for strict limits.
const hits = new Map<string, number[]>();

function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  return recent.length > MAX_PER_WINDOW;
}

const json = (body: Record<string, unknown>, status = 200) =>
  NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);

// remove control characters (keeps \n and \t in the free-text message only)
const clean = (v: unknown, max: number, keepNewlines = false): string => {
  if (typeof v !== 'string') return '';
  const re = keepNewlines ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g;
  return v.replace(re, ' ').trim().slice(0, max);
};

export async function POST(req: Request) {
  // 1. Same-origin only (blocks cross-site form posts)
  const origin = req.headers.get('origin');
  const host = req.headers.get('x-forwarded-host') ?? req.headers.get('host');
  try {
    if (!origin || !host || new URL(origin).host !== host) return json({ ok: false, error: 'forbidden' }, 403);
  } catch {
    return json({ ok: false, error: 'forbidden' }, 403);
  }

  // 2. Content type and size
  if (!(req.headers.get('content-type') ?? '').toLowerCase().startsWith('application/json')) {
    return json({ ok: false, error: 'unsupported' }, 415);
  }
  const raw = await req.text();
  if (raw.length > MAX_BODY) return json({ ok: false, error: 'too_large' }, 413);

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) throw new Error('shape');
    body = parsed as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: 'invalid' }, 400);
  }

  // 3. Honeypot: bots fill the hidden field. Pretend success so they do not retry.
  if (typeof body.website === 'string' && body.website !== '') return json({ ok: true });

  // 4. Rate limit
  const ip = (req.headers.get('x-forwarded-for') ?? 'unknown').split(',')[0].trim() || 'unknown';
  if (limited(ip)) return json({ ok: false, error: 'rate_limited' }, 429);

  // 5. Validate and sanitise every field on the server
  const name = clean(body.name, 80);
  const organisation = clean(body.organisation, 120);
  const email = clean(body.email, 120);
  const phone = clean(body.phone, 20);
  const message = clean(body.message, 2000, true);
  const service = (SERVICE_OPTIONS as readonly string[]).includes(String(body.service)) ? String(body.service) : 'Something else';

  const problems =
    name.length < 2 ||
    !/^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/.test(email) ||
    (phone !== '' && !/^[0-9+()\-\s]{7,20}$/.test(phone)) ||
    message.length < 10;
  if (problems) return json({ ok: false, error: 'invalid' }, 400);

  // 6. Send
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO;
  const from = process.env.ENQUIRY_FROM || 'Aadi Shakti Website <onboarding@resend.dev>';
  if (!apiKey || !to) {
    console.error('[enquiry] RESEND_API_KEY or ENQUIRY_TO is not set');
    return json({ ok: false, error: 'not_configured' }, 503);
  }

  const text = [
    'New website enquiry',
    '',
    `Name: ${name}`,
    `Organisation: ${organisation || '-'}`,
    `Email: ${email}`,
    `Phone: ${phone || '-'}`,
    `Service: ${service}`,
    '',
    message,
  ].join('\n');
  const rows: [string, string][] = [
    ['Name', name],
    ['Organisation', organisation || '-'],
    ['Email', email],
    ['Phone', phone || '-'],
    ['Service', service],
  ];
  const html =
    '<h2 style="font-family:Arial,sans-serif;color:#8E1218">New website enquiry</h2>' +
    '<table style="font-family:Arial,sans-serif;font-size:15px;border-collapse:collapse">' +
    rows.map(([k, v]) => `<tr><td style="padding:4px 14px 4px 0;color:#555">${k}</td><td><b>${escapeHtml(v)}</b></td></tr>`).join('') +
    '</table>' +
    `<p style="font-family:Arial,sans-serif;font-size:15px;white-space:pre-wrap;border-left:4px solid #E8601A;padding-left:12px">${escapeHtml(message)}</p>`;

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 10_000);
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: 'New website enquiry | Aadi Shakti Enterprises', // static: no user input in headers
        text,
        html,
      }),
      signal: ctrl.signal,
    });
    if (!res.ok) {
      console.error('[enquiry] Resend responded', res.status, (await res.text()).slice(0, 300));
      return json({ ok: false, error: 'send_failed' }, 502);
    }
    return json({ ok: true });
  } catch (err) {
    console.error('[enquiry] send error', err instanceof Error ? err.message : err);
    return json({ ok: false, error: 'send_failed' }, 502);
  } finally {
    clearTimeout(timer);
  }
}

// Anything but POST is not allowed
export async function GET() {
  return json({ ok: false, error: 'method_not_allowed' }, 405);
}
