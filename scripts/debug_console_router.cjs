const { spawn } = require('child_process');
const os = require('os');
const path = require('path');

async function testConsole() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const tmpDir = path.join(os.tmpdir(), 'edge-console-' + Date.now());
  const proc = spawn(edgePath, [
    '--headless',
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

    const logs = [];
    const exceptions = [];

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.id && pending.has(data.id)) {
        pending.get(data.id)(data.result);
        pending.delete(data.id);
      }
      if (data.method === 'Runtime.consoleAPICalled') {
        logs.push(data.params);
      }
      if (data.method === 'Runtime.exceptionThrown') {
        exceptions.push(data.params);
      }
    };

    await new Promise(r => ws.onopen = r);

    await send('Runtime.enable');
    await send('Page.enable');
    await send('Page.navigate', { url: 'http://localhost:3000/' });
    await new Promise(r => setTimeout(r, 1500));

    console.log('--- Clicking /procedures ---');
    await send('Runtime.evaluate', {
      expression: `document.querySelector('a[href="/procedures"]').click()`
    });
    await new Promise(r => setTimeout(r, 1500));

    console.log('--- Clicking /faq ---');
    const clickFaqResult = await send('Runtime.evaluate', {
      expression: `
        (() => {
          const el = document.querySelector('a[href="/faq"]');
          if (!el) return 'Element not found!';
          el.click();
          return 'Clicked';
        })()
      `,
      returnByValue: true
    });
    console.log('Click FAQ result:', clickFaqResult.result.value);

    await new Promise(r => setTimeout(r, 1500));

    const finalUrl = await send('Runtime.evaluate', {
      expression: 'window.location.href',
      returnByValue: true
    });
    console.log('Final URL:', finalUrl.result.value);

    console.log('Exceptions:', JSON.stringify(exceptions, null, 2));
    console.log('Logs count:', logs.length);
    if (logs.length > 0) {
      console.log('Logs sample:', logs.slice(0, 5).map(l => l.args.map(a => a.value).join(' ')));
    }

    ws.close();
  } finally {
    proc.kill();
  }
}

testConsole().catch(console.error);
