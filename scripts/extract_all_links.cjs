const fs = require('fs');
const path = require('path');

const links = new Set();
function scan(dir) {
  if (!fs.existsSync(dir)) return;
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, f.name);
    if (f.isDirectory()) scan(full);
    else if (f.name.endsWith('.vue') || f.name.endsWith('.ts')) {
      const c = fs.readFileSync(full, 'utf8');
      const hrefs = c.match(/(?:href|to|src)=["']([^"']+)["']/g) || [];
      for (const h of hrefs) {
        const val = h.replace(/^(?:href|to|src)=["']/, '').replace(/["']$/, '');
        links.add(val);
      }
    }
  }
}
scan('layouts');
scan('pages');
scan('components');

async function testLinks() {
  console.log('Testing all links...\n');
  const arr = [...links].sort();
  for (const l of arr) {
    if (l.startsWith('#') || l.startsWith('tel:') || l.startsWith('mailto:')) {
      console.log('SKIP:', l);
      continue;
    }
    if (l.startsWith('http://') || l.startsWith('https://')) {
      console.log('EXTERNAL:', l);
      continue;
    }
    try {
      const res = await fetch('http://localhost:3000' + l);
      console.log(res.status === 200 ? 'OK  ' : 'FAIL', res.status, l);
    } catch (e) {
      console.log('ERR ', l, e.message);
    }
  }
}

testLinks();
