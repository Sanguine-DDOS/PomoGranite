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

  // 1. Ensure settings use fluid-orbs, balanced intensity, default theme
  await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
  await page.evaluate(() => {
    const raw = localStorage.getItem('pomofocus_settings_v2');
    const settings = raw ? JSON.parse(raw) : {};
    settings.motionStyle = 'fluid-orbs';
    settings.motionIntensity = 'balanced';
    settings.theme = 'default';
    localStorage.setItem('pomofocus_settings_v2', JSON.stringify(settings));
  });
  await page.reload({ waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 1200));

  // Screenshot 1: Desktop Home with Reconstructed Wave Geometry
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'reconstructed_wave_01_desktop.png') });
  console.log('Saved reconstructed_wave_01_desktop.png');

  // 2. Wide Screen Viewport (1920x1080) to ensure zero unfinished ends or right-edge cuts
  await page.setViewport({ width: 1920, height: 1080 });
  await new Promise((r) => setTimeout(r, 600));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'reconstructed_wave_02_ultrawide.png') });
  console.log('Saved reconstructed_wave_02_ultrawide.png');

  // Reset viewport to 1440x900
  await page.setViewport({ width: 1440, height: 900 });

  // 3. Test Cosmic Dark Theme (Crimson / Violet) as seen in user's defect screenshots
  await page.evaluate(() => {
    const raw = localStorage.getItem('pomofocus_settings_v2');
    const settings = raw ? JSON.parse(raw) : {};
    settings.theme = 'cosmic';
    localStorage.setItem('pomofocus_settings_v2', JSON.stringify(settings));
  });
  await page.reload({ waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 1000));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'reconstructed_wave_03_cosmic_theme.png') });
  console.log('Saved reconstructed_wave_03_cosmic_theme.png');

  // 4. Start Timer to observe luminous surge and fluid motion
  const startBtn = await page.evaluateHandle(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    return btns.find(b => b.textContent && b.textContent.includes('Start Focus'));
  });
  if (startBtn && startBtn.asElement()) {
    await startBtn.asElement().click();
    await new Promise((r) => setTimeout(r, 2000));
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'reconstructed_wave_04_running_timer.png') });
    console.log('Saved reconstructed_wave_04_running_timer.png');
  }

  // 5. Open Settings Modal to check Motion & Font tab and mini-previews
  const settingsBtn = await page.evaluateHandle(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    return btns.find(b => b.getAttribute('title')?.includes('Preferences') || b.querySelector('svg.lucide-settings'));
  });
  if (settingsBtn && settingsBtn.asElement()) {
    await settingsBtn.asElement().click();
    await new Promise((r) => setTimeout(r, 600));

    // Click "Motion & Font" tab in settings
    await page.evaluate(() => {
      const tabs = Array.from(document.querySelectorAll('button'));
      const motionTab = tabs.find(t => t.textContent && t.textContent.includes('Motion & Font'));
      if (motionTab) motionTab.click();
    });
    await new Promise((r) => setTimeout(r, 800));
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'reconstructed_wave_05_settings_motion.png') });
    console.log('Saved reconstructed_wave_05_settings_motion.png');
  }

  // 6. Test Matcha Green Theme
  await page.evaluate(() => {
    const raw = localStorage.getItem('pomofocus_settings_v2');
    const settings = raw ? JSON.parse(raw) : {};
    settings.theme = 'matcha';
    localStorage.setItem('pomofocus_settings_v2', JSON.stringify(settings));
  });
  await page.reload({ waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 1000));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'reconstructed_wave_06_matcha_theme.png') });
  console.log('Saved reconstructed_wave_06_matcha_theme.png');

  await browser.close();
  console.log('All verification screenshots captured successfully!');
}

run();
