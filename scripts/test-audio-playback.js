import puppeteer from 'puppeteer-core';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function run() {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: false,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  page.on('console', msg => console.log('CONSOLE:', msg.text()));

  await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });

  // Open audio dropdown and test audio context
  const audioInfo = await page.evaluate(async () => {
    // Check if AudioContext is allowed and what its state is
    const btns = Array.from(document.querySelectorAll('button'));
    const headerBtn = btns.find(b => b.textContent && b.textContent.includes('Muted'));
    if (headerBtn) headerBtn.click();

    await new Promise(r => setTimeout(r, 200));

    const panel = document.querySelector('.z-50');
    const rainBtn = Array.from(panel?.querySelectorAll('button') || []).find(b => b.textContent?.includes('Rainfall'));
    if (rainBtn) {
      rainBtn.click();
    }

    await new Promise(r => setTimeout(r, 200));

    // Access soundEngine if exposed or create an AudioContext to check policy
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const testCtx = new AudioCtx();
    return {
      testCtxState: testCtx.state,
    };
  });

  console.log('Audio info:', audioInfo);
  await new Promise(r => setTimeout(r, 1000));
  await browser.close();
}

run();

