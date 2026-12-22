const fs=require('fs');
(async()=>{
  const url='https://docs.google.com/forms/d/e/1FAIpQLSf0nO1WuyjAKHati9WqDAXy6p3M7jD0lH9EKbk1lEvS9aShUw/viewanalytics?x='+Date.now();
  const res=await fetch(url,{headers:{'user-agent':'Mozilla/5.0'}});
  const html=await res.text();
  const marker='var ANALYTICS_LOAD_DATA_ = ';
  const i=html.indexOf(marker);
  if(i<0){ console.log('no analytics marker',res.status,html.length); return; }
  const raw=html.slice(i+marker.length, html.indexOf(';</script>', i+marker.length));
  const data=JSON.parse(raw);
  console.log('status',res.status,'total responses',data[5]);
  console.log('answer blocks', data[3]?.length);
  fs.writeFileSync('.tmp-form/analytics-after-1.html', html, 'utf8');
})();
