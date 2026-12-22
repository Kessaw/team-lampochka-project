const fs=require('fs');
const html=fs.readFileSync('.tmp-form/analytics.html','utf8');
const marker='var ANALYTICS_LOAD_DATA_ = ';
const i=html.indexOf(marker);
console.log('marker at',i);
if(i<0) process.exit(0);
const start=i+marker.length;
const end=html.indexOf(';</script>',start);
const raw=html.slice(start,end);
console.log('raw len',raw.length, raw.slice(0,200));
fs.writeFileSync('.tmp-form/analytics-data.json', raw, 'utf8');
let data; try{data=JSON.parse(raw); console.log('parsed OK');}catch(e){console.log('parse err',e.message); process.exit(0);}
const s=JSON.stringify(data);
console.log('json chars',s.length);
console.log('top len',Array.isArray(data)?data.length:'obj');
console.log(s.slice(0,2000));
