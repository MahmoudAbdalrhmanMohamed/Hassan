const http = require('http');

function checkHead(path) {
  return new Promise((resolve, reject) => {
    http.get('http://127.0.0.1:3456' + path, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        const titleMatch = data.match(/<title>([^<]+)<\/title>/);
        const descMatch = data.match(/<meta[^>]*name="description"[^>]*content="([^"]+)"/);
        const ogTitleMatch = data.match(/<meta[^>]*property="og:title"[^>]*content="([^"]+)"/);
        resolve({
          path,
          title: titleMatch ? titleMatch[1] : 'NONE',
          desc: descMatch ? descMatch[1] : 'NONE',
          ogTitle: ogTitleMatch ? ogTitleMatch[1] : 'NONE'
        });
      });
    }).on('error', reject);
  });
}

async function run() {
  const routes = ['/', '/en', '/cv', '/en/cv', '/procedures', '/en/procedures', '/faq', '/en/faq', '/games', '/en/games', '/contact', '/en/contact'];
  for (const r of routes) {
    const res = await checkHead(r);
    console.log(`[${res.path}]`);
    console.log(`  Title:   ${res.title}`);
    console.log(`  OG:      ${res.ogTitle}`);
    console.log(`  Desc:    ${res.desc.slice(0, 70)}...`);
  }
}

run().catch(console.error);
