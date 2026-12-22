const fs=require('fs');
(async()=>{
  const target='https://docs.google.com/forms/d/e/1FAIpQLSf0nO1WuyjAKHati9WqDAXy6p3M7jD0lH9EKbk1lEvS9aShUw/viewanalytics?hl=ru&x='+Date.now();
  const api=`https://api.microlink.io/?url=${encodeURIComponent(target)}&screenshot=true&meta=false&viewport.width=1200&viewport.height=900&waitUntil=networkidle0`;
  const res=await fetch(api,{headers:{'user-agent':'Mozilla/5.0'}});
  const txt=await res.text();
  console.log('api status',res.status,txt.slice(0,800));
  const data=JSON.parse(txt);
  if(data?.data?.screenshot?.url){
    const r=await fetch(data.data.screenshot.url); const b=Buffer.from(await r.arrayBuffer());
    fs.writeFileSync('.tmp-form/final-top-test.png', b);
    console.log('screenshot', data.data.screenshot.width, data.data.screenshot.height, b.length);
  }
})();
