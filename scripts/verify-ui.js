import puppeteer from 'puppeteer-core';
import fs from 'fs';
import path from 'path';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const ARTIFACT_DIR = 'C:\\Users\\HP\\.gemini\\antigravity\\brain\\3ac1dbc0-c5df-40d9-9bb8-55575bd500f9';

async function run() {
  console.log('Launching Chrome via puppeteer-core...');
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });

  const consoleErrors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });

  try {
    console.log('Navigating to http://localhost:5173...');
    await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
    await new Promise((r) => setTimeout(r, 1200));

    // 1. Initial Home View Screenshot
    const homeScreenshotPath = path.join(ARTIFACT_DIR, '01_home_view.png');
    await page.screenshot({ path: homeScreenshotPath });
    console.log('Saved 01_home_view.png');

    // 2. Click Start Timer
    const startBtn = await page.$('button.shadow-2xl');
    if (startBtn) {
      console.log('Clicking Start button...');
      await startBtn.click();
      await new Promise((r) => setTimeout(r, 2200));
      const runningScreenshotPath = path.join(ARTIFACT_DIR, '02_timer_running.png');
      await page.screenshot({ path: runningScreenshotPath });
      console.log('Saved 02_timer_running.png');
    }

    // 3. Open Accounts Modal
    const accountsBtn = await page.$('button[title*="Accounts Menu"]');
    if (accountsBtn) {
      console.log('Opening Accounts / Streak modal...');
      await accountsBtn.click();
      await new Promise((r) => setTimeout(r, 800));
      const accountsScreenshotPath = path.join(ARTIFACT_DIR, '03_accounts_streak_tracker.png');
      await page.screenshot({ path: accountsScreenshotPath });
      console.log('Saved 03_accounts_streak_tracker.png');

      // Click Heatmap tab
      const heatmapTab = await page.evaluateHandle(() => {
        const buttons = Array.from(document.querySelectorAll('button'));
        return buttons.find((b) => b.textContent.includes('Heatmap'));
      });
      if (heatmapTab && heatmapTab.asElement()) {
        console.log('Clicking Heatmap & Stats tab...');
        await heatmapTab.asElement().click();
        await new Promise((r) => setTimeout(r, 600));
        const heatmapScreenshotPath = path.join(ARTIFACT_DIR, '04_heatmap_stats.png');
        await page.screenshot({ path: heatmapScreenshotPath });
        console.log('Saved 04_heatmap_stats.png');
      }

      // Close Accounts modal
      const closeMenuBtn = await page.evaluateHandle(() => {
        const buttons = Array.from(document.querySelectorAll('button'));
        return buttons.find((b) => b.textContent.includes('Close Menu'));
      });
      if (closeMenuBtn && closeMenuBtn.asElement()) {
        await closeMenuBtn.asElement().click();
        await new Promise((r) => setTimeout(r, 500));
      }
    }

    // 4. Open Settings Modal
    const settingsBtn = await page.$('button[title="Open Settings"]');
    if (settingsBtn) {
      console.log('Opening Settings modal...');
      await settingsBtn.click();
      await new Promise((r) => setTimeout(r, 800));
      const settingsScreenshotPath = path.join(ARTIFACT_DIR, '05_settings_modal.png');
      await page.screenshot({ path: settingsScreenshotPath });
      console.log('Saved 05_settings_modal.png');

      // Close Settings modal
      const doneBtn = await page.evaluateHandle(() => {
        const buttons = Array.from(document.querySelectorAll('button'));
        return buttons.find((b) => b.textContent.includes('Done & Save'));
      });
      if (doneBtn && doneBtn.asElement()) {
        await doneBtn.asElement().click();
        await new Promise((r) => setTimeout(r, 500));
      }
    }

    console.log('Console Errors caught:', consoleErrors.length);
    if (consoleErrors.length > 0) {
      console.error(consoleErrors);
    }
  } catch (err) {
    console.error('Error during verification:', err);
  } finally {
    await browser.close();
    console.log('Verification finished.');
  }
}

run();

