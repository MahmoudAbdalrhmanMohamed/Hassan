const { spawn } = require('child_process');
const os = require('os');
const path = require('path');
const fs = require('fs');

async function run() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const tmpDir = path.join(os.tmpdir(), 'edge-nav-shots-' + Date.now());
  const proc = spawn(edgePath, [
    '--headless',
    '--window-size=1440,900',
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
    if (!pageTab) throw new Error('No page tab');
    const ws = new WebSocket(pageTab.webSocketDebuggerUrl);

    let msgId = 1;
    const pending = new Map();
    const send = (method, params = {}) => new Promise(res => {
      const id = msgId++;
      pending.set(id, res);
      ws.send(JSON.stringify({ id, method, params }));
    });

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.id && pending.has(data.id)) {
        pending.get(data.id)(data.result);
        pending.delete(data.id);
      }
    };

    await new Promise(r => ws.onopen = r);

    await send('Page.enable');
    await send('Page.navigate', { url: 'http://localhost:3000/' });
    await new Promise(r => setTimeout(r, 2000));

    const routes = [
      { name: 'procedures', selector: 'a[href="/procedures"]' },
      { name: 'faq', selector: 'a[href="/faq"]' },
      { name: 'games', selector: 'a[href="/games"]' },
      { name: 'cv', selector: 'a[href="/cv"]' },
      { name: 'contact', selector: 'a[href="/contact"]' },
      { name: 'home', selector: 'a[href="/"]' }
    ];

    for (const route of routes) {
      console.log('Navigating to', route.name, 'via click on', route.selector);
      await send('Runtime.evaluate', {
        expression: `
          const link = document.querySelector('${route.selector}');
          if (link) link.click();
        `
      });
      await new Promise(r => setTimeout(r, 1200));

      const shot = await send('Page.captureScreenshot', { format: 'png' });
      const shotPath = `C:/Users/origin/.gemini/antigravity/brain/f608b844-ce3b-44b3-a5f2-d7e3b19de6e8/nav_${route.name}.png`;
      fs.writeFileSync(shotPath, Buffer.from(shot.data, 'base64'));
      console.log('Saved', shotPath);

      const pageState = await send('Runtime.evaluate', {
        expression: `
          (() => {
            return {
              url: window.location.href,
              styleSheetsCount: document.styleSheets.length,
              bodyFont: window.getComputedStyle(document.body).fontFamily,
              drawerExists: !!document.getElementById('mobile-nav-drawer'),
              primaryNavDisplay: window.getComputedStyle(document.getElementById('primary-desktop-nav')).display
            };
          })()
        `,
        returnByValue: true
      });
      console.log('State after', route.name, ':', pageState.result.value);
    }

    ws.close();
  } finally {
    proc.kill();
  }
}

run().catch(console.error);
