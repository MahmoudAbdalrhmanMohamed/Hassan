const http = require('http');

http.get('http://127.0.0.1:3456/games', (res) => {
  let d = '';
  res.on('data', c => d += c);
  res.on('end', () => {
    const clickMatches = d.match(/data-rx-on-click="[^"]*"/g);
    console.log('Total click handlers in HTML:', clickMatches ? clickMatches.length : 0);
    if (clickMatches) {
      console.log('All click handlers:');
      console.log(clickMatches);
    }
  });
}).on('error', console.error);
