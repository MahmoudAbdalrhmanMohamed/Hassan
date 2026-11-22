const { spawn } = require('child_process');
const os = require('os');
const path = require('path');
const fs = require('fs');

async function testGameplay() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const tmpDir = path.join(os.tmpdir(), 'edge-gameplay-' + Date.now());
  const proc = spawn(edgePath, [
    '--headless',
    '--window-size=1280,1100',
    '--remote-debugging-port=9231',
    '--no-first-run',
    '--no-default-browser-check',
    '--user-data-dir=' + tmpDir
  ]);

  await new Promise(r => setTimeout(r, 1800));

  try {
    const listRes = await fetch('http://127.0.0.1:9231/json/list');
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

    const exceptions = [];
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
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

    // --- TEST 1: HACCP Decision Tree ---
    console.log('Testing HACCP Q1 Click Yes...');
    await send('Runtime.evaluate', {
      expression: `(() => {
        const btns = Array.from(document.querySelectorAll("#panel-haccp button"));
        const yesBtn = btns.find(b => b.innerText.includes("نعم") || b.innerText.includes("Yes"));
        if (yesBtn) yesBtn.click();
      })()`
    });
    await new Promise(r => setTimeout(r, 600));

    console.log('Testing HACCP Q2 Click Yes (should conclude CCP)...');
    await send('Runtime.evaluate', {
      expression: `(() => {
        const btns = Array.from(document.querySelectorAll("#panel-haccp button"));
        const yesBtn = btns.find(b => b.innerText.includes("نعم") || b.innerText.includes("Yes"));
        if (yesBtn) yesBtn.click();
      })()`
    });
    await new Promise(r => setTimeout(r, 600));

    let shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/origin/.gemini/antigravity/brain/f608b844-ce3b-44b3-a5f2-d7e3b19de6e8/gameplay_haccp_result.png', Buffer.from(shot.data, 'base64'));
    console.log('Saved gameplay_haccp_result.png');

    // --- TEST 2: Switch to Hazard Sorter and Click Bio ---
    console.log('Switching to Hazard Sorter...');
    await send('Runtime.evaluate', {
      expression: 'document.getElementById("tab-sorter").click()'
    });
    await new Promise(r => setTimeout(r, 1000));

    console.log('Clicking Biological Hazard button...');
    await send('Runtime.evaluate', {
      expression: `(() => {
        const btns = Array.from(document.querySelectorAll("#panel-sorter button"));
        const bioBtn = btns.find(b => b.innerText.includes("بيولوجي") || b.innerText.includes("Bio"));
        if (bioBtn) bioBtn.click();
      })()`
    });
    await new Promise(r => setTimeout(r, 800));

    shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/origin/.gemini/antigravity/brain/f608b844-ce3b-44b3-a5f2-d7e3b19de6e8/gameplay_sorter_result.png', Buffer.from(shot.data, 'base64'));
    console.log('Saved gameplay_sorter_result.png');

    // --- TEST 3: Switch to Cold Chain and Audit ---
    console.log('Switching to Cold Chain Auditor...');
    await send('Runtime.evaluate', {
      expression: 'document.getElementById("tab-temp").click()'
    });
    await new Promise(r => setTimeout(r, 1000));

    console.log('Clicking 3°C preset...');
    await send('Runtime.evaluate', {
      expression: `(() => {
        const btns = Array.from(document.querySelectorAll("#panel-temp button"));
        const preset3 = btns.find(b => b.innerText.includes("3°م") || b.innerText.includes("3°C"));
        if (preset3) preset3.click();
      })()`
    });
    await new Promise(r => setTimeout(r, 500));

    console.log('Clicking Execute Audit...');
    await send('Runtime.evaluate', {
      expression: `(() => {
        const btns = Array.from(document.querySelectorAll("#panel-temp button"));
        const auditBtn = btns.find(b => b.innerText.includes("تنفيذ فحص") || b.innerText.includes("Execute"));
        if (auditBtn) auditBtn.click();
      })()`
    });
    await new Promise(r => setTimeout(r, 800));

    shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/origin/.gemini/antigravity/brain/f608b844-ce3b-44b3-a5f2-d7e3b19de6e8/gameplay_temp_result.png', Buffer.from(shot.data, 'base64'));
    console.log('Saved gameplay_temp_result.png');

    console.log('Total exceptions thrown:', exceptions.length);
    ws.close();
  } finally {
    proc.kill();
  }
}

testGameplay();
