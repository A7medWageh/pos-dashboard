import fs from 'fs';

const src = fs.readFileSync('src/i18n/messages.ts', 'utf8');

const grab = (name) => {
  const start = src.indexOf(`export const ${name}: Record<string, string> = `);
  if (start < 0) return null;
  const brace = src.indexOf('{', start);
  let depth = 0;
  let i = brace;
  let inStr = false;
  let esc = false;
  for (; i < src.length; i++) {
    const ch = src[i];
    if (inStr) {
      if (esc) esc = false;
      else if (ch === '\\') esc = true;
      else if (ch === '"') inStr = false;
      continue;
    }
    if (ch === '"') {
      inStr = true;
      continue;
    }
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) {
        i++;
        break;
      }
    }
  }
  return JSON.parse(src.slice(brace, i));
};

const ar = grab('arMessages');
const en = grab('enMessages');
const keys = process.argv.slice(2);
for (const k of keys) console.log(k, '=> AR:', JSON.stringify(ar[k]), '| EN:', JSON.stringify(en[k]));
