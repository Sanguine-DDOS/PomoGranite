import puppeteer from 'puppeteer-core';
import path from 'path';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const ARTIFACT_DIR = 'C:/Users/HP/.gemini/antigravity/brain/3ac1dbc0-c5df-40d9-9bb8-55575bd500f9';

async function main() {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  try {
    const page = await browser.newPage();
    // Test standard wide screen 1600x900 (often exposes unfinished ends if sizing is wrong)
    await page.setViewport({ width: 1600, height: 900 });

    console.log('Navigating to app on wide viewport (1600x900)...');
    await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
    await new Promise((r) => setTimeout(r, 1500));

    // Screenshot 1: Check right edge for completely seamless waves
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'waves_fixed_01_wide.png'),
    });
    console.log('Saved waves_fixed_01_wide.png');

    // Test ultrawide 2200x900 to strictly verify NO cut-off ends even on extreme width
    await page.setViewport({ width: 2200, height: 900 });
    await new Promise((r) => setTimeout(r, 1000));
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'waves_fixed_02_ultrawide.png'),
    });
    console.log('Saved waves_fixed_02_ultrawide.png');

    // Reset back to standard 1440x900
    await page.setViewport({ width: 1440, height: 900 });
    await new Promise((r) => setTimeout(r, 600));

    // Open Preferences Modal
    console.log('Opening Studio Preferences...');
    await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const prefBtn = btns.find((b) => b.textContent && b.textContent.includes('Preferences')) || btns[btns.length - 1];
      if (prefBtn) prefBtn.click();
    });
    await new Promise((r) => setTimeout(r, 600));

    // Switch to "Motion & Font" tab
    console.log('Switching to Motion & Font tab...');
    await page.evaluate(() => {
      const tabs = Array.from(document.querySelectorAll('button'));
      const motionTab = tabs.find((b) => b.textContent && b.textContent.includes('Motion & Font'));
      if (motionTab) motionTab.click();
    });
    await new Promise((r) => setTimeout(r, 600));

    // Screenshot 3: Modal showing the 8 Typography styles
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'fonts_01_modal_typography_studio.png'),
    });
    console.log('Saved fonts_01_modal_typography_studio.png');

    // Select JetBrains Mono
    console.log('Selecting JetBrains Mono font...');
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const monoBtn = buttons.find((b) => b.textContent && b.textContent.includes('JetBrains Mono'));
      if (monoBtn) monoBtn.click();
    });
    await new Promise((r) => setTimeout(r, 600));

    // Check data-font on html element
    const currentFont = await page.evaluate(() => document.documentElement.getAttribute('data-font'));
    console.log('Applied data-font:', currentFont);

    // Close modal to see JetBrains Mono dashboard
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const doneBtn = buttons.find((b) => b.textContent && b.textContent.includes('Done & Save'));
      if (doneBtn) doneBtn.click();
    });
    await new Promise((r) => setTimeout(r, 800));

    // Screenshot 4: Dashboard with JetBrains Mono
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'fonts_02_dashboard_jetbrains_mono.png'),
    });
    console.log('Saved fonts_02_dashboard_jetbrains_mono.png');

    // Re-open and test Lora (Literary Serif)
    console.log('Testing Lora serif font...');
    await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const prefBtn = btns.find((b) => b.textContent && b.textContent.includes('Preferences')) || btns[btns.length - 1];
      if (prefBtn) prefBtn.click();
    });
    await new Promise((r) => setTimeout(r, 600));

    await page.evaluate(() => {
      const tabs = Array.from(document.querySelectorAll('button'));
      const motionTab = tabs.find((b) => b.textContent && b.textContent.includes('Motion & Font'));
      if (motionTab) motionTab.click();
    });
    await new Promise((r) => setTimeout(r, 600));

    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const loraBtn = buttons.find((b) => b.textContent && b.textContent.includes('Lora'));
      if (loraBtn) loraBtn.click();
    });
    await new Promise((r) => setTimeout(r, 600));

    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const doneBtn = buttons.find((b) => b.textContent && b.textContent.includes('Done & Save'));
      if (doneBtn) doneBtn.click();
    });
    await new Promise((r) => setTimeout(r, 800));

    // Screenshot 5: Dashboard with Lora Serif
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'fonts_03_dashboard_lora_serif.png'),
    });
    console.log('Saved fonts_03_dashboard_lora_serif.png');

  } catch (err) {
    console.error('Error in verification:', err);
  } finally {
    await browser.close();
  }
}

main();

