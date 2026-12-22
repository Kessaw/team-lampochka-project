const fs = require('fs');
(async () => {
  const url = 'https://docs.google.com/forms/d/e/1FAIpQLSf0nO1WuyjAKHati9WqDAXy6p3M7jD0lH9EKbk1lEvS9aShUw/viewform';
  const res = await fetch(url, {headers: {'user-agent':'Mozilla/5.0'}});
  const text = await res.text();
  fs.writeFileSync(process.argv[2], text, 'utf8');
  console.log('status', res.status, 'length', text.length, 'saved', process.argv[2]);
})();
