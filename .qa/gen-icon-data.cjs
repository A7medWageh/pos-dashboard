const fs = require('fs');
const path = require('path');

const qa = 'C:/Users/user/Desktop/pos-dashboard/.qa';
const icons = JSON.parse(fs.readFileSync(path.join(qa, 'icons-full.json'), 'utf8'));
const live = fs.readFileSync(path.join(qa, 'live-index.js'), 'utf8');

const extras = [
  'image-search-outline',
  'chevron-down',
  'close',
  'magnify',
  'check',
  'information-outline',
  'lightbulb-outline',
  'plus',
  'help-circle-outline',
  'star-outline',
];

function extractBody(name) {
  const variants = [`"${name}":{body:'`, `${name}:{body:'`];
  for (const prefix of variants) {
    let from = 0;
    while (true) {
      const i = live.indexOf(prefix, from);
      if (i < 0) break;
      const before = i === 0 ? ',' : live[i - 1];
      if (prefix.startsWith(name) || /[,{]/.test(before)) {
        const start = live.indexOf("'", i + prefix.length - 1) + 1;
        let end = start;
        while (end < live.length) {
          if (live[end] === "'" && live[end - 1] !== '\\') break;
          end++;
        }
        const body = live.slice(start, end);
        if (body.includes('<path')) return body;
      }
      from = i + prefix.length;
    }
  }
  return '';
}

const sparklesBody =
  '<path fill="currentColor" d="m19 1l-1.26 2.75L15 5l2.74 1.26L19 9l1.25-2.74L23 5l-2.75-1.25M9 4L6.5 9.5L1 12l5.5 2.5L9 20l2.5-5.5L17 12l-5.5-2.5M19 15l-1.26 2.74L15 19l2.74 1.25L19 23l1.25-2.75L23 19l-2.75-1.26"/>';

const bodies = {};
for (const icon of icons) {
  const short = icon.name.replace(/^mdi:/, '');
  bodies[short] =
    short === 'sparkles' && !icon.body
      ? sparklesBody
      : icon.body || extractBody(short);
  if (!bodies[short]) console.error('missing body:', short);
}
for (const name of extras) {
  bodies[name] = extractBody(name);
  if (!bodies[name]) console.error('missing extra body:', name);
}

const list = icons.map(({ name, titleAr, titleEn, category, keywords }) => ({
  name,
  titleAr,
  titleEn,
  category,
  keywords,
}));

const out = `// Generated from the live dashboard's AdvantageIconPicker dataset (\`.qa/icons-full.json\`).
// Do not hand-edit the icon bodies; regenerate with \`.qa/gen-icon-data.cjs\`.

export interface AdvantageIconDef {
  name: string;
  titleAr: string;
  titleEn: string;
  category: string;
  keywords: string;
}

export const ADVANTAGE_ICONS: AdvantageIconDef[] = ${JSON.stringify(list, null, 2)};

export const ADVANTAGE_ICON_BODIES: Record<string, string> = ${JSON.stringify(bodies, null, 2)};
`;

fs.writeFileSync(
  'C:/Users/user/Desktop/pos-dashboard/src/features/website/features/iconData.ts',
  out
);
console.log('icons:', list.length, 'bodies:', Object.keys(bodies).length);
