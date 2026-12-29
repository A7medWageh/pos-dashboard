const fs = require('fs');
const p = 'C:\\Users\\user\\.qoder\\projects\\C--Users-user-Desktop-pos-dashboard\\52851301-5001-40d6-8837-bda15cb91cab.jsonl';
const lines = fs.readFileSync(p, 'utf8').split('\n');
const line = JSON.parse(lines[22815]);
let text = '';
const c = line.message.content;
if (Array.isArray(c)) {
  for (const part of c) {
    if (part.type === 'tool_result') {
      text += typeof part.content === 'string' ? part.content : JSON.stringify(part.content);
    }
  }
}
const start = text.indexOf('"');
const end = text.lastIndexOf('"');
const inner = text.slice(start + 1, end);
const unescaped = JSON.parse('"' + inner + '"');
const json = JSON.parse(unescaped);
fs.writeFileSync('.qa/device-rows.json', JSON.stringify(json, null, 2));
console.log('rows', json.rows.length);
console.log(JSON.stringify(json.rows.map((r) => ({ id: r.id, slug: r.slug, image: r.device_image })), null, 2));
