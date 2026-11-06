import puppeteer from 'puppeteer-core';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function run() {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  page.on('console', msg => console.log('BROWSER CONSOLE:', msg.text()));
  page.on('pageerror', err => console.log('BROWSER ERROR:', err.message));

  await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 1000));

  // Find and click the ambient sound button in WindowHeader (the one with "Muted" or chevron)
  const headerBtn = await page.evaluateHandle(() => {
    const btns = Array.from(document.querySelectorAll('header button, div button'));
    return btns.find(b => b.textContent && (b.textContent.includes('Muted') || b.textContent.includes('Rainfall') || b.textContent.includes('Off')));
  });

  console.log('Found headerBtn:', !!headerBtn);
  if (headerBtn) {
    await headerBtn.click();
    await new Promise(r => setTimeout(r, 500));

    // Check if dropdown is visible
    const dropdown = await page.evaluate(() => {
      const panel = document.querySelector('.z-50');
      if (!panel) return null;
      const buttons = Array.from(panel.querySelectorAll('button')).map(b => b.textContent?.trim());
      return { panelExists: true, buttons };
    });
    console.log('Dropdown state:', dropdown);

    // Try clicking "Rainfall"
    const clicked = await page.evaluate(() => {
      const panel = document.querySelector('.z-50');
      if (!panel) return false;
      const rainBtn = Array.from(panel.querySelectorAll('button')).find(b => b.textContent?.includes('Rainfall'));
      if (rainBtn) {
        rainBtn.click();
        return true;
      }
      return false;
    });
    console.log('Clicked Rainfall button:', clicked);

    await new Promise(r => setTimeout(r, 500));

    // Check localStorage setting
    const saved = await page.evaluate(() => {
      const raw = localStorage.getItem('pomofocus_settings_v2');
      return raw ? JSON.parse(raw) : null;
    });
    console.log('Saved settings ambientSound:', saved?.ambientSound);
  }

  await browser.close();
}

run();

