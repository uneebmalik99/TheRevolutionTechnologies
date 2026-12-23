import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { Resend } from 'resend';
import { parse, validate, escapeHtml, oneLine } from '../../lib/contact';

export const prerender = false;

type ContactBindings = {
  RESEND_API_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
  CONTACT_TO?: string;
  CONTACT_FROM?: string;
};
const contactEnv = env as typeof env & ContactBindings;

const hits = new Map<string, number[]>();
const limited = (ip: string) => {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
};
const json = (body: object, status: number) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

export const POST: APIRoute = async ({ request, clientAddress }) => {
  let raw: Record<string, unknown>;
  try { raw = await request.json(); } catch { return json({ ok: false, error: 'Invalid request.' }, 400); }
  const input = parse(raw);

  // Honeypot: bots fill the hidden field. Pretend success, send nothing.
  if (input.website) return json({ ok: true }, 200);

  const errors = validate(input);
  if (Object.keys(errors).length) return json({ ok: false, errors }, 422);
  if (limited(clientAddress ?? 'unknown')) return json({ ok: false, error: 'Too many messages. Please try again in a few minutes.' }, 429);

  const key = contactEnv.RESEND_API_KEY;
  if (!key) {
    console.error('[contact] RESEND_API_KEY is not set; message not sent');
    return json({ ok: false, error: 'Our contact form is temporarily unavailable. Please email us directly.' }, 503);
  }

  const secret = contactEnv.TURNSTILE_SECRET_KEY;
  if (secret) {
    const token = typeof raw.turnstileToken === 'string' ? raw.turnstileToken : '';
    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: new URLSearchParams({ secret, response: token }) }).then((x) => x.json()).catch(() => null) as { success?: boolean } | null;
    if (!r?.success) return json({ ok: false, error: 'Spam check failed. Please try again.' }, 400);
  }

  const to = contactEnv.CONTACT_TO ?? 'aden@therevolutiontechnologies.tech';
  const from = contactEnv.CONTACT_FROM ?? 'TRT Website <noreply@therevolutiontechnologies.io>';
  const rows: [string, string][] = [['Name', input.name], ['Email', input.email], ['Phone', input.phone || '—'], ['Interested in', input.service || '—']];
  const html = `<h2>New website enquiry</h2><table cellpadding="6">${rows.map(([k, v]) => `<tr><th align="left">${k}</th><td>${escapeHtml(v)}</td></tr>`).join('')}</table><p style="white-space:pre-wrap">${escapeHtml(input.message)}</p>`;
  try {
    const { error } = await new Resend(key).emails.send({ from, to: [to], replyTo: input.email, subject: oneLine(`Website enquiry from ${input.name}`), html, text: `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\n${input.message}` });
    if (error) throw new Error(error.message);
  } catch (err) {
    console.error('[contact] send failed', err);
    return json({ ok: false, error: 'We could not send your message. Please email us directly.' }, 502);
  }
  return json({ ok: true }, 200);
};
