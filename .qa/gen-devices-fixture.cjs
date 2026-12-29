const fs = require('fs');
const data = JSON.parse(fs.readFileSync('.qa/device-rows.json', 'utf8'));
const images = ['deviceOneImage', 'deviceTwoImage', 'deviceThreeImage', 'deviceFourImage', 'deviceFiveImage', 'deviceSixImage'];
const rows = data.rows.map((row, index) => ({
  ...row,
  device_image: images[index],
  image: '',
}));
const out = `\nexport const devicesSectionFixture = {\n  devices: {\n    data: ${JSON.stringify(rows, null, 2).replace(/\n/g, '\n    ')},\n    paginate: ${JSON.stringify(data.paginate, null, 2).replace(/\n/g, '\n    ')},\n  },\n};\n`;
fs.writeFileSync('.qa/devices-fixture.snippet.ts', out);
console.log(out.slice(0, 900));
