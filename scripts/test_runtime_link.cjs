const { spawn } = require('child_process');
const os = require('os');
const path = require('path');

async function test() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const tmpDir = path.join(os.tmpdir(), 'edge-test-' + Date.now());
  const edge = spawn(edgePath, [
    '--headless',
    '--remote-debugging-port=9222',
    '--no-first-run',
    '--no-default-browser-check',
    '--user-data-dir=' + tmpDir
  ]);

  await new Promise(r => setTimeout(r, 1500));

  try {
    const listRes = await fetch('http://127.0.0.1:9222/json/list');
    const tabs = await listRes.json();
    const pageTab = tabs.find(t => t.type === 'page');
    const ws = new WebSocket(pageTab.webSocketDebuggerUrl);
    let msgId = 1;
    const pending = new Map();

    function send(method, params = {}) {
      return new Promise((resolve) => {
        const id = msgId++;
        pending.set(id, resolve);
        ws.send(JSON.stringify({ id, method, params }));
      });
    }

    const consoleLogs = [];
    const errors = [];

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.id && pending.has(data.id)) {
        pending.get(data.id)(data.result);
        pending.delete(data.id);
      }
      if (data.method === 'Runtime.consoleAPICalled') {
        const type = data.params.type;
        const text = data.params.args.map(a => a.value || JSON.stringify(a)).join(' ');
        consoleLogs.push('[' + type + '] ' + text);
      }
      if (data.method === 'Runtime.exceptionThrown') {
        errors.push('[EXCEPTION] ' + JSON.stringify(data.params.exceptionDetails));
      }
    };

    await new Promise(r => ws.onopen = r);
    await send('Page.enable');
    await send('Runtime.enable');

    console.log('1. Navigating to http://localhost:3000/...');
    await send('Page.navigate', { url: 'http://localhost:3000/' });
    await new Promise(r => setTimeout(r, 2000));

    // Check initial state
    const initialLangHref = await send('Runtime.evaluate', {
      expression: 'document.getElementById("btn-lang-switch")?.getAttribute("href")'
    });
    console.log('Initial lang switch href on /:', initialLangHref.result.value);

    // Click /procedures link
    console.log('\n2. Clicking desktop link to /procedures...');
    const clickRes = await send('Runtime.evaluate', {
      expression: `(function() {
        const a = document.querySelector('#primary-desktop-nav a[href="/procedures"]');
        if (!a) return 'Link not found';
        a.click();
        return 'Clicked ' + a.href;
      })()`
    });
    console.log('Click result:', clickRes.result.value);

    await new Promise(r => setTimeout(r, 2500));

    const urlAfterProcedures = await send('Runtime.evaluate', { expression: 'window.location.href' });
    console.log('Current URL in browser:', urlAfterProcedures.result.value);

    const langHrefAfter = await send('Runtime.evaluate', {
      expression: 'document.getElementById("btn-lang-switch")?.getAttribute("href")'
    });
    console.log('Lang switch href after navigating to /procedures:', langHrefAfter.result.value);

    const activePill = await send('Runtime.evaluate', {
      expression: 'document.querySelector("#primary-desktop-nav a.active-link")?.getAttribute("href")'
    });
    console.log('Active nav link href in navbar:', activePill.result.value);

    // Click language switch link
    console.log('\n3. Clicking language switch link (should navigate to /en/procedures)...');
    await send('Runtime.evaluate', {
      expression: 'document.getElementById("btn-lang-switch").click()'
    });

    await new Promise(r => setTimeout(r, 2500));

    const urlAfterLang = await send('Runtime.evaluate', { expression: 'window.location.href' });
    console.log('Current URL after clicking lang switch:', urlAfterLang.result.value);

    const langHrefInEn = await send('Runtime.evaluate', {
      expression: 'document.getElementById("btn-lang-switch")?.getAttribute("href")'
    });
    console.log('Lang switch href on English page:', langHrefInEn.result.value);

    const pageTitle = await send('Runtime.evaluate', { expression: 'document.title' });
    console.log('Page title on English procedures:', pageTitle.result.value);

    console.log('\nConsole exceptions count:', errors.length);
    for (const e of errors) console.log('  ', e);

    ws.close();
  } finally {
    edge.kill();
  }
}

test();
