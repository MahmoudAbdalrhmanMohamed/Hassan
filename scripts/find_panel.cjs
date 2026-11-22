const fs = require('fs');

async function check() {
  const res = await fetch('http://localhost:3000/games');
  const html = await res.text();
  fs.writeFileSync('G:/hassan_cv/el-hassan-resux-portfolio/scripts/rendered_games.html', html);

  const idx1 = html.indexOf('id="panel-haccp"');
  if (idx1 !== -1) {
    console.log('panel-haccp:', html.slice(Math.max(0, idx1 - 60), idx1 + 80));
  }
  const idx2 = html.indexOf('id="panel-sorter"');
  if (idx2 !== -1) {
    console.log('panel-sorter:', html.slice(Math.max(0, idx2 - 60), idx2 + 80));
  }
}
check();
