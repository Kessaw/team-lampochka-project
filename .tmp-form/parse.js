const fs = require('fs');
const html = fs.readFileSync(process.argv[2], 'utf8');
const marker = 'var FB_PUBLIC_LOAD_DATA_ = ';
const i = html.indexOf(marker);
console.log('marker at', i);
const start = i + marker.length;
const end = html.indexOf(';</script>', start);
const raw = html.slice(start, end);
console.log('raw length', raw.length, raw.slice(0, 80));
let data;
try { data = JSON.parse(raw); console.log('JSON parse OK'); }
catch(e) { console.log('JSON parse failed:', e.message); process.exit(1); }
function walk(x, depth=0, out=[]) {
  if (Array.isArray(x)) {
    if (x.length && typeof x[0] === 'number' && typeof x[1] === 'string') {
      // maybe item descriptor; print compact if contains entry id patterns
    }
    for (const v of x) walk(v, depth+1, out);
  }
}
// print top-level shape
console.log('top length', data.length);
console.log('data[1] type', typeof data[1], 'len', Array.isArray(data[1]) ? data[1].length : '-');
const s = JSON.stringify(data);
console.log('total JSON chars', s.length);
// find all strings that look like question titles and their surrounding structure is hard; print selected parts
const formItems = data[1] && data[1][1];
console.log('data[1][1] length', Array.isArray(formItems) ? formItems.length : '-');
if (Array.isArray(formItems)) {
  for (let idx=0; idx<formItems.length; idx++) {
    const it = formItems[idx];
    console.log('ITEM', idx, JSON.stringify(it).slice(0, 600));
  }
}
