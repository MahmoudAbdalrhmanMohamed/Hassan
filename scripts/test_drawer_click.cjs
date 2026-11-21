const { spawn } = require('child_process');
const os = require('os');
const path = require('path');

async function testClick() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const tmpDir = path.join(os.tmpdir(), 'edge-click-test-' + Date.now());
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

    const consoleMessages = [];
    const exceptions = [];

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.id && pending.has(data.id)) {
        pending.get(data.id)(data.result);
        pending.delete(data.id);
      }
      if (data.method === 'Runtime.consoleAPICalled') {
        consoleMessages.push(data.params.args.map(a => a.value).join(' '));
      }
      if (data.method === 'Runtime.exceptionThrown') {
        exceptions.push(data.params.exceptionDetails);
      }
    };

    await new Promise(r => ws.onopen = r);

    await send('Runtime.enable');
    await send('Page.enable');
    await send('Page.navigate', { url: 'http://localhost:3000/' });
    await new Promise(r => setTimeout(r, 2000));

    console.log('--- Clicking mobile menu button ---');
    const clickRes = await send('Runtime.evaluate', {
      expression: `
        (() => {
          const btn = document.querySelector('button[aria-controls="mobile-nav-drawer"]');
          if (!btn) return 'NO BUTTON FOUND';
          btn.click();
          return {
            clicked: true,
            attrOnClick: btn.getAttribute('data-rx-on-click'),
            ariaExpanded: btn.getAttribute('aria-expanded')
          };
        })()
      `,
      returnByValue: true
    });
    console.log('Click result:', clickRes.result.value);

    await new Promise(r => setTimeout(r, 1500));

    const checkDrawer = await send('Runtime.evaluate', {
      expression: `
        (() => {
          const drawer = document.getElementById('mobile-nav-drawer');
          const btn = document.querySelector('button[aria-controls="mobile-nav-drawer"]');
          return {
            drawerExists: !!drawer,
            drawerDisplay: drawer ? window.getComputedStyle(drawer).display : null,
            ariaExpanded: btn ? btn.getAttribute('aria-expanded') : null
          };
        })()
      `,
      returnByValue: true
    });
    console.log('After click:', checkDrawer.result.value);
    console.log('Console messages:', consoleMessages);
    console.log('Exceptions:', exceptions);

    ws.close();
  } finally {
    proc.kill();
  }
}

testClick().catch(console.error);
