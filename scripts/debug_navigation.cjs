const { spawn } = require('child_process');
const os = require('os');
const path = require('path');

async function debugNav() {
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

    console.log('--- Loading / ---');
    await send('Page.navigate', { url: 'http://localhost:3000/' });
    await new Promise(r => setTimeout(r, 2000));

    const checkRoot = await send('Runtime.evaluate', {
      expression: `({
        hasResuxRoot: Boolean(document.getElementById('__resux')),
        hasTailwindCss: Boolean(document.querySelector('link[href*="tailwind.css"]')),
        bodyFont: getComputedStyle(document.body).fontFamily,
        rxCardBorder: getComputedStyle(document.querySelector('.rx-card') || document.body).borderColor,
        navPillDisplay: getComputedStyle(document.querySelector('.rx-nav-pill') || document.querySelector('.nav-pill') || document.body).display
      })`,
      returnByValue: true
    });
    console.log('Initial page state:', JSON.stringify(checkRoot.result.value, null, 2));

    console.log('\n--- Clicking /procedures ---');
    await send('Runtime.evaluate', {
      expression: `(function() {
        const link = document.querySelector('a[href="/procedures"]');
        if (link) link.click();
      })()`
    });
    await new Promise(r => setTimeout(r, 2000));

    const afterProcedures = await send('Runtime.evaluate', {
      expression: `({
        url: window.location.href,
        pathname: window.location.pathname,
        hasTailwindCss: Boolean(document.querySelector('link[href*="tailwind.css"]')),
        bodyFont: getComputedStyle(document.body).fontFamily,
        rxCardBorder: getComputedStyle(document.querySelector('.rx-card') || document.body).borderColor
      })`,
      returnByValue: true
    });
    console.log('After /procedures click:', JSON.stringify(afterProcedures.result.value, null, 2));

    console.log('\n--- Clicking /games ---');
    await send('Runtime.evaluate', {
      expression: `(function() {
        const link = document.querySelector('a[href="/games"]');
        if (link) link.click();
      })()`
    });
    await new Promise(r => setTimeout(r, 2000));

    const afterGames = await send('Runtime.evaluate', {
      expression: `({
        url: window.location.href,
        pathname: window.location.pathname,
        hasTailwindCss: Boolean(document.querySelector('link[href*="tailwind.css"]')),
        bodyFont: getComputedStyle(document.body).fontFamily,
        gamePanes: document.querySelectorAll('.game-pane').length,
        activeGamePaneDisplay: getComputedStyle(document.querySelector('.game-pane.is-active') || document.body).display
      })`,
      returnByValue: true
    });
    console.log('After /games click:', JSON.stringify(afterGames.result.value, null, 2));

    ws.close();
  } finally {
    edge.kill();
  }
}

debugNav().catch(console.error);
