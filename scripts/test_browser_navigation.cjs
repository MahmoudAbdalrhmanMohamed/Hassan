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
    if (!pageTab) throw new Error('No page tab found');
    const wsUrl = pageTab.webSocketDebuggerUrl;

    const ws = new WebSocket(wsUrl);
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
    const failedRequests = [];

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
        consoleLogs.push('[EXCEPTION] ' + JSON.stringify(data.params.exceptionDetails));
      }
      if (data.method === 'Network.responseReceived') {
        const status = data.params.response.status;
        const url = data.params.response.url;
        if (status >= 400) {
          failedRequests.push(status + ': ' + url);
        }
      }
    };

    await new Promise(r => ws.onopen = r);

    await send('Page.enable');
    await send('Runtime.enable');
    await send('Network.enable');

    console.log('Navigating to http://localhost:3000/...');
    await send('Page.navigate', { url: 'http://localhost:3000/' });

    await new Promise(r => setTimeout(r, 3000));

    console.log('Console logs on initial load:');
    for (const l of consoleLogs) console.log('  ', l);

    console.log('Failed requests on initial load:');
    for (const f of failedRequests) console.log('  ', f);

    // Now test clicking a link
    console.log('\nTesting click on link: /procedures');
    const evalRes = await send('Runtime.evaluate', {
      expression: `(function() {
        const a = document.querySelector('a[href="/procedures"]');
        if (!a) return 'Link /procedures not found';
        a.click();
        return 'Clicked ' + a.href;
      })()`
    });
    console.log('Click result:', evalRes);

    await new Promise(r => setTimeout(r, 3000));

    console.log('\nConsole logs after clicking /procedures:');
    for (const l of consoleLogs) console.log('  ', l);

    console.log('Failed requests after clicking /procedures:');
    for (const f of failedRequests) console.log('  ', f);

    const urlRes = await send('Runtime.evaluate', {
      expression: 'window.location.href'
    });
    console.log('Current URL in browser:', urlRes.result.value);

    const titleRes = await send('Runtime.evaluate', {
      expression: 'document.title'
    });
    console.log('Current page title:', titleRes.result.value);

    // Test clicking language switch
    console.log('\nTesting click on language switch link:');
    const langRes = await send('Runtime.evaluate', {
      expression: `(function() {
        const a = document.querySelector('.btn-lang-toggle');
        if (!a) return 'Link .btn-lang-toggle not found';
        a.click();
        return 'Clicked ' + a.href;
      })()`
    });
    console.log('Click result:', langRes);

    await new Promise(r => setTimeout(r, 3000));

    const urlRes2 = await send('Runtime.evaluate', {
      expression: 'window.location.href'
    });
    console.log('Current URL after lang switch:', urlRes2.result.value);

    const titleRes2 = await send('Runtime.evaluate', {
      expression: 'document.title'
    });
    console.log('Current page title after lang switch:', titleRes2.result.value);

    // Test mobile menu click on /
    console.log('\nNavigating to / and testing mobile menu link click...');
    await send('Page.navigate', { url: 'http://localhost:3000/' });
    await new Promise(r => setTimeout(r, 2000));

    console.log('Clicking hamburger on / ...');
    await send('Runtime.evaluate', {
      expression: 'document.querySelector(".mobile-hamburger-btn").click()'
    });
    await new Promise(r => setTimeout(r, 1000));

    const mobileLinkRes = await send('Runtime.evaluate', {
      expression: `(function() {
        const link = document.querySelector('.mobile-nav-links a[href="/procedures"]');
        if (!link) return 'Mobile link not found';
        link.click();
        return 'Clicked mobile link ' + link.href;
      })()`
    });
    console.log('Mobile click result:', mobileLinkRes);
    await new Promise(r => setTimeout(r, 3000));

    const urlAfterMobile = await send('Runtime.evaluate', { expression: 'window.location.href' });
    console.log('URL after mobile link click:', urlAfterMobile.result.value);

    // Test CV print button
    console.log('\nNavigating to /cv and testing print button...');
    await send('Page.navigate', { url: 'http://localhost:3000/cv' });
    await new Promise(r => setTimeout(r, 2000));
    await send('Runtime.evaluate', {
      expression: 'window.printCalled = false; window.print = function() { window.printCalled = true; };'
    });
    const printRes = await send('Runtime.evaluate', {
      expression: `(function() {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('طباعة') || b.textContent.includes('Print'));
        if (!btn) return 'Print button not found';
        btn.click();
        return 'Clicked print button';
      })()`
    });
    console.log('Print button click result:', printRes);
    await new Promise(r => setTimeout(r, 1500));
    const wasPrinted = await send('Runtime.evaluate', { expression: 'window.printCalled' });
    console.log('Was window.print triggered by @click?', wasPrinted.result.value);

    // Test theme toggle button
    console.log('\nTesting theme toggle button...');
    const beforeTheme = await send('Runtime.evaluate', {
      expression: 'document.documentElement.getAttribute("data-theme") || "light"'
    });
    console.log('Theme before click:', beforeTheme.result.value);

    await send('Runtime.evaluate', {
      expression: 'document.querySelector(".btn-theme-toggle").click()'
    });
    // Wait for resumable async handler execution
    await new Promise(r => setTimeout(r, 1500));

    const afterTheme = await send('Runtime.evaluate', {
      expression: 'document.documentElement.getAttribute("data-theme") || "light"'
    });
    console.log('Theme after click (with wait):', afterTheme.result.value);

    console.log('\nAll console logs captured during test:');
    for (const l of consoleLogs) console.log('  ', l);
    console.log('All failed requests during test:');
    for (const f of failedRequests) console.log('  ', f);

    ws.close();
  } catch(e) {
    console.error('Test error:', e);
  } finally {
    edge.kill();
  }
}

test();
