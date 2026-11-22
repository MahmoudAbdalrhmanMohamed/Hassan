const { spawn } = require('child_process');
const os = require('os');
const path = require('path');
const fs = require('fs');

async function testClick() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const tmpDir = path.join(os.tmpdir(), 'edge-tab-click-' + Date.now());
  const proc = spawn(edgePath, [
    '--headless',
    '--window-size=1280,1000',
    '--remote-debugging-port=9230',
    '--no-first-run',
    '--no-default-browser-check',
    '--user-data-dir=' + tmpDir
  ]);

  await new Promise(r => setTimeout(r, 1800));

  try {
    const listRes = await fetch('http://127.0.0.1:9230/json/list');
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

    const consoleLogs = [];
    const exceptions = [];

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.method === 'Runtime.consoleAPICalled') {
        consoleLogs.push(data.params.args.map(a => a.value || a.description).join(' '));
      }
      if (data.method === 'Runtime.exceptionThrown') {
        exceptions.push(data.params.exceptionDetails);
      }
      if (data.id && pending.has(data.id)) {
        pending.get(data.id)(data.result);
        pending.delete(data.id);
      }
    };

    await new Promise(r => ws.onopen = r);
    await send('Runtime.enable');
    await send('Page.enable');

    await send('Page.navigate', { url: 'http://localhost:3000/games' });
    await new Promise(r => setTimeout(r, 2500));

    // Click Tab 3: Temp
    console.log('Dispatching click on tab-temp...');
    await send('Runtime.evaluate', {
      expression: 'document.getElementById("tab-temp").click()'
    });

    await new Promise(r => setTimeout(r, 1500));

    console.log('Exceptions:', JSON.stringify(exceptions, null, 2));

    const panelTempVisible = await send('Runtime.evaluate', {
      expression: '(() => { const p = document.getElementById("panel-temp"); return { className: p.className, display: window.getComputedStyle(p).display }; })()',
      returnByValue: true
    });
    console.log('panel-temp:', panelTempVisible.result.value);

    const shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/origin/.gemini/antigravity/brain/f608b844-ce3b-44b3-a5f2-d7e3b19de6e8/tab_temp_result.png', Buffer.from(shot.data, 'base64'));
    console.log('Saved tab_temp_result.png');

    ws.close();
  } finally {
    proc.kill();
  }
}

testClick();
