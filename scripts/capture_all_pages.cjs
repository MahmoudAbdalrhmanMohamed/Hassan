const { spawn } = require('child_process');
const os = require('os');
const path = require('path');
const fs = require('fs');

async function captureAll() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const tmpDir = path.join(os.tmpdir(), 'edge-all-shots-' + Date.now());
  const proc = spawn(edgePath, [
    '--headless',
    '--window-size=1440,1100',
    '--remote-debugging-port=9222',
    '--no-first-run',
    '--no-default-browser-check',
    '--user-data-dir=' + tmpDir
  ]);

  await new Promise(r => setTimeout(r, 1800));

  try {
    const listRes = await fetch('http://127.0.0.1:9222/json/list');
    const tabs = await listRes.json();
    const pageTab = tabs.find(t => t.type === 'page' && !t.url.startsWith('chrome-extension://'));
    const ws = new WebSocket(pageTab.webSocketDebuggerUrl);

    let msgId = 1;
    const pending = new Map();
    const send = (method, params = {}) => new Promise(res => {
      const id = msgId++;
      pending.set(id, res);
      ws.send(JSON.stringify({ id, method, params }));
    });

    const exceptions = [];
    const failedUrls = [];

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.id && pending.has(data.id)) {
        pending.get(data.id)(data.result);
        pending.delete(data.id);
      }
      if (data.method === 'Runtime.exceptionThrown') {
        exceptions.push(data.params.exceptionDetails);
      }
      if (data.method === 'Network.responseReceived') {
        const resp = data.params.response;
        if (resp.status >= 400) {
          failedUrls.push(`${resp.status}: ${resp.url}`);
        }
      }
    };

    await new Promise(r => ws.onopen = r);

    await send('Runtime.enable');
    await send('Network.enable');
    await send('Page.enable');

    const pages = [
      { url: 'http://localhost:3000/', name: 'home' },
      { url: 'http://localhost:3000/procedures', name: 'procedures' },
      { url: 'http://localhost:3000/faq', name: 'faq' },
      { url: 'http://localhost:3000/games', name: 'games' },
      { url: 'http://localhost:3000/cv', name: 'cv' },
      { url: 'http://localhost:3000/contact', name: 'contact' },
      { url: 'http://localhost:3000/en', name: 'en_home' },
      { url: 'http://localhost:3000/en/games', name: 'en_games' }
    ];

    for (const p of pages) {
      console.log('Loading:', p.url);
      await send('Page.navigate', { url: p.url });
      await new Promise(r => setTimeout(r, 1500));

      const shot = await send('Page.captureScreenshot', { format: 'png' });
      const shotPath = `C:/Users/origin/.gemini/antigravity/brain/f608b844-ce3b-44b3-a5f2-d7e3b19de6e8/page_${p.name}.png`;
      fs.writeFileSync(shotPath, Buffer.from(shot.data, 'base64'));
      console.log('Saved:', shotPath);

      const status = await send('Runtime.evaluate', {
        expression: `
          (() => {
            const font = window.getComputedStyle(document.body).fontFamily;
            const bg = window.getComputedStyle(document.body).backgroundColor;
            const sheets = document.styleSheets.length;
            const header = document.querySelector('header');
            return {
              url: window.location.href,
              font: font.slice(0, 30),
              bg,
              sheets,
              headerHeight: header ? header.offsetHeight : 0
            };
          })()
        `,
        returnByValue: true
      });
      console.log('Status for', p.name, ':', status.result.value);
    }

    console.log('Total exceptions:', exceptions.length);
    console.log('Failed URLs:', failedUrls);

    ws.close();
  } finally {
    proc.kill();
  }
}

captureAll().catch(console.error);
