const fs = require('fs');
const target = 'https://docs.google.com/forms/d/e/1FAIpQLSf0nO1WuyjAKHati9WqDAXy6p3M7jD0lH9EKbk1lEvS9aShUw/viewanalytics';
(async () => {
  try {
    const url = `https://image.thum.io/get/width/1200/crop/1800/${target}`;
    const res = await fetch(url, {headers:{'user-agent':'Mozilla/5.0'}});
    console.log('thum status', res.status, res.headers.get('content-type'));
    const buf = Buffer.from(await res.arrayBuffer());
    console.log('bytes', buf.length, 'head', buf.slice(0,20).toString('hex'));
    fs.writeFileSync('.tmp-form/thum-test.bin', buf);
  } catch(e) { console.log('thum error', e.message); }
})();
