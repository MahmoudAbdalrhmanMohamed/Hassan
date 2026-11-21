const { spawn } = require('child_process');
const os = require('os');
const path = require('path');
const fs = require('fs');

async function testMobile() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const tmpDir = path.join(os.tmpdir(), 'edge-mobile-shots-' + Date.now());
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

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.id && pending.has(data.id)) {
        pending.get(data.id)(data.result);
        pending.delete(data.id);
      }
    };

    await new Promise(r => ws.onopen = r);

    await send('Page.enable');
    await send('Page.navigate', { url: 'http://localhost:3000/' });
    await new Promise(r => setTimeout(r, 1500));

    const shot1 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/origin/.gemini/antigravity/brain/f608b844-ce3b-44b3-a5f2-d7e3b19de6e8/mobile_closed.png', Buffer.from(shot1.data, 'base64'));
    console.log('Saved mobile_closed.png');

    // Click mobile menu button
    await send('Runtime.evaluate', {
      expression: `
        const btn = document.querySelector('button[aria-controls="mobile-nav-drawer"]');
        if (btn) btn.click();
      `
    });
    await new Promise(r => setTimeout(r, 1000));

    const shot2 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/origin/.gemini/antigravity/brain/f608b844-ce3b-44b3-a5f2-d7e3b19de6e8/mobile_open.png', Buffer.from(shot2.data, 'base64'));
    console.log('Saved mobile_open.png');

    ws.close();
  } finally {
    proc.kill();
  }
}

testMobile().catch(console.error);
