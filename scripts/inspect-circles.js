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

  const circles = await page.evaluate(() => {
    const all = Array.from(document.querySelectorAll('svg circle, circle, [data-testid="timer-display"]'));
    return all.map(el => {
      const rect = el.getBoundingClientRect();
      return {
        tag: el.tagName,
        class: el.getAttribute('class'),
        rect: { left: rect.left, top: rect.top, width: rect.width, height: rect.height, center: rect.left + rect.width / 2 },
        parent: el.parentElement?.tagName,
        parentClass: el.parentElement?.getAttribute('class'),
      };
    });
  });

  console.log('Circles found:', circles);
  await browser.close();
}

run();

