const data=JSON.parse(require('fs').readFileSync('.tmp-form/analytics-data.json','utf8'));
console.log('top len',data.length);
for(let i=0;i<data.length;i++){
  const v=data[i];
  let desc;
  try{desc=JSON.stringify(v);}catch(e){desc=String(v);}
  console.log('IDX',i,'type',Array.isArray(v)?'array':typeof v,'len',Array.isArray(v)?v.length:'-', 'preview', String(desc).slice(0,500));
}
