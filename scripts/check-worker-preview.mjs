import assert from 'node:assert/strict';

const origin = process.env.WORKER_PREVIEW_URL || 'http://127.0.0.1:3197';
const allowed = new URL(origin);
assert(['127.0.0.1', 'localhost', '[::1]'].includes(allowed.hostname), 'This check only targets local Worker previews');
const paths = ['', '/projects', '/projects/pnlwise', '/projects/healthy', '/projects/portfolio', '/about', '/experience', '/lab', '/contact'];
async function get(path, options = {}) {
  return fetch(new URL(path, origin), {redirect:'manual', ...options});
}
let res = await get('/', {headers: {'Accept-Language':'ru-RU,ru;q=0.9,en;q=0.8'}});
assert.equal(res.status, 307);
assert.equal(res.headers.get('location'), '/ru');
assert.match(res.headers.get('cache-control') ?? '', /private,\s*no-store/i);
assert.match(res.headers.get('vary') ?? '', /cookie/i);
assert.match(res.headers.get('vary') ?? '', /accept-language/i);
res = await get('/', {headers: {'Accept-Language':'ru-RU', cookie:'portfolio-locale=en'}});
assert.equal(res.status, 307);
assert.equal(res.headers.get('location'), '/en');
res = await get('/language?locale=ru&path=%2Fprojects%2Fpnlwise');
assert.equal(res.status,303);
assert.equal(res.headers.get('location'),'/ru/projects/pnlwise');
assert.match(res.headers.get('set-cookie') ?? '', /portfolio-locale=ru/i);
assert.match(res.headers.get('set-cookie') ?? '', /HttpOnly/i);
assert.match(res.headers.get('set-cookie') ?? '', /SameSite=Lax/i);
assert.match(res.headers.get('cache-control') ?? '', /private,\s*no-store/i);
assert.match(res.headers.get('x-robots-tag') ?? '', /noindex/i);
res = await get('/language?locale=en&path=https%3A%2F%2Fevil.invalid%2F');
assert.equal(res.status,303);
assert.equal(res.headers.get('location'),'/en');
assert.equal((await get('/language?locale=bad')).status,400);

for (const locale of ['en','ru']) for (const path of paths) {
  res = await get(`/${locale}${path}`);
  assert.equal(res.status,200,`${locale}${path} status`);
  assert.equal(res.headers.get('x-powered-by'), null);
  assert.match(res.headers.get('x-robots-tag') ?? '', /noindex,\s*nofollow/i);
  assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(res.headers.get('referrer-policy'), 'strict-origin-when-cross-origin');
  const html = await res.text();
  assert.match(html,new RegExp(`<html[^>]+lang="${locale}"`));
  assert.match(html,/<meta[^>]+name="robots"[^>]+content="noindex, nofollow"/i);
  assert.match(html,/<link[^>]+rel="canonical"/i);
  assert.ok(html.includes(`href="${origin}/${locale}${path}"`), `${locale}${path} canonical points to the preview origin`);
}
assert.equal((await get('/en/projects/not-a-project')).status,404);
res=await get('/robots.txt');
assert.equal(res.status,200);
assert.match(await res.text(),/Disallow: \/(\s|$)/);
res=await get('/en');
console.log('HTML headers:', JSON.stringify(Object.fromEntries(['x-robots-tag','x-content-type-options','referrer-policy','cache-control','x-powered-by'].map(k=>[k,res.headers.get(k)]))));
console.log('Worker smoke: 18 bilingual pages, 2 locale redirects, HttpOnly/SameSite cookie attributes, external redirect rejection, invalid locale, project 404, robots and noindex passed.');
