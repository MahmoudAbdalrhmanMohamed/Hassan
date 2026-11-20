const http = require('http');

const endpoints = [
  '/',
  '/en',
  '/cv',
  '/en/cv',
  '/procedures',
  '/en/procedures',
  '/faq',
  '/en/faq',
  '/games',
  '/en/games',
  '/contact',
  '/en/contact',
  '/api/portfolio',
  '/llms.txt',
  '/sitemap.xml',
  '/robots.txt'
];

async function checkUrl(path) {
  const url = `http://localhost:3000${path}`;
  const res = await fetch(url);
  const text = await res.text();
  const title = text.match(/<title>([^<]*)<\/title>/)?.[1] || 'N/A';
  const hasObjectObject = text.includes('[object Object]');
  const hasInlineCss = text.includes('resux-styles-inline');
  const hasPreconnect = text.includes('fonts.googleapis.com');
  const hasJsonLd = text.includes('application/ld+json');
  return {
    path,
    status: res.status,
    len: text.length,
    title: title.slice(0, 45) + (title.length > 45 ? '...' : ''),
    hasObjectObject,
    hasInlineCss,
    hasPreconnect,
    hasJsonLd
  };
}

async function main() {
  console.log('Verifying all endpoints on http://localhost:3000...\n');
  let allOk = true;
  for (const p of endpoints) {
    try {
      const info = await checkUrl(p);
      const ok = info.status === 200 && !info.hasObjectObject;
      if (!ok) allOk = false;
      const mark = ok ? '✓' : '✗';
      console.log(`${mark} [${info.status}] ${info.path.padEnd(16)} | len: ${String(info.len).padStart(5)} | obj: ${info.hasObjectObject} | inlineCss: ${info.hasInlineCss} | preconnect: ${info.hasPreconnect} | title: ${info.title}`);
    } catch (err) {
      allOk = false;
      console.error(`✗ FAIL: ${p} - ${err.message}`);
    }
  }

  console.log(`\nOverall Verification Result: ${allOk ? 'ALL PASS ✓' : 'SOME FAILED ✗'}`);
}

main();
