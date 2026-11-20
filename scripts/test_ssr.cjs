const http = require('http');

function fetchWithCookie(cookie) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: '127.0.0.1',
      port: 3456,
      path: '/',
      method: 'GET',
      headers: cookie ? { 'Cookie': cookie } : {}
    };
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, data }));
    });
    req.on('error', reject);
    req.end();
  });
}

async function run() {
  const darkRes = await fetchWithCookie('resux_hassan_theme=dark');
  const darkMatch = darkRes.data.match(/<html[^>]*data-theme="([^"]+)"/);
  console.log('Dark cookie HTML data-theme:', darkMatch ? darkMatch[1] : 'NOT FOUND');

  const lightRes = await fetchWithCookie('resux_hassan_theme=light');
  const lightMatch = lightRes.data.match(/<html[^>]*data-theme="([^"]+)"/);
  console.log('Light cookie HTML data-theme:', lightMatch ? lightMatch[1] : 'NOT FOUND');

  const defRes = await fetchWithCookie(null);
  const defMatch = defRes.data.match(/<html[^>]*data-theme="([^"]+)"/);
  console.log('No cookie HTML data-theme:', defMatch ? defMatch[1] : 'NOT FOUND');

  const dirAr = defRes.data.match(/<html[^>]*dir="([^"]+)"/);
  console.log('/ root dir attribute:', dirAr ? dirAr[1] : 'NOT FOUND');

  const enRes = await new Promise((resolve, reject) => {
    http.get('http://127.0.0.1:3456/en', (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
  const dirEn = enRes.match(/<html[^>]*dir="([^"]+)"/);
  console.log('/en root dir attribute:', dirEn ? dirEn[1] : 'NOT FOUND');
}

run().catch(console.error);
