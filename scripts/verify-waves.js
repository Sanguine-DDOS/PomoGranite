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

  await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 1200));

  // Screenshot 1: Desktop Home with big visible waves
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'waves_01_desktop.png') });
  console.log('Saved waves_01_desktop.png');

  // Start timer to see accelerated wave motion & increased opacity
  const startBtn = await page.evaluateHandle(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    return btns.find(b => b.textContent && b.textContent.includes('Start Focus'));
  });
  if (startBtn && startBtn.asElement()) {
    await startBtn.asElement().click();
    await new Promise((r) => setTimeout(r, 2000));
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'waves_02_timer_running.png') });
    console.log('Saved waves_02_timer_running.png');
  }

  // Screenshot 3: Focus Timer Dedicated View
  const timerNav = await page.evaluateHandle(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    return btns.find(b => b.textContent && b.textContent.includes('Focus Timer'));
  });
  if (timerNav && timerNav.asElement()) {
    await timerNav.asElement().click();
    await new Promise((r) => setTimeout(r, 1000));
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'waves_03_timer_view.png') });
    console.log('Saved waves_03_timer_view.png');
  }

  await browser.close();
}

run();

