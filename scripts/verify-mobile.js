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
  // Mobile viewport: iPhone 14
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });

  await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 1000));

  await page.screenshot({ path: path.join(ARTIFACT_DIR, '06_mobile_home.png') });
  console.log('Saved 06_mobile_home.png');

  // Open accounts modal on mobile
  const accountsBtn = await page.$('button[title*="Accounts Menu"]');
  if (accountsBtn) {
    await accountsBtn.click();
    await new Promise((r) => setTimeout(r, 800));
    await page.screenshot({ path: path.join(ARTIFACT_DIR, '07_mobile_accounts.png') });
    console.log('Saved 07_mobile_accounts.png');
  }

  await browser.close();
  console.log('Mobile verification done.');
}

run();

