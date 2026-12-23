import { describe, it, expect, vi } from 'vitest';
import { parse, validate, escapeHtml, oneLine, clean, mailtoLink, saveToCrm, CRM_URL } from '../src/lib/contact';

describe('contact validation', () => {
  const ok = { name: 'Ada Lovelace', email: 'ada@example.com', message: 'I need a website for my shop.' };
  it('accepts a valid enquiry', () => expect(validate(parse(ok))).toEqual({}));
  it('rejects short name, bad email and short message', () => {
    const e = validate(parse({ name: 'A', email: 'nope', message: 'hi' }));
    expect(Object.keys(e).sort()).toEqual(['email', 'message', 'name']);
  });
  it('rejects a malformed phone but allows empty', () => {
    expect(validate(parse({ ...ok, phone: 'abc' })).phone).toBeTruthy();
    expect(validate(parse({ ...ok, phone: '+92 349 0764229' })).phone).toBeUndefined();
  });
  it('coerces non-strings and truncates', () => {
    expect(clean(42, 10)).toBe('');
    expect(clean('x'.repeat(50), 10)).toHaveLength(10);
  });
  it('escapes HTML and strips header-injection line breaks', () => {
    expect(escapeHtml('<script>"&\'')).toBe('&lt;script&gt;&quot;&amp;&#39;');
    expect(oneLine('a\r\nBcc: x@y.z')).toBe('a Bcc: x@y.z');
  });
});

describe('email fallback', () => {
  it('builds a ready-to-send link with every field encoded', () => {
    const url = new URL(mailtoLink('team@example.com', parse({ name: 'Ada\nBcc: x@y.com', email: 'ada@example.com', message: 'Shop & app, 50% done?' })));
    expect(url.pathname).toBe('team@example.com');
    expect([...url.searchParams.keys()]).toEqual(['subject', 'body']);
    expect(url.searchParams.get('subject')).toBe('Website enquiry from Ada Bcc: x@y.com');
    expect(url.searchParams.get('body')).toContain('Shop & app, 50% done?');
  });
});

describe('CRM copy', () => {
  const input = parse({ name: 'Ada Lovelace', email: 'ada@example.com', message: 'I need a website.' });
  const reply = (body: object, status = 200) => vi.fn(async () => new Response(JSON.stringify(body), { status })) as unknown as typeof fetch;
  it('sends every field the CRM expects, as text', async () => {
    const send = reply({ ok: true, persisted: true });
    expect(await saveToCrm(input, send)).toBe(true);
    const [url, init] = vi.mocked(send).mock.calls[0];
    expect(url).toBe(CRM_URL);
    expect(JSON.parse(String(init?.body))).toEqual({ name: 'Ada Lovelace', email: 'ada@example.com', phone: '', company: '', service: '', message: 'I need a website.', source: 'therevolutiontechnologies.tech' });
  });
  it('only counts a confirmed save as success', async () => {
    expect(await saveToCrm(input, reply({ ok: true, persisted: false }))).toBe(false);
    expect(await saveToCrm(input, reply({ ok: false }, 500))).toBe(false);
    expect(await saveToCrm(input, vi.fn(async () => { throw new Error('offline'); }) as unknown as typeof fetch)).toBe(false);
  });
});
