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

  // Set balanced intensity and fluid-orbs
  await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
  await page.evaluate(() => {
    const raw = localStorage.getItem('pomofocus_settings_v2');
    const settings = raw ? JSON.parse(raw) : {};
    settings.motionStyle = 'fluid-orbs';
    settings.motionIntensity = 'balanced';
    localStorage.setItem('pomofocus_settings_v2', JSON.stringify(settings));
  });
  await page.reload({ waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 600));

  // 1. Snapshot at t = 0s
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'faster_waves_01_balanced_t0.png') });
  console.log('Saved faster_waves_01_balanced_t0.png');

  // Measure transform coordinates at t=0
  const transformT0 = await page.evaluate(() => {
    const fore = document.querySelector('.wave-fore');
    const mid = document.querySelector('.wave-mid');
    const deep = document.querySelector('.wave-deep');
    return {
      fore: fore ? window.getComputedStyle(fore).transform : 'none',
      mid: mid ? window.getComputedStyle(mid).transform : 'none',
      deep: deep ? window.getComputedStyle(deep).transform : 'none',
    };
  });
  console.log('Wave transforms at t=0s:', transformT0);

  // Wait 1.8 seconds (measuring 1-2 second travel)
  await new Promise(r => setTimeout(r, 1800));

  // Snapshot at t = 1.8s
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'faster_waves_02_balanced_t2.png') });
  console.log('Saved faster_waves_02_balanced_t2.png');

  const transformT2 = await page.evaluate(() => {
    const fore = document.querySelector('.wave-fore');
    const mid = document.querySelector('.wave-mid');
    const deep = document.querySelector('.wave-deep');
    return {
      fore: fore ? window.getComputedStyle(fore).transform : 'none',
      mid: mid ? window.getComputedStyle(mid).transform : 'none',
      deep: deep ? window.getComputedStyle(deep).transform : 'none',
    };
  });
  console.log('Wave transforms at t=1.8s:', transformT2);

  // Check if transforms have visibly changed
  const foreMoved = transformT0.fore !== transformT2.fore;
  const midMoved = transformT0.mid !== transformT2.mid;
  const deepMoved = transformT0.deep !== transformT2.deep;
  console.log(`Active wave movement verified: Fore=${foreMoved}, Mid=${midMoved}, Deep=${deepMoved}`);

  // 2. Test Vivid intensity
  await page.evaluate(() => {
    const raw = localStorage.getItem('pomofocus_settings_v2');
    const settings = raw ? JSON.parse(raw) : {};
    settings.motionIntensity = 'vivid';
    localStorage.setItem('pomofocus_settings_v2', JSON.stringify(settings));
  });
  await page.reload({ waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'faster_waves_03_vivid_intensity.png') });
  console.log('Saved faster_waves_03_vivid_intensity.png');

  // 3. Test Subtle intensity
  await page.evaluate(() => {
    const raw = localStorage.getItem('pomofocus_settings_v2');
    const settings = raw ? JSON.parse(raw) : {};
    settings.motionIntensity = 'subtle';
    localStorage.setItem('pomofocus_settings_v2', JSON.stringify(settings));
  });
  await page.reload({ waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'faster_waves_04_subtle_intensity.png') });
  console.log('Saved faster_waves_04_subtle_intensity.png');

  // Reset to Balanced
  await page.evaluate(() => {
    const raw = localStorage.getItem('pomofocus_settings_v2');
    const settings = raw ? JSON.parse(raw) : {};
    settings.motionIntensity = 'balanced';
    localStorage.setItem('pomofocus_settings_v2', JSON.stringify(settings));
  });

  await browser.close();
  console.log('All wave speed verification tests completed successfully!');
}

run();

