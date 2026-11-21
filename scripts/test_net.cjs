const { spawn } = require('child_process');
const os = require('os');
const path = require('path');

async function testClick() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const tmpDir = path.join(os.tmpdir(), 'edge-net-test-' + Date.now());
  const proc = spawn(edgePath, [
    '--headless',
    '--window-size=375,700',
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

    const requests = [];

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.id && pending.has(data.id)) {
        pending.get(data.id)(data.result);
        pending.delete(data.id);
      }
      if (data.method === 'Network.requestWillBeSent') {
        requests.push(data.params.request.url);
      }
    };

    await new Promise(r => ws.onopen = r);

    await send('Network.enable');
    await send('Runtime.enable');
    await send('Page.enable');
    await send('Page.navigate', { url: 'http://localhost:3000/' });
    await new Promise(r => setTimeout(r, 2000));

    console.log('Requests loaded:', requests.filter(u => u.includes('resux')));

    console.log('--- Clicking mobile menu button ---');
    await send('Runtime.evaluate', {
      expression: `
        const btn = document.querySelector('button[aria-controls="mobile-nav-drawer"]');
        if (btn) btn.click();
      `
    });

    await new Promise(r => setTimeout(r, 2000));
    console.log('Requests after click:', requests.filter(u => u.includes('resux')));

    const state = await send('Runtime.evaluate', {
      expression: `
        (() => {
          const drawer = document.getElementById('mobile-nav-drawer');
          const btn = document.querySelector('button[aria-controls="mobile-nav-drawer"]');
          return {
            drawerExists: !!drawer,
            btnExpanded: btn ? btn.getAttribute('aria-expanded') : null
          };
        })()
      `,
      returnByValue: true
    });
    console.log('State:', state.result.value);

    ws.close();
  } finally {
    proc.kill();
  }
}

testClick().catch(console.error);
