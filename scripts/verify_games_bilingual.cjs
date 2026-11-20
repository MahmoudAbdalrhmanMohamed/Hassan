const http = require('http');

function checkGameText(path, expectedSnippet) {
  return new Promise((resolve, reject) => {
    http.get('http://127.0.0.1:3000' + path, (res) => {
      let d = '';
      res.on('data', c => d += c);
      res.on('end', () => {
        const found = d.includes(expectedSnippet);
        resolve({ path, expectedSnippet, found, length: d.length });
      });
    }).on('error', reject);
  });
}

async function run() {
  console.log('--- TESTING ARABIC ROUTE (/games) ---');
  console.log(await checkGameText('/games', 'شجرة قرارات الهاسب'));
  console.log(await checkGameText('/games', 'نعم (Yes)'));
  console.log(await checkGameText('/games', 'تحدي فرز وتصنيف المخاطر'));
  console.log(await checkGameText('/games', 'خطر بيولوجي (حيوي)'));
  console.log(await checkGameText('/games', 'فاحص درجات الحرارة'));
  console.log(await checkGameText('/games', 'منطقة التبريد الآمن'));

  console.log('--- TESTING ENGLISH ROUTE (/en/games) ---');
  console.log(await checkGameText('/en/games', 'HACCP Decision Tree Simulator'));
  console.log(await checkGameText('/en/games', 'Yes'));
  console.log(await checkGameText('/en/games', 'Food Safety Hazard Sorter Challenge'));
  console.log(await checkGameText('/en/games', 'Biological Hazard'));
  console.log(await checkGameText('/en/games', 'Cold Chain &amp; Thermal Limit Auditor'));
  console.log(await checkGameText('/en/games', 'Safe Refrigeration'));
}

run().catch(console.error);
