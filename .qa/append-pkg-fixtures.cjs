const fs = require('fs');
const rows = JSON.parse(fs.readFileSync('.qa/package-rows.json', 'utf8'));
const feats = JSON.parse(fs.readFileSync('.qa/package-features.json', 'utf8'));

const packages = {
  packages: {
    data: rows.rows,
    paginate: rows.paginate,
  },
};

const featureSlugs = {
  data: feats.features,
};

const block =
  '\n/** `GET /package/packages` page 1 captured from the live dashboard (QA only). */\n' +
  'export const packagesFixture = ' +
  JSON.stringify(packages, null, 2) +
  ' as { packages: { data: Array<Record<string, unknown>>; paginate: Record<string, number> } };\n' +
  '\n/** `GET /package/feature-slugs` captured from the live add-package autocomplete (QA only). */\n' +
  'export const packageFeatureSlugsFixture = ' +
  JSON.stringify(featureSlugs, null, 2) +
  ';\n';

fs.appendFileSync('src/visual-qa/fixtures.ts', block);
console.log('appended', block.length, 'bytes');
