const path = require('path');
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('file://' + path.join(__dirname, 'cv.html'));
  await p.pdf({ path: path.join(__dirname, '../../assets/Gautam-CV.pdf'), preferCSSPageSize: true });
  await b.close();
})();
