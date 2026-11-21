const { spawn } = require('child_process');
const os = require('os');
const path = require('path');

async function debugClick() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const tmpDir = path.join(os.tmpdir(), 'edge-debug-' + Date.now());
  const edge = spawn(edgePath, [
    '--headless',
    '--remote-debugging-port=9224',
    '--no-first-run',
    '--no-default-browser-check',
    '--user-data-dir=' + tmpDir
  ]);

  await new Promise(r => setTimeout(r, 1500));

  try {
    const listRes = await fetch('http://127.0.0.1:9224/json/list');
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

    const consoleLogs = [];
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.id && pending.has(data.id)) {
        pending.get(data.id)(data.result);
        pending.delete(data.id);
      }
      if (data.method === 'Runtime.consoleAPICalled') {
        consoleLogs.push(`[${data.params.type}] ` + data.params.args.map(a => a.value || JSON.stringify(a)).join(' '));
      }
      if (data.method === 'Runtime.exceptionThrown') {
        consoleLogs.push(`[EXCEPTION] ` + JSON.stringify(data.params.exceptionDetails));
      }
    };

    await new Promise(r => ws.onopen = r);
    await send('Page.enable');
    await send('Runtime.enable');

    await send('Page.navigate', { url: 'http://localhost:3000/' });
    await new Promise(r => setTimeout(r, 2000));

    // Inspect all links to /procedures
    const linksInfo = await send('Runtime.evaluate', {
      expression: `(function() {
        const links = Array.from(document.querySelectorAll('a[href="/procedures"]'));
        return links.map(l => ({
          tag: l.tagName,
          id: l.id,
          className: l.className,
          parentTag: l.parentElement?.tagName,
          parentId: l.parentElement?.id,
          parentClass: l.parentElement?.className,
          offsetParent: Boolean(l.offsetParent),
          rect: l.getBoundingClientRect()
        }));
      })()`,
      returnByValue: true
    });
    console.log('Links to /procedures:', JSON.stringify(linksInfo.result.value, null, 2));

    // Try navigating directly using __RESUX_ROUTER__ or window.location or clicking the desktop nav link specifically
    console.log('\n--- Testing click on desktop nav link ---');
    const navClick = await send('Runtime.evaluate', {
      expression: `(function() {
        const link = document.querySelector('#primary-desktop-nav a[href="/procedures"]');
        if (!link) return 'Not found';
        link.click();
        return 'Clicked desktop link ' + link.href;
      })()`,
      returnByValue: true
    });
    console.log('Nav click result:', navClick.result.value);

    await new Promise(r => setTimeout(r, 2000));

    const checkUrl = await send('Runtime.evaluate', {
      expression: 'window.location.href',
      returnByValue: true
    });
    console.log('Current URL after desktop nav click:', checkUrl.result.value);

    // Also test calling window.__RESUX_ROUTER__.push('/procedures') directly
    if (checkUrl.result.value !== 'http://localhost:3000/procedures') {
      console.log('\n--- Testing __RESUX_ROUTER__.push("/procedures") ---');
      const pushRes = await send('Runtime.evaluate', {
        expression: `(function() {
          if (!window.__RESUX_ROUTER__) return 'No router!';
          return window.__RESUX_ROUTER__.push('/procedures').then(() => 'Pushed successfully').catch(e => 'Push error: ' + e.message);
        })()`,
        awaitPromise: true,
        returnByValue: true
      });
      console.log('Push result:', pushRes.result.value);

      await new Promise(r => setTimeout(r, 2000));

      const checkUrl2 = await send('Runtime.evaluate', {
        expression: 'window.location.href',
        returnByValue: true
      });
      console.log('Current URL after push:', checkUrl2.result.value);
    }

    console.log('\nConsole Logs:');
    for (const l of consoleLogs) console.log('  ', l);

    ws.close();
  } finally {
    edge.kill();
  }
}

debugClick().catch(console.error);
