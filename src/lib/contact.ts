export interface ContactInput { name: string; email: string; phone?: string; service?: string; message: string; website?: string }
export type Errors = Partial<Record<'name' | 'email' | 'message' | 'phone', string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function clean(v: unknown, max: number): string {
  return typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max) : '';
}

export function parse(raw: Record<string, unknown>): ContactInput {
  return { name: clean(raw.name, 100), email: clean(raw.email, 200), phone: clean(raw.phone, 40), service: clean(raw.service, 100), message: clean(raw.message, 5000), website: clean(raw.website, 200) };
}

export function validate(i: ContactInput): Errors {
  const e: Errors = {};
  if (i.name.length < 2) e.name = 'Please enter your name.';
  if (!EMAIL.test(i.email)) e.email = 'Please enter a valid email address.';
  if (i.phone && !/^[+()\d\s.-]{6,40}$/.test(i.phone)) e.phone = 'Please enter a valid phone number.';
  if (i.message.length < 10) e.message = 'Please tell us a little more (at least 10 characters).';
  return e;
}

export const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** Subject/header values must never contain line breaks. */
export const oneLine = (s: string) => s.replace(/[\r\n]+/g, ' ');

/** Company CRM that keeps every enquiry (Website Forms, Incoming). Public endpoint: it needs no key and accepts browser requests. */
export const CRM_URL = 'https://trt-crm-2026.vercel.app/api/forms';

/** The CRM expects every field as text, with "" for anything the form does not ask for. */
export const crmBody = (i: ContactInput) => ({ name: i.name, email: i.email, phone: i.phone ?? '', company: '', service: i.service ?? '', message: i.message, source: 'therevolutiontechnologies.tech' });

/** Saves an enquiry in the CRM. True only when the CRM confirms it was stored; never throws. */
export async function saveToCrm(i: ContactInput, send: typeof fetch = fetch): Promise<boolean> {
  try {
    const res = await send(CRM_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(crmBody(i)), keepalive: true, signal: AbortSignal.timeout(12_000) });
    const body = await res.json() as { ok?: boolean; persisted?: boolean };
    return res.ok && body.ok === true && body.persisted === true;
  } catch { return false; }
}

/** Ready-to-send email link, used when the site is hosted as plain files and has no /api/contact. */
export function mailtoLink(to: string, i: ContactInput): string {
  const body = [`Name: ${i.name}`, `Email: ${i.email}`, `Phone: ${i.phone || '-'}`, `Interested in: ${i.service || '-'}`, '', i.message].join('\r\n');
  return `mailto:${to}?subject=${encodeURIComponent(oneLine(`Website enquiry from ${i.name}`))}&body=${encodeURIComponent(body)}`;
}
