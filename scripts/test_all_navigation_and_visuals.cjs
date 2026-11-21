const { spawn } = require('child_process');
const os = require('os');
const path = require('path');

async function testAll() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const tmpDir = path.join(os.tmpdir(), 'edge-full-test-' + Date.now());
  const edge = spawn(edgePath, [
    '--headless',
    '--window-size=1280,900',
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
    await send('Page.enable');
    await send('Runtime.enable');
    await send('Network.enable');

    console.log('1. Navigating to http://localhost:3000/ (Desktop 1280x900)...');
    await send('Page.navigate', { url: 'http://localhost:3000/' });
    await new Promise(r => setTimeout(r, 2000));

    const homeCheck = await send('Runtime.evaluate', {
      expression: `({
        title: document.title,
        bodyFont: getComputedStyle(document.body).fontFamily,
        hasTailwind: Boolean(document.querySelector('link[href*="tailwind.css"]')),
        desktopNavDisplay: getComputedStyle(document.getElementById('primary-desktop-nav')).display,
        heroCols: getComputedStyle(document.querySelector('.grid.grid-cols-1.lg\\:grid-cols-12')).gridTemplateColumns.split(' ').length,
        rxCardCount: document.querySelectorAll('.rx-card').length,
        rxDoubleCardCount: document.querySelectorAll('.rx-card-double').length
      })`,
      returnByValue: true
    });
    console.log('Home Page Check:', JSON.stringify(homeCheck.result.value, null, 2));

    const routesToTest = ['/procedures', '/games', '/cv', '/faq', '/contact'];
    for (const route of routesToTest) {
      console.log(`\nNavigating to ${route} via desktop nav link click...`);
      const clickRes = await send('Runtime.evaluate', {
        expression: `(function() {
          const link = document.querySelector('#primary-desktop-nav a[href="${route}"]');
          if (!link) return 'Link not found!';
          link.click();
          return 'Clicked ' + link.href;
        })()`,
        returnByValue: true
      });
      console.log('Click result:', clickRes.result.value);

      await new Promise(r => setTimeout(r, 2000));

      const routeCheck = await send('Runtime.evaluate', {
        expression: `({
          url: window.location.href,
          title: document.title,
          bodyFont: getComputedStyle(document.body).fontFamily,
          activeNavPill: document.querySelector('#primary-desktop-nav a.rx-nav-active')?.textContent?.trim()
        })`,
        returnByValue: true
      });
      console.log(`${route} Check:`, JSON.stringify(routeCheck.result.value, null, 2));
    }

    // Now test language switch on /contact
    console.log('\nTesting language switch from Arabic to English...');
    const langClick = await send('Runtime.evaluate', {
      expression: `(function() {
        const link = document.getElementById('btn-lang-switch');
        if (!link) return 'Lang button not found';
        link.click();
        return 'Clicked ' + link.href;
      })()`,
      returnByValue: true
    });
    console.log('Language switch click result:', langClick.result.value);

    await new Promise(r => setTimeout(r, 2000));

    const enCheck = await send('Runtime.evaluate', {
      expression: `({
        url: window.location.href,
        htmlLang: document.documentElement.lang,
        htmlDir: document.documentElement.dir,
        bodyFont: getComputedStyle(document.body).fontFamily,
        title: document.title
      })`,
      returnByValue: true
    });
    console.log('English Page Check:', JSON.stringify(enCheck.result.value, null, 2));

    console.log('\n--- Exceptions captured ---');
    console.log('Total exceptions:', exceptions.length);
    for (const e of exceptions) console.log('  ', e.text);

    console.log('\n--- Failed Requests (>=400) ---');
    console.log('Total failed requests:', failedUrls.length);
    for (const f of failedUrls) console.log('  ', f);

    ws.close();
  } finally {
    edge.kill();
  }
}

testAll().catch(console.error);
