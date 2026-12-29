const fs = require('fs');
const src = fs.readFileSync('src/i18n/messages.ts', 'utf8');
for (const k of ['type','national','free_trial','no_features_available','business','business_package','items','features']) {
  const i1 = src.indexOf('"' + k + '":');
  const i2 = src.indexOf("'" + k + "':");
  const i = i1 >= 0 ? i1 : i2;
  if (i < 0) { console.log(k, 'MISSING'); continue; }
  const rest = src.slice(i, i + 200);
  const m = rest.match(/:\s*("((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)')/);
  console.log(k, '=', m ? (m[2] !== undefined ? m[2] : m[3]) : '?');
}
