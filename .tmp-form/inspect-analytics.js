const fs = require('fs');
const html = fs.readFileSync('.tmp-form/analytics.html','utf8');
function contexts(needle, max=6, span=220) {
  let idx=0, n=0;
  while ((idx=html.indexOf(needle, idx)) !== -1 && n<max) {
    console.log(`--- ${needle} @${idx} ---`);
    console.log(html.slice(Math.max(0,idx-span), idx+span).replace(/\s+/g,' ').slice(0, 2*span));
    idx += needle.length; n++;
  }
}
contexts('1 ответ');
contexts('Копировать диаграмму');
contexts('143761182', 3, 300);
// inline script variable names
const vars=[...html.matchAll(/var\s+([A-Za-z0-9_]+)\s*=/g)].map(m=>m[1]);
console.log('vars:', [...new Set(vars)].join(', '));
// script snippets with response-ish names
for (const name of ['responseData','responses','answers','items','counts','analytics','viewanalytics']) {
  const idx=html.indexOf(name);
  console.log(name, idx);
  if(idx>=0) console.log(html.slice(Math.max(0,idx-100), idx+300).replace(/\s+/g,' '));
}
