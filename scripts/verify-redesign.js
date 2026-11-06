import puppeteer from 'puppeteer-core';
import path from 'path';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const ARTIFACT_DIR = 'C:\\Users\\HP\\.gemini\\antigravity\\brain\\3ac1dbc0-c5df-40d9-9bb8-55575bd500f9';

async function run() {
  console.log('Starting verification with Puppeteer...');
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  const consoleErrors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });

  try {
    console.log('Navigating to http://localhost:5173...');
    await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
    await new Promise((r) => setTimeout(r, 1200));

    // 1. Desktop Home View
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'redesign_01_desktop_home.png') });
    console.log('Captured redesign_01_desktop_home.png');

    // 2. Start Timer
    const startBtn = await page.evaluateHandle(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      return btns.find(b => b.textContent && b.textContent.includes('Start Focus'));
    });
    if (startBtn && startBtn.asElement()) {
      await startBtn.asElement().click();
      await new Promise((r) => setTimeout(r, 1500));
      await page.screenshot({ path: path.join(ARTIFACT_DIR, 'redesign_02_timer_running.png') });
      console.log('Captured redesign_02_timer_running.png');
    }

    // 3. Open Settings Modal
    const settingsBtn = await page.$('button[title="Open Settings"]');
    if (settingsBtn) {
      await settingsBtn.click();
      await new Promise((r) => setTimeout(r, 600));
      await page.screenshot({ path: path.join(ARTIFACT_DIR, 'redesign_03_settings_modal.png') });
      console.log('Captured redesign_03_settings_modal.png');

      // Close settings modal
      const doneBtn = await page.evaluateHandle(() => {
        const btns = Array.from(document.querySelectorAll('button'));
        return btns.find(b => b.textContent && b.textContent.includes('Done & Save'));
      });
      if (doneBtn && doneBtn.asElement()) {
        await doneBtn.asElement().click();
        await new Promise((r) => setTimeout(r, 400));
      }
    }

    // 4. Open Accounts / Stats Modal
    const accountsBtn = await page.$('button[title*="Streak Tracker"]');
    if (accountsBtn) {
      await accountsBtn.click();
      await new Promise((r) => setTimeout(r, 600));
      await page.screenshot({ path: path.join(ARTIFACT_DIR, 'redesign_04_accounts_modal.png') });
      console.log('Captured redesign_04_accounts_modal.png');

      // Click Heatmap tab
      const statsTab = await page.evaluateHandle(() => {
        const btns = Array.from(document.querySelectorAll('button'));
        return btns.find(b => b.textContent && b.textContent.includes('Heatmap'));
      });
      if (statsTab && statsTab.asElement()) {
        await statsTab.asElement().click();
        await new Promise((r) => setTimeout(r, 500));
        await page.screenshot({ path: path.join(ARTIFACT_DIR, 'redesign_05_heatmap_stats.png') });
        console.log('Captured redesign_05_heatmap_stats.png');
      }

      // Close accounts modal
      const closeBtn = await page.evaluateHandle(() => {
        const btns = Array.from(document.querySelectorAll('button'));
        return btns.find(b => b.textContent && b.textContent.trim() === 'Close');
      });
      if (closeBtn && closeBtn.asElement()) {
        await closeBtn.asElement().click();
        await new Promise((r) => setTimeout(r, 400));
      }
    }

    // 5. Mobile View (iPhone 14)
    await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
    await new Promise((r) => setTimeout(r, 600));
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'redesign_06_mobile.png') });
    console.log('Captured redesign_06_mobile.png');

    console.log('Verification completed successfully! Console errors:', consoleErrors.length);
    if (consoleErrors.length > 0) {
      console.error(consoleErrors);
    }
  } catch (err) {
    console.error('Error during verification:', err);
  } finally {
    await browser.close();
  }
}

run();

