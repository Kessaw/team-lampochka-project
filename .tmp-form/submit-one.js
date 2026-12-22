const fs = require('fs');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';
const FORM_ID = '1FAIpQLSf0nO1WuyjAKHati9WqDAXy6p3M7jD0lH9EKbk1lEvS9aShUw';
const VIEW = `https://docs.google.com/forms/d/e/${FORM_ID}/viewform`;
const RESPONSE = `https://docs.google.com/forms/d/e/${FORM_ID}/formResponse`;
const ENTRIES = {
  age: '143761182', walk: '900658320', q3: '1830096938', q4: '295681568',
  q5: '191362206', q6: '1379475615', q7: '97644524', q8: '696274282',
  q9: '1529682071', q10: '1274496869', q11: '85136203', q12: '274827100', q13: '1794203476'
};
function decodeHtml(s){return s.replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,'&');}
function extractHidden(html){
  const re=/<input[^>]*type="hidden"[^>]*>/g; let m; const out={};
  while((m=re.exec(html))){
    const tag=m[0];
    const name=(tag.match(/name="([^"]*)"/)||[])[1];
    let value=(tag.match(/value="([^"]*)"/)||[])[1];
    if(name && value !== undefined) out[name]=decodeHtml(value);
  }
  return out;
}
async function submit(row){
  const getRes=await fetch(VIEW,{headers:{'user-agent':UA}});
  const html=await getRes.text();
  if(getRes.status!==200) throw new Error('GET form status '+getRes.status);
  const cookies=(getRes.headers.getSetCookie?getRes.headers.getSetCookie():[]).map(c=>c.split(';')[0]).join('; ');
  const hidden=extractHidden(html);
  const p=new URLSearchParams();
  for(const k of ['age','walk','q3','q4','q5','q6','q7','q8','q10','q12']){
    p.append('entry.'+ENTRIES[k], row[k]);
  }
  for(const v of row.q9) p.append('entry.'+ENTRIES.q9, v);
  for(const v of row.q11) p.append('entry.'+ENTRIES.q11, v);
  if(row.q13) p.append('entry.'+ENTRIES.q13, row.q13);
  p.append('fvv', hidden.fvv || '1');
  p.append('partialResponse', hidden.partialResponse || '');
  p.append('pageHistory', '0,1,2');
  p.append('fbzx', hidden.fbzx || '');
  p.append('submissionTimestamp', hidden.submissionTimestamp || '-1');
  const postRes=await fetch(RESPONSE,{method:'POST',redirect:'follow',headers:{
    'content-type':'application/x-www-form-urlencoded',
    'user-agent':UA,
    'referer':VIEW,
    'origin':'https://docs.google.com',
    'cookie':cookies
  },body:p.toString()});
  const txt=await postRes.text();
  return {row:row.id,getStatus:getRes.status,postStatus:postRes.status,finalUrl:postRes.url,len:txt.length,success:/Спасибо|ответы отправлены|Спасибо!/i.test(txt)};
}
(async()=>{
  const rows=JSON.parse(fs.readFileSync('.tmp-form/responses.json','utf8'));
  const idx=Number(process.argv[2] ?? 0);
  console.log('submitting', rows[idx].id);
  const result=await submit(rows[idx]);
  console.log(JSON.stringify(result,null,2));
})();
