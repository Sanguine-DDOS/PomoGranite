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

  await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });

  // Open dropdown
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const headerBtn = btns.find(b => b.textContent && b.textContent.includes('Muted'));
    if (headerBtn) headerBtn.click();
  });

  await new Promise(r => setTimeout(r, 400));

  const info = await page.evaluate(() => {
    const backdrop = document.querySelector('.fixed.inset-0.z-40');
    const panel = document.querySelector('.z-50');
    const bRect = backdrop ? backdrop.getBoundingClientRect() : null;
    const pRect = panel ? panel.getBoundingClientRect() : null;

    // Check what element is at the center of the "Rainfall" button
    const rainBtn = Array.from(panel?.querySelectorAll('button') || []).find(b => b.textContent?.includes('Rainfall'));
    let elementAtPoint = null;
    if (rainBtn) {
      const r = rainBtn.getBoundingClientRect();
      const el = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      elementAtPoint = {
        tagName: el?.tagName,
        className: el?.className,
        textContent: el?.textContent,
        isSameOrDescendant: el === rainBtn || rainBtn.contains(el),
      };
    }

    return {
      backdropRect: bRect ? { width: bRect.width, height: bRect.height, top: bRect.top } : null,
      panelRect: pRect ? { width: pRect.width, height: pRect.height, top: pRect.top, left: pRect.left } : null,
      elementAtPoint,
    };
  });

  console.log('DOM check info:', info);
  await browser.close();
}

run();

