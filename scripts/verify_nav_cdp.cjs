const { spawn } = require('child_process');
const os = require('os');
const path = require('path');

async function main() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const tmpDir = path.join(os.tmpdir(), 'edge-nav-' + Date.now());
  const edge = spawn(edgePath, [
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
    const pageTab = tabs.find(t => t.type === 'page');
    if (!pageTab) throw new Error('No page tab');
    const ws = new WebSocket(pageTab.webSocketDebuggerUrl);

    let id = 1;
    const send = (method, params = {}) => new Promise(res => {
      const cur = id++;
      const handler = (evt) => {
        const d = JSON.parse(evt.data);
        if (d.id === cur) {
          ws.removeEventListener('message', handler);
          res(d.result);
        }
      };
      ws.addEventListener('message', handler);
      ws.send(JSON.stringify({ id: cur, method, params }));
    });

    await new Promise(r => ws.onopen = r);
    await send('Page.enable');
    await send('Runtime.enable');

    console.log('Navigating to http://localhost:3000/ ...');
    await send('Page.navigate', { url: 'http://localhost:3000/' });
    await new Promise(r => setTimeout(r, 2000));

    const checkBefore = await send('Runtime.evaluate', {
      expression: `({
        url: window.location.href,
        hasTailwindLink: Boolean(document.querySelector('link[href*="tailwind.css"]')),
        bodyFont: getComputedStyle(document.body).fontFamily,
        rxCardBorder: getComputedStyle(document.querySelector('.rx-card') || document.body).borderColor,
        navPillDisplay: getComputedStyle(document.querySelector('.rx-nav-pill') || document.querySelector('.nav-pill') || document.body).display
      })`,
      returnByValue: true
    });
    console.log('Before click state:', JSON.stringify(checkBefore.result.value, null, 2));

    console.log('\nClicking /procedures link...');
    await send('Runtime.evaluate', {
      expression: `(function() {
        const link = document.querySelector('a[href="/procedures"]');
        if (link) link.click();
      })()`
    });
    await new Promise(r => setTimeout(r, 2000));

    const checkAfter = await send('Runtime.evaluate', {
      expression: `({
        url: window.location.href,
        hasTailwindLink: Boolean(document.querySelector('link[href*="tailwind.css"]')),
        bodyFont: getComputedStyle(document.body).fontFamily,
        rxCardBorder: getComputedStyle(document.querySelector('.rx-card') || document.body).borderColor,
        navPillDisplay: getComputedStyle(document.querySelector('.rx-nav-pill') || document.querySelector('.nav-pill') || document.body).display
      })`,
      returnByValue: true
    });
    console.log('After click /procedures state:', JSON.stringify(checkAfter.result.value, null, 2));

    console.log('\nClicking /games link...');
    await send('Runtime.evaluate', {
      expression: `(function() {
        const link = document.querySelector('a[href="/games"]');
        if (link) link.click();
      })()`
    });
    await new Promise(r => setTimeout(r, 2000));

    const checkGames = await send('Runtime.evaluate', {
      expression: `({
        url: window.location.href,
        hasTailwindLink: Boolean(document.querySelector('link[href*="tailwind.css"]')),
        bodyFont: getComputedStyle(document.body).fontFamily,
        gamePanesCount: document.querySelectorAll('.game-pane').length,
        activeGamePaneDisplay: getComputedStyle(document.querySelector('.game-pane.is-active') || document.body).display
      })`,
      returnByValue: true
    });
    console.log('After click /games state:', JSON.stringify(checkGames.result.value, null, 2));

    ws.close();
  } finally {
    edge.kill();
  }
}

main().catch(console.error);
