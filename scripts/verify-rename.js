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
  await new Promise(r => setTimeout(r, 600));

  // 1. Check document.title
  const title = await page.title();
  console.log(`Page title: "${title}" (contains PomoGranite: ${title.includes('PomoGranite')})`);

  // 2. Check WindowHeader brand text
  const headerBrand = await page.evaluate(() => {
    const brand = document.querySelector('header span.text-sm');
    return brand ? brand.textContent?.trim() : null;
  });
  console.log(`Header Brand: "${headerBrand}"`);

  // 3. Take screenshot of dashboard
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'pomogranite_01_dashboard.png') });
  console.log('Saved pomogranite_01_dashboard.png');

  // 4. Open Sidebar and verify brand
  await page.mouse.move(2, 300);
  await new Promise(r => setTimeout(r, 400));

  const sidebarBrand = await page.evaluate(() => {
    const h1 = document.querySelector('aside h1');
    return h1 ? h1.textContent?.trim() : null;
  });
  console.log(`Sidebar Brand: "${sidebarBrand}"`);

  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'pomogranite_02_sidebar.png') });
  console.log('Saved pomogranite_02_sidebar.png');

  await browser.close();
  console.log('Verification completed successfully!');
}

run();

