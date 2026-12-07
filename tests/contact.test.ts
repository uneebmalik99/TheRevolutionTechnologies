import { describe, it, expect } from 'vitest';
import { parse, validate, escapeHtml, oneLine, clean, mailtoLink } from '../src/lib/contact';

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
