const fs=require('fs');
(async()=>{
  const url='https://iad.microlink.io/xdH2ZnYb8kgFuzhmBDYAo2MrGhKn-D17y8i0REtvBl02LMAVHODjH1Cs5Ai1-lUebF9wsp6NfpBMhBy9U3zm_A.png';
  const r=await fetch(url); console.log(r.status, r.headers.get('content-type'));
  const b=Buffer.from(await r.arrayBuffer()); fs.writeFileSync('.tmp-form/results-test.png',b); console.log('bytes',b.length);
})();
