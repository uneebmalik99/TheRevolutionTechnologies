// End-to-end checks against a running production server (default http://localhost:4321).
// Usage: npm run build && npm run preview &  then  npm run test:e2e
import { chromium } from 'playwright';

const BASE = process.env.BASE_URL || 'http://localhost:4321';
const viewports = { mobile: [375, 812], tablet: [768, 1024], laptop: [1280, 800], large: [1920, 1080] };
let failures = 0, passes = 0;
const ok = (c, m) => { if (c) passes++; else { failures++; console.log('  FAIL', m); } };

const sitemap = await (await fetch(`${BASE}/sitemap-0.xml`)).text();
const routes = [...sitemap.matchAll(/<loc>https?:\/\/[^/]+(\/[^<]*)<\/loc>/g)].map((m) => m[1]);
console.log(`${routes.length} routes from sitemap`);

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const seenLinks = new Set();

for (const [vp, [width, height]] of Object.entries(viewports)) {
  const ctx = await browser.newContext({ viewport: { width, height } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('requestfailed', (r) => { if (/\.(mp4|webm)$/.test(r.url()) && /ABORTED/.test(r.failure()?.errorText || '')) return; errors.push(`requestfailed ${r.url()}`); });
  for (const r of routes) {
    const res = await page.goto(BASE + r, { waitUntil: 'networkidle' });
    const tag = `[${vp}] ${r}`;
    ok(res.status() === 200, `${tag} status ${res.status()}`);
    const m = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      h1: document.querySelectorAll('h1').length,
      title: document.title, desc: document.querySelector('meta[name=description]')?.content,
      canon: document.querySelector('link[rel=canonical]')?.href,
      noAlt: [...document.images].filter((i) => i.getAttribute('alt') === null).length,
      brokenImg: [...document.images].filter((i) => i.complete && i.naturalWidth === 0).length,
      links: [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')),
      unlabeled: [...document.querySelectorAll('input:not([type=hidden]),select,textarea')].filter((el) => !el.labels?.length && !el.getAttribute('aria-label')).length,
    }));
    ok(m.overflow <= 0, `${tag} horizontal overflow ${m.overflow}px`);
    ok(m.h1 === 1, `${tag} h1 count ${m.h1}`);
    ok(m.title && m.desc && m.canon, `${tag} missing title/description/canonical`);
    ok(m.noAlt === 0, `${tag} images without alt: ${m.noAlt}`);
    ok(m.brokenImg === 0, `${tag} broken images: ${m.brokenImg}`);
    ok(m.unlabeled === 0, `${tag} unlabeled form controls: ${m.unlabeled}`);
    m.links.filter((h) => h.startsWith('/')).forEach((h) => seenLinks.add(h.split('#')[0]));
  }
  ok(errors.length === 0, `[${vp}] console/network errors: ${errors.slice(0, 3).join(' | ')}`);
  await ctx.close();
}

// Every internal link resolves
const ctx = await browser.newContext();
for (const l of seenLinks) { const r = await ctx.request.get(BASE + l); ok(r.status() === 200, `internal link ${l} -> ${r.status()}`); }
const nf = await ctx.request.get(BASE + '/does-not-exist/'); ok(nf.status() === 404, '404 page status');
ok((await (await ctx.request.get(BASE + '/robots.txt')).text()).includes('Sitemap:'), 'robots.txt has sitemap');

// Interactions
const mobile = await browser.newContext({ viewport: { width: 375, height: 812 } });
let p = await mobile.newPage();
await p.goto(BASE + '/');
const menuBtn = p.locator('#menu-btn');
await menuBtn.click(); await p.waitForTimeout(600);
ok(await menuBtn.getAttribute('aria-expanded') === 'true' && await p.locator('#mobile-menu').isVisible(), 'mobile menu opens');
await p.screenshot({ path: '/tmp/shot-mobile-menu.png' });
await p.keyboard.press('Escape');
await p.waitForTimeout(600);
ok(!(await p.locator('#mobile-menu').isVisible()), 'mobile menu closes on Escape');
await menuBtn.click(); await p.waitForTimeout(600); await p.locator('#mobile-menu a[href="/portfolio/"]').click(); await p.waitForURL('**/portfolio/');
ok(true, 'mobile menu navigates');

const desk = await browser.newContext({ viewport: { width: 1280, height: 800 } });
p = await desk.newPage();
await p.goto(BASE + '/');
await p.locator('#svc-btn').click();
await p.waitForTimeout(500);
ok(await p.locator('#svc-panel').isVisible() && await p.locator('#svc-panel').getAttribute('data-open') === 'true', 'services dropdown opens (animated)');
await p.screenshot({ path: '/tmp/shot-dropdown.png' });
await p.locator('#svc-panel a[href="/services/ecommerce/"]').click(); await p.waitForURL('**/services/ecommerce/');
ok((await p.locator('h1').innerText()).length > 0, 'dropdown navigates to pillar page');

// Portfolio: one slider per category, a category nav that scrolls to each, arrows that move the track
await p.goto(BASE + '/portfolio/');
const cats = await p.locator('.cat-chip[data-cat]').count();
ok(cats >= 2 && (await p.locator('[data-slider]').count()) === cats, `portfolio has a slider for each of its ${cats} categories`);
await p.locator('.cat-chip[data-cat="mobile"]').click();
await p.waitForTimeout(1200);
ok(await p.evaluate(() => { const r = document.getElementById('mobile').getBoundingClientRect(); return r.top > 60 && r.top < innerHeight * 0.45; }), 'category chip scrolls to its section below the sticky bars');
ok((await p.locator('.cat-chip[data-cat="mobile"]').getAttribute('aria-current')) === 'true', 'category chip highlights the section in view');
const slider = p.locator('#mobile [data-slider]');
const track = slider.locator('[data-track]');
ok(await slider.locator('[data-next]').isEnabled() && await slider.locator('[data-prev]').isDisabled(), 'slider starts at the first card (previous disabled, next enabled)');
const x0 = await track.evaluate((e) => e.scrollLeft);
await slider.locator('[data-next]').click(); await p.waitForTimeout(900);
const x1 = await track.evaluate((e) => e.scrollLeft);
ok(x1 > x0 + 100, `slider next moves the track (${Math.round(x0)} to ${Math.round(x1)})`);
await slider.locator('[data-prev]').click(); await p.waitForTimeout(900);
ok((await track.evaluate((e) => e.scrollLeft)) < x1 - 100, 'slider previous moves the track back');
for (let k = 0; k < 12 && await slider.locator('[data-next]').isEnabled(); k++) { await slider.locator('[data-next]').click(); await p.waitForTimeout(500); }
ok(await slider.locator('[data-next]').isDisabled(), 'slider reaches the last card (next disabled)');
// Keyboard: the track is a focusable region and the arrow keys step one card at a time, despite scroll snapping
await track.focus();
const k0 = await track.evaluate((e) => e.scrollLeft);
await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(700);
const k1 = await track.evaluate((e) => e.scrollLeft);
await p.keyboard.press('ArrowRight'); await p.waitForTimeout(700);
const k2 = await track.evaluate((e) => e.scrollLeft);
ok(k1 < k0 - 50 && k2 > k1 + 50, `slider scrolls by keyboard arrows (${Math.round(k0)}, ${Math.round(k1)}, ${Math.round(k2)})`);

await p.goto(BASE + '/faq/');
const d = p.locator('details').first(); await d.locator('summary').click();
ok(await d.evaluate((e) => e.open), 'FAQ accordion opens');

// Scrolls are instant: with smooth scrolling a tall page is still travelling when the check runs.
// Scroll reveal: after scrolling the full page every reveal target must be visible
for (const r of ['/', '/services/', '/services/automation/', '/portfolio/', '/company/', '/careers/']) {
  await p.goto(BASE + r);
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 60)); } });
  await p.waitForTimeout(900);
  const hidden = await p.evaluate(() => [...document.querySelectorAll('[data-reveal]')].filter((e) => !e.hidden && !e.classList.contains('is-in')).length);
  const n = await p.evaluate(() => document.querySelectorAll('[data-reveal]').length);
  ok(hidden === 0 && n > 5, `reveal ${r}: ${n} animated elements, ${hidden} never revealed`);
}
// Jump straight to the bottom and back: skipped blocks must still appear
for (const r of ['/', '/services/development/']) {
  await p.goto(BASE + r);
  await p.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
  await p.waitForTimeout(300);
  await p.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 900) { window.scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 40)); } });
  await p.waitForTimeout(900);
  const hid = await p.evaluate(() => [...document.querySelectorAll('[data-reveal]')].filter((e) => !e.hidden && !e.classList.contains('is-in')).length);
  ok(hid === 0, `fast scroll ${r}: ${hid} blocks stayed hidden`);
}
await p.goto(BASE + '/'); await p.waitForTimeout(1500);
ok((await p.locator('[data-count]').first().innerText()) === '150+', 'stat count-up ends on the real value');
await p.screenshot({ path: '/tmp/shot-home.png' });
const rm = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
const rp = await rm.newPage(); await rp.goto(BASE + '/services/');
ok(await rp.evaluate(() => [...document.querySelectorAll('[data-reveal]')].every((e) => getComputedStyle(e).opacity === '1')), 'reduced motion: nothing is hidden');

// Contact form: validation, honest failure without credentials, success path with mocked API
// The CRM is always replaced here, so test runs never create real entries.
let crmUp = false; const crmHits = [];
await p.route('https://trt-crm-2026.vercel.app/**', (r) => {
  if (r.request().method() === 'POST') crmHits.push(r.request().postDataJSON());
  return r.fulfill({ status: crmUp ? 200 : 500, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'Content-Type' }, contentType: 'application/json', body: JSON.stringify({ ok: crmUp, persisted: crmUp }) });
});
await p.goto(BASE + '/contact/');
await p.locator('#c-submit').click();
await p.waitForFunction(() => document.getElementById('c-email-err').textContent.length > 0);
ok((await p.locator('#c-name-err').innerText()).length > 0 && (await p.locator('#c-message-err').innerText()).length > 0, 'form shows validation errors');
await p.fill('#c-name', 'Test User'); await p.fill('#c-email', 'test@example.com'); await p.fill('#c-message', 'This is a test message from QA.');
await p.locator('#c-submit').click();
await p.waitForFunction(() => document.getElementById('c-status').textContent.length > 0);
const live = await p.locator('#c-status').innerText();
console.log('  live /api/contact response shown to user:', live);
ok(!/sent/i.test(live) || process.env.RESEND_API_KEY, 'form does not claim success when email is not configured');
// Plain-file hosting has no endpoint: the visitor gets a ready-to-send email instead.
await p.route('**/api/contact/', (r) => r.fulfill({ status: 405, contentType: 'text/html', body: '<h1>405 Not Allowed</h1>' }));
await p.fill('#c-name', 'Test User'); await p.fill('#c-email', 'test@example.com'); await p.fill('#c-message', 'This is a test message from QA.');
await p.locator('#c-submit').click();
await p.waitForSelector('#c-status a[href^="mailto:"]');
ok(/body=Name%3A%20Test%20User/.test(await p.locator('#c-status a').getAttribute('href')), 'static hosting: message is handed to the email app');
// Same hosting with the CRM working: the enquiry is stored, so the visitor is thanked.
crmUp = true; crmHits.length = 0;
await p.fill('#c-name', 'Test User'); await p.fill('#c-email', 'test@example.com'); await p.fill('#c-message', 'This is a test message from QA.');
await p.locator('#c-submit').click();
await p.waitForFunction(() => /Thank you/.test(document.getElementById('c-status').textContent));
ok(crmHits.length === 1 && crmHits[0].email === 'test@example.com' && crmHits[0].source === 'therevolutiontechnologies.tech', 'static hosting: enquiry is saved in the CRM once and the visitor is thanked');
await p.unroute('**/api/contact/');
await p.route('**/api/contact/', (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }));
await p.fill('#c-name', 'Test User'); await p.fill('#c-email', 'test@example.com'); await p.fill('#c-message', 'This is a test message from QA.');
await p.locator('#c-submit').click();
await p.waitForFunction(() => /Thank you/.test(document.getElementById('c-status').textContent));
ok(true, 'form success state (API mocked)');

await browser.close();
console.log(`\n${passes} checks passed, ${failures} failed`);
process.exit(failures ? 1 : 0);
