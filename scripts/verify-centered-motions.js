import puppeteer from 'puppeteer-core';
import path from 'path';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const ARTIFACT_DIR = 'C:/Users/HP/.gemini/antigravity/brain/3ac1dbc0-c5df-40d9-9bb8-55575bd500f9';

async function main() {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900 });

    console.log('Navigating to app...');
    await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
    await new Promise((r) => setTimeout(r, 1200));

    // 1. Centered Dashboard Screenshot
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'dashboard_01_centered.png'),
    });
    console.log('Saved dashboard_01_centered.png');

    // 2. Click Statistics in the sidebar
    console.log('Navigating to Statistics tab...');
    await page.evaluate(() => {
      const items = Array.from(document.querySelectorAll('aside button'));
      const statsBtn = items.find((b) => b.textContent && b.textContent.includes('Statistics'));
      if (statsBtn) statsBtn.click();
    });
    await new Promise((r) => setTimeout(r, 800));

    // Screenshot of Statistics View with Focus Momentum & Soundscapes
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'statistics_01_view.png'),
    });
    console.log('Saved statistics_01_view.png');

    // 3. Open Preferences Modal
    console.log('Opening Studio Preferences...');
    await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const prefBtn = btns.find((b) => b.textContent && b.textContent.includes('Preferences')) || btns[btns.length - 1];
      if (prefBtn) prefBtn.click();
    });
    await new Promise((r) => setTimeout(r, 600));

    // Screenshot of Decluttered Themes
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'preferences_01_decluttered_themes.png'),
    });
    console.log('Saved preferences_01_decluttered_themes.png');

    // Switch to Intervals Tab
    console.log('Switching to Intervals tab...');
    await page.evaluate(() => {
      const tabs = Array.from(document.querySelectorAll('button'));
      const tab = tabs.find((b) => b.textContent && b.textContent.includes('Intervals'));
      if (tab) tab.click();
    });
    await new Promise((r) => setTimeout(r, 500));

    // Screenshot of Decluttered Intervals with Presets
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'preferences_02_decluttered_intervals.png'),
    });
    console.log('Saved preferences_02_decluttered_intervals.png');

    // Switch to Motion & Font Tab
    console.log('Switching to Motion & Font tab...');
    await page.evaluate(() => {
      const tabs = Array.from(document.querySelectorAll('button'));
      const tab = tabs.find((b) => b.textContent && b.textContent.includes('Motion & Font'));
      if (tab) tab.click();
    });
    await new Promise((r) => setTimeout(r, 500));

    // Screenshot of Motion Styles
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'preferences_03_motion_animations.png'),
    });
    console.log('Saved preferences_03_motion_animations.png');

    // Select Cosmic Stardust
    console.log('Selecting Cosmic Stardust motion...');
    await page.waitForSelector('[data-motion-id="cosmic-dust"]', { timeout: 5000 });
    await page.click('[data-motion-id="cosmic-dust"]');
    await new Promise((r) => setTimeout(r, 600));

    // Close modal to see Cosmic Stardust in action
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const doneBtn = buttons.find((b) => b.textContent && b.textContent.includes('Done & Save'));
      if (doneBtn) doneBtn.click();
    });
    await new Promise((r) => setTimeout(r, 800));

    // Switch back to Dashboard to see centered view with Cosmic Stardust
    await page.evaluate(() => {
      const items = Array.from(document.querySelectorAll('aside button'));
      const dashBtn = items.find((b) => b.textContent && b.textContent.includes('Dashboard'));
      if (dashBtn) dashBtn.click();
    });
    await new Promise((r) => setTimeout(r, 800));

    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'motion_01_cosmic_dust.png'),
    });
    console.log('Saved motion_01_cosmic_dust.png');

    // Re-open and test Breathing Rings
    console.log('Selecting Breathing Rings...');
    await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const prefBtn = btns.find((b) => b.textContent && b.textContent.includes('Preferences')) || btns[btns.length - 1];
      if (prefBtn) prefBtn.click();
    });
    await new Promise((r) => setTimeout(r, 500));

    await page.evaluate(() => {
      const tabs = Array.from(document.querySelectorAll('button'));
      const tab = tabs.find((b) => b.textContent && b.textContent.includes('Motion & Font'));
      if (tab) tab.click();
    });
    await new Promise((r) => setTimeout(r, 500));

    await page.waitForSelector('[data-motion-id="breathing-rings"]', { timeout: 5000 });
    await page.click('[data-motion-id="breathing-rings"]');
    await new Promise((r) => setTimeout(r, 600));

    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const doneBtn = buttons.find((b) => b.textContent && b.textContent.includes('Done & Save'));
      if (doneBtn) doneBtn.click();
    });
    await new Promise((r) => setTimeout(r, 800));

    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'motion_02_breathing_rings.png'),
    });
    console.log('Saved motion_02_breathing_rings.png');

  } catch (err) {
    console.error('Error during verification:', err);
  } finally {
    await browser.close();
  }
}

main();
