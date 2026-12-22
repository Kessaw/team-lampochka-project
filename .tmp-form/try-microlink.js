const fs = require('fs');
const target = encodeURIComponent('https://docs.google.com/forms/d/e/1FAIpQLSf0nO1WuyjAKHati9WqDAXy6p3M7jD0lH9EKbk1lEvS9aShUw/viewanalytics');
(async () => {
  try {
    const api = `https://api.microlink.io/?url=${target}&screenshot=true&meta=false&viewport.width=1200&viewport.height=1400&waitUntil=networkidle0`;
    const res = await fetch(api, {headers:{'user-agent':'Mozilla/5.0'}});
    console.log('microlink status', res.status);
    const txt = await res.text();
    console.log(txt.slice(0, 1500));
    fs.writeFileSync('.tmp-form/microlink.json', txt, 'utf8');
  } catch(e) { console.log('microlink error', e.message); }
})();
