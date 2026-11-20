const http = require('http');

http.get('http://127.0.0.1:3456/games', (res) => {
  let d = '';
  res.on('data', c => d += c);
  res.on('end', () => {
    console.log('Total HTML length:', d.length);
    const bodyStart = d.indexOf('<main');
    const bodyEnd = d.indexOf('</main>');
    if (bodyStart !== -1 && bodyEnd !== -1) {
      const mainContent = d.slice(bodyStart, bodyEnd + 7);
      console.log('Main tag length:', mainContent.length);
      console.log('Snippet of main:', mainContent.slice(0, 1000));
      console.log('Last part of main:', mainContent.slice(-1000));
    } else {
      console.log('No <main> tag found!');
    }
  });
}).on('error', console.error);
