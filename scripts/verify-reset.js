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

  // Clear any existing localStorage before testing fresh load
  await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
  await page.evaluate(() => {
    localStorage.clear();
  });
  await page.reload({ waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 1200));

  // 1. Dashboard screenshot with 0 streak and 0 pre-set tasks
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'reset_01_dashboard_empty.png') });
  console.log('Saved reset_01_dashboard_empty.png');

  // 2. Open Accounts / Stats Modal
  const accountsBtn = await page.$('button[title*="Streak Tracker"]');
  if (accountsBtn) {
    await accountsBtn.click();
    await new Promise((r) => setTimeout(r, 600));
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'reset_02_accounts_clean.png') });
    console.log('Saved reset_02_accounts_clean.png');

    // Close modal
    const closeBtn = await page.evaluateHandle(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      return btns.find(b => b.textContent && b.textContent.trim() === 'Close');
    });
    if (closeBtn && closeBtn.asElement()) {
      await closeBtn.asElement().click();
      await new Promise((r) => setTimeout(r, 400));
    }
  }

  // 3. Open Settings Modal to verify Reset button presence
  const settingsBtn = await page.$('button[title="Open Settings"]');
  if (settingsBtn) {
    await settingsBtn.click();
    await new Promise((r) => setTimeout(r, 600));
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'reset_03_settings_with_reset_btn.png') });
    console.log('Saved reset_03_settings_with_reset_btn.png');
  }

  await browser.close();
}

run();

