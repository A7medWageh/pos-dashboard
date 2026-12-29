const fs = require('fs');
const s = fs.readFileSync('.qa/live-index.js', 'utf8');
const list = JSON.parse(fs.readFileSync('.qa/picker-icons.json', 'utf8'));
const missing = [];
const rows = list.map((x) => {
  const key = x.name.replace(/^mdi:/, '');
  let body = '';
  let found = false;
  for (const needle of ['"' + key + '":{body:\'', key + ':{body:\'']) {
    const i = s.indexOf(needle);
    if (i >= 0) {
      const start = i + needle.length;
      const end = s.indexOf("'", start);
      body = s.slice(start, end);
      found = true;
      break;
    }
  }
  if (!found) missing.push(key);
  return { ...x, body };
});
console.log('missing', missing);
console.log('first', rows[0].body.slice(0, 90));
fs.writeFileSync('.qa/icons-full.json', JSON.stringify(rows, null, 1));
