import puppeteer from 'puppeteer-core';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function run() {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: false,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--autoplay-policy=no-user-gesture-required'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  page.on('console', msg => console.log('BROWSER CONSOLE:', msg.text()));
  page.on('pageerror', err => console.log('BROWSER ERROR:', err.message));

  await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 1000));

  // Open dropdown
  const headerBtn = await page.evaluateHandle(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    return btns.find(b => b.textContent && b.textContent.includes('Muted'));
  });

  if (headerBtn) {
    await headerBtn.click();
    await new Promise(r => setTimeout(r, 500));

    // Evaluate what happens when clicking Rainfall
    const result = await page.evaluate(async () => {
      const panel = document.querySelector('.z-50');
      if (!panel) return { error: 'No panel found' };
      const rainBtn = Array.from(panel.querySelectorAll('button')).find(b => b.textContent?.includes('Rainfall'));
      if (!rainBtn) return { error: 'No rain btn found' };

      // Check if button is disabled, has pointer-events: none, etc.
      const style = window.getComputedStyle(rainBtn);
      const isClickable = style.pointerEvents !== 'none' && !rainBtn.disabled;

      // Click it directly
      rainBtn.click();

      return {
        isClickable,
        pointerEvents: style.pointerEvents,
        cursor: style.cursor,
        zIndex: style.zIndex,
      };
    });

    console.log('Click test result:', result);
    await new Promise(r => setTimeout(r, 1000));

    // Check DOM after click
    const afterClick = await page.evaluate(() => {
      const activeText = document.querySelector('.z-50')?.textContent;
      const headerText = Array.from(document.querySelectorAll('button')).find(b => b.textContent?.includes('Rainfall'))?.textContent;
      return { activeText, headerText };
    });
    console.log('After click:', afterClick);
  }

  await browser.close();
}

run();

