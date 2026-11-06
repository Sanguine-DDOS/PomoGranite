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
  // Large desktop resolution to view full curated window
  await page.setViewport({ width: 1440, height: 960 });

  await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 1200));

  await page.screenshot({ path: path.join(ARTIFACT_DIR, '09_curated_minimalist_neon.png') });
  console.log('Saved 09_curated_minimalist_neon.png');

  await browser.close();
  console.log('Curated verification complete.');
}

run();

