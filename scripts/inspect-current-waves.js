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

  // Set motion style to fluid-orbs and balanced intensity
  await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
  await page.evaluate(() => {
    const raw = localStorage.getItem('pomofocus_settings_v2');
    const settings = raw ? JSON.parse(raw) : {};
    settings.motionStyle = 'fluid-orbs';
    settings.motionIntensity = 'balanced';
    localStorage.setItem('pomofocus_settings_v2', JSON.stringify(settings));
  });
  await page.reload({ waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 1000));

  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'current_wave_state_1.png') });
  console.log('Saved current_wave_state_1.png');

  // Wait 3 seconds to capture mid-animation
  await new Promise((r) => setTimeout(r, 3000));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'current_wave_state_2.png') });
  console.log('Saved current_wave_state_2.png');

  await browser.close();
}

run();

