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
  await page.setViewport({ width: 1280, height: 900 });
  await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 600));

  // Open Settings
  const settingsBtn = await page.$('button[title="Open Settings"]');
  if (settingsBtn) {
    await settingsBtn.click();
    await new Promise((r) => setTimeout(r, 600));

    // Click Cosmic Aurora theme
    const cosmicCard = await page.evaluateHandle(() => {
      const headings = Array.from(document.querySelectorAll('h4'));
      const heading = headings.find((h) => h.textContent.includes('Cosmic Aurora'));
      return heading ? heading.closest('div[class*="rounded-2xl"]') : null;
    });

    if (cosmicCard && cosmicCard.asElement()) {
      await cosmicCard.asElement().click();
      await new Promise((r) => setTimeout(r, 500));
    }

    // Close settings modal
    const doneBtn = await page.evaluateHandle(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      return buttons.find((b) => b.textContent.includes('Done & Save'));
    });
    if (doneBtn && doneBtn.asElement()) {
      await doneBtn.asElement().click();
      await new Promise((r) => setTimeout(r, 600));
    }

    await page.screenshot({ path: path.join(ARTIFACT_DIR, '08_theme_cosmic.png') });
    console.log('Saved 08_theme_cosmic.png');
  }

  await browser.close();
  console.log('Themes verification complete.');
}

run();

