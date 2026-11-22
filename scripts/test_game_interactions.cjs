const { spawn } = require('child_process');
const os = require('os');
const path = require('path');
const fs = require('fs');

async function testGameInteractions() {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const tmpDir = path.join(os.tmpdir(), 'edge-game-interact-' + Date.now());
  const proc = spawn(edgePath, [
    '--headless',
    '--window-size=1280,1000',
    '--remote-debugging-port=9226',
    '--no-first-run',
    '--no-default-browser-check',
    '--user-data-dir=' + tmpDir
  ]);

  await new Promise(r => setTimeout(r, 1800));

  try {
    const listRes = await fetch('http://127.0.0.1:9226/json/list');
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

    const consoleMessages = [];
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.method === 'Runtime.consoleAPICalled') {
        consoleMessages.push(data.params);
      }
      if (data.method === 'Runtime.exceptionThrown') {
        console.error('EXCEPTION THROWN:', data.params);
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
    await new Promise(r => setTimeout(r, 2000));

    // Test Tab 1: HACCP
    console.log('Testing HACCP buttons...');
    const haccpBtns = await send('Runtime.evaluate', {
      expression: 'Array.from(document.querySelectorAll("button")).map(b => b.innerText.trim()).filter(Boolean)'
    });
    console.log('Available buttons on page:', haccpBtns.result.value);

    // Let's find and click "نعم" button in Question 1
    const clickYes = await send('Runtime.evaluate', {
      expression: `(() => {
        const btns = Array.from(document.querySelectorAll("button"));
        const yesBtn = btns.find(b => b.innerText.includes("نعم") || b.innerText.includes("Yes"));
        if (yesBtn) {
          yesBtn.click();
          return { clicked: true, text: yesBtn.innerText };
        }
        return { clicked: false };
      })()`
    });
    console.log('Click Yes result:', clickYes.result.value);
    await new Promise(r => setTimeout(r, 600));

    // Check Question step now
    const stepAfter = await send('Runtime.evaluate', {
      expression: 'document.body.innerText.includes("السؤال 2 من 4")'
    });
    console.log('Advanced to Question 2:', stepAfter.result.value);

    // Now switch to Tab 2: Sorter
    console.log('Switching to Tab 2...');
    await send('Runtime.evaluate', {
      expression: 'document.querySelectorAll("button[role=\'tab\']")[1].click()'
    });
    await new Promise(r => setTimeout(r, 600));

    // Click biological hazard
    const clickBio = await send('Runtime.evaluate', {
      expression: `(() => {
        const btns = Array.from(document.querySelectorAll("button"));
        const bio = btns.find(b => b.innerText.includes("بيولوجي") || b.innerText.includes("Biological"));
        if (bio) {
          bio.click();
          return { clicked: true, text: bio.innerText };
        }
        return { clicked: false };
      })()`
    });
    console.log('Click Bio result:', clickBio.result.value);
    await new Promise(r => setTimeout(r, 600));

    const sorterScore = await send('Runtime.evaluate', {
      expression: `(() => {
        return { text: document.body.innerText.slice(0, 500) };
      })()`
    });
    console.log('Console messages:', consoleMessages.map(m => m.args.map(a => a.value).join(' ')));

    ws.close();
  } finally {
    proc.kill();
  }
}

testGameInteractions();
