const data=JSON.parse(require('fs').readFileSync('.tmp-form/analytics-data.json','utf8'));
console.log('total responses (data[5]):', data[5]);
console.log(JSON.stringify(data[3], null, 2));
console.log('--- data[7] ---'); console.log(JSON.stringify(data[7]));
