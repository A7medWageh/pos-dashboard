// Regenerate ADVANTAGE_ICON_BODIES in iconData.ts from the @mdi/js package
// (the same icon set the live dashboard renders), preserving the existing
// ADVANTAGE_ICONS list and any custom bodies not present in @mdi/js.
const fs = require('fs');
const mdi = require('@mdi/js');

const file = 'C:/Users/user/Desktop/pos-dashboard/src/features/website/features/iconData.ts';
const src = fs.readFileSync(file, 'utf8');
const match = src.match(/export const ADVANTAGE_ICON_BODIES: Record<string, string> = ([\s\S]*);\s*$/);
if (!match) throw new Error('bodies block not found');
const existing = eval('(' + match[1] + ')');

const camel = (n) =>
  'mdi' + n.split('-').map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join('');

const bodies = {};
for (const name of Object.keys(existing)) {
  const path = mdi[camel(name)];
  bodies[name] = path ? `<path fill="currentColor" d="${path}"/>` : existing[name];
}

const out = src.replace(
  match[0],
  `export const ADVANTAGE_ICON_BODIES: Record<string, string> = ${JSON.stringify(bodies, null, 2)};\n`
);
fs.writeFileSync(file, out);
console.log('bodies written:', Object.keys(bodies).length);
