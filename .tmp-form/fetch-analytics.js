const fs = require('fs');
(async () => {
  const url = 'https://docs.google.com/forms/d/e/1FAIpQLSf0nO1WuyjAKHati9WqDAXy6p3M7jD0lH9EKbk1lEvS9aShUw/viewanalytics';
  const res = await fetch(url, {headers: {'user-agent':'Mozilla/5.0'}});
  const text = await res.text();
  fs.writeFileSync('.tmp-form/analytics.html', text, 'utf8');
  console.log('status', res.status, 'len', text.length, 'final url', res.url);
  console.log(text.slice(0,300));
})();
