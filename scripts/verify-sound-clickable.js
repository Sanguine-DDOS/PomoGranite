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
  await new Promise(r => setTimeout(r, 1000));

  // 1. Open the Ambient Sound dropdown in the upper tab
  const headerBtn = await page.evaluateHandle(() => {
    const btns = Array.from(document.querySelectorAll('header button, div button'));
    return btns.find(b => b.textContent && (b.textContent.includes('Muted') || b.textContent.includes('Rainfall')));
  });

  if (headerBtn) {
    await headerBtn.click();
    await new Promise(r => setTimeout(r, 400));
  }

  // Screenshot initial open state
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sound_dropdown_01_open.png') });
  console.log('Saved sound_dropdown_01_open.png');

  // 2. Click "Rainfall" with real mouse click
  const rainBtn = await page.evaluateHandle(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    return btns.find(b => b.textContent && b.textContent.trim() === 'Rainfall');
  });

  if (rainBtn) {
    await rainBtn.click();
    await new Promise(r => setTimeout(r, 400));
  }

  // Screenshot with Rainfall active and volume slider visible
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sound_dropdown_02_rainfall_active.png') });
  console.log('Saved sound_dropdown_02_rainfall_active.png');

  // 3. Click "Ocean Waves" with real mouse click
  const wavesBtn = await page.evaluateHandle(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    return btns.find(b => b.textContent && b.textContent.trim() === 'Ocean Waves');
  });

  if (wavesBtn) {
    await wavesBtn.click();
    await new Promise(r => setTimeout(r, 400));
  }

  // Screenshot with Ocean Waves active
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sound_dropdown_03_waves_active.png') });
  console.log('Saved sound_dropdown_03_waves_active.png');

  // Verify settings in localStorage
  const savedSettings = await page.evaluate(() => {
    const raw = localStorage.getItem('pomofocus_settings_v2');
    return raw ? JSON.parse(raw) : null;
  });
  console.log('Current stored ambientSound:', savedSettings?.ambientSound);

  await browser.close();
}

run();

