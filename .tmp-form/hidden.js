const fs=require('fs');
const html=fs.readFileSync('.tmp-form/form.html','utf8');
const re=/<input[^>]*type="hidden"[^>]*>/g;
let m; while((m=re.exec(html))){
  const tag=m[0];
  const name=(tag.match(/name="([^"]*)"/)||[])[1];
  const value=(tag.match(/value="([^"]*)"/)||[])[1];
  console.log(name, '=', value);
}
console.log('--- form tag ---');
console.log((html.match(/<form[^>]*>/)||[])[0]);
