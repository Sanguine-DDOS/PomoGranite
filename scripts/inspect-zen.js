import puppeteer from 'puppeteer-core';
import path from 'path';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const ARTIFACT_DIR = 'C:\\Users\\HP\\.gemini\\antigravity\\brain\\3ac1dbc0-c5df-40d9-9bb8-55575bd500f9';

async function run() {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 500));

  // Set motionStyle to 'zen-lines' in localStorage and reload
  await page.evaluate(() => {
    const raw = localStorage.getItem('pomofocus_settings_v3');
    if (raw) {
      const s = JSON.parse(raw);
      s.motionStyle = 'zen-lines';
      localStorage.setItem('pomofocus_settings_v3', JSON.stringify(s));
    }
  });

  await page.reload({ waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 500));

  console.log('Capturing Zen Horizon across 2 seconds at 150ms intervals...');
  for (let i = 0; i < 14; i++) {
    await page.screenshot({ path: path.join(ARTIFACT_DIR, `zen_frame_${String(i).padStart(2, '0')}.png`) });
    await new Promise(r => setTimeout(r, 150));
  }

  console.log('Done capturing frames.');
  await browser.close();
}

run();

