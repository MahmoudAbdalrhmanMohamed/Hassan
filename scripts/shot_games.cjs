const { spawn } = require('child_process');
const os = require('os');
const path = require('path');
const fs = require('fs');

async function shotGames() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const tmpDir = path.join(os.tmpdir(), 'edge-games-inspect-' + Date.now());
  const proc = spawn(edgePath, [
    '--headless',
    '--window-size=1280,1000',
    '--remote-debugging-port=9225',
    '--no-first-run',
    '--no-default-browser-check',
    '--user-data-dir=' + tmpDir
  ]);

  await new Promise(r => setTimeout(r, 1800));

  try {
    const listRes = await fetch('http://127.0.0.1:9225/json/list');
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
    await send('Runtime.enable');
    await send('Page.enable');

    await send('Page.navigate', { url: 'http://localhost:3000/games' });
    await new Promise(r => setTimeout(r, 1500));

    // Tab 1: HACCP
    let shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/origin/.gemini/antigravity/brain/f608b844-ce3b-44b3-a5f2-d7e3b19de6e8/games_tab1_haccp.png', Buffer.from(shot.data, 'base64'));

    // Click Tab 2: Sorter
    await send('Runtime.evaluate', {
      expression: 'document.querySelectorAll("button[role=\'tab\']")[1].click()'
    });
    await new Promise(r => setTimeout(r, 500));
    shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/origin/.gemini/antigravity/brain/f608b844-ce3b-44b3-a5f2-d7e3b19de6e8/games_tab2_sorter.png', Buffer.from(shot.data, 'base64'));

    // Click Tab 3: Temp
    await send('Runtime.evaluate', {
      expression: 'document.querySelectorAll("button[role=\'tab\']")[2].click()'
    });
    await new Promise(r => setTimeout(r, 500));
    shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/origin/.gemini/antigravity/brain/f608b844-ce3b-44b3-a5f2-d7e3b19de6e8/games_tab3_temp.png', Buffer.from(shot.data, 'base64'));

    console.log('Saved all 3 game tab screenshots');
    ws.close();
  } finally {
    proc.kill();
  }
}

shotGames();
