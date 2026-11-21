const { spawn } = require('child_process');
const os = require('os');
const path = require('path');

async function testStyles() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const tmpDir = path.join(os.tmpdir(), 'edge-styles-' + Date.now());
  const edge = spawn(edgePath, [
    '--headless',
    '--remote-debugging-port=9225',
    '--no-first-run',
    '--no-default-browser-check',
    '--user-data-dir=' + tmpDir
  ]);

  try {
    let listRes;
    for (let i = 0; i < 15; i++) {
      try {
        await new Promise(r => setTimeout(r, 600));
        listRes = await fetch('http://127.0.0.1:9225/json/list');
        if (listRes.ok) break;
      } catch {}
    }
    if (!listRes) throw new Error('Could not connect to Edge DevTools');

    const tabs = await listRes.json();
    const pageTab = tabs.find(t => t.type === 'page' && !t.url.startsWith('chrome-extension://'));
    if (!pageTab) throw new Error('No page tab');
    const ws = new WebSocket(pageTab.webSocketDebuggerUrl);

    let id = 1;
    const send = (method, params = {}) => new Promise(res => {
      const cur = id++;
      const handler = (evt) => {
        const d = JSON.parse(evt.data);
        if (d.id === cur) {
          ws.removeEventListener('message', handler);
          res(d.result);
        }
      };
      ws.addEventListener('message', handler);
      ws.send(JSON.stringify({ id: cur, method, params }));
    });

    await new Promise(r => ws.onopen = r);
    await send('Page.enable');
    await send('Runtime.enable');

    await send('Page.navigate', { url: 'http://localhost:3000/' });
    await new Promise(r => setTimeout(r, 2000));

    const stylesBefore = await send('Runtime.evaluate', {
      expression: `({
        styleTags: Array.from(document.querySelectorAll('style')).map(s => ({
          id: s.id,
          length: s.textContent.length
        })),
        linkCss: Array.from(document.querySelectorAll('link[rel="stylesheet"]')).map(l => l.href),
        bodyFont: getComputedStyle(document.body).fontFamily
      })`,
      returnByValue: true
    });
    console.log('Styles BEFORE navigation:', JSON.stringify(stylesBefore.result.value, null, 2));

    console.log('Navigating to /procedures...');
    await send('Runtime.evaluate', {
      expression: `document.querySelector('a[href="/procedures"]').click()`
    });
    await new Promise(r => setTimeout(r, 2000));

    const stylesAfter = await send('Runtime.evaluate', {
      expression: `({
        url: window.location.href,
        styleTags: Array.from(document.querySelectorAll('style')).map(s => ({
          id: s.id,
          length: s.textContent.length
        })),
        linkCss: Array.from(document.querySelectorAll('link[rel="stylesheet"]')).map(l => l.href),
        bodyFont: getComputedStyle(document.body).fontFamily,
        navPillDisplay: getComputedStyle(document.querySelector('.rx-nav-pill') || document.querySelector('.nav-pill') || document.body).display
      })`,
      returnByValue: true
    });
    console.log('Styles AFTER navigation:', JSON.stringify(stylesAfter.result.value, null, 2));

    ws.close();
  } finally {
    edge.kill();
  }
}

testStyles().catch(console.error);
