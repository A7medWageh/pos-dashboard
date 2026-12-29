const fs = require('fs');
const file = process.argv[2];
const s = fs.readFileSync(file, 'utf8');
let out = '', ind = 0, inStr = false, quote = '', esc = false;
for (let i = 0; i < s.length; i++) {
  const c = s[i];
  if (inStr) {
    out += c;
    if (esc) { esc = false; continue; }
    if (c === '\\') { esc = true; continue; }
    if (c === quote) inStr = false;
    continue;
  }
  if (c === '"' || c === "'" || c === '`') { inStr = true; quote = c; out += c; continue; }
  if (c === '{') { ind++; out += '{\n' + '  '.repeat(ind); continue; }
  if (c === '}') { ind = Math.max(0, ind - 1); out += '\n' + '  '.repeat(ind) + '}'; continue; }
  if (c === ',' && ind > 0) { out += ',\n' + '  '.repeat(ind); continue; }
  out += c;
}
fs.writeFileSync(file.replace(/\.js$/, '.pretty.js'), out);
console.log('done', out.split('\n').length, 'lines');
