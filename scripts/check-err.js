import puppeteer from 'puppeteer-core';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function testErrors() {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox'],
  });

  const page = await browser.newPage();
  page.on('pageerror', err => console.log('Page error:', err.message));
  page.on('console', msg => console.log('Page log:', msg.text()));

  // Let's test the HTML string with crimson theme
  const { generatePageHtml } = await import('./test-theme-matrix.js');
  // Or rather inline it
}

