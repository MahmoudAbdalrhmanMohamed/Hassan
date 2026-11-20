const http = require('http');

http.get('http://127.0.0.1:3456/games', (res) => {
  let d = '';
  res.on('data', c => d += c);
  res.on('end', () => {
    console.log('Does HTML contain "نعم (Yes)" button?', d.includes('نعم (Yes)') || d.includes('نعم'));
    console.log('Does HTML contain "نتيجة التحليل"?', d.includes('نتيجة التحليل'));
    const idx = d.indexOf('شجرة قرارات الهاسب');
    if (idx !== -1) {
      console.log(d.slice(idx, idx + 1500));
    }
  });
}).on('error', console.error);
