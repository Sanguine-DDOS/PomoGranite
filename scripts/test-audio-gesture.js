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

  await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 1000));

  // Open dropdown and click Rainfall
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const headerBtn = btns.find(b => b.textContent && b.textContent.includes('Muted'));
    if (headerBtn) headerBtn.click();
  });

  await new Promise(r => setTimeout(r, 400));

  const audioState = await page.evaluate(async () => {
    const panel = document.querySelector('.z-50');
    const rainBtn = Array.from(panel?.querySelectorAll('button') || []).find(b => b.textContent?.includes('Rainfall'));
    if (rainBtn) {
      rainBtn.click();
    }
    // Check audio context state
    // We can check through window or inspecting
    return {
      rainClicked: !!rainBtn,
    };
  });

  console.log('Audio test:', audioState);
  await new Promise(r => setTimeout(r, 800));

  await browser.close();
}

run();

