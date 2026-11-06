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
    await page.setViewport({ width: 1440, height: 900 });

    console.log('Navigating to app...');
    await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
    await new Promise((r) => setTimeout(r, 1200));

    // 1. Open Settings
    console.log('Opening Preferences...');
    await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const prefBtn = btns.find((b) => b.textContent && b.textContent.includes('Preferences')) || btns[btns.length - 1];
      if (prefBtn) prefBtn.click();
    });

    await new Promise((r) => setTimeout(r, 800));

    // Screenshot 1: Settings modal with Custom Palette Studio banner
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'custom_palette_01_modal.png'),
    });
    console.log('Saved custom_palette_01_modal.png');

    // 2. Click Custom Palette Studio header to expand and activate it
    console.log('Expanding Custom Palette Studio...');
    await page.waitForSelector('[data-testid="custom-palette-header"]', { timeout: 5000 });
    await page.click('[data-testid="custom-palette-header"]');
    await new Promise((r) => setTimeout(r, 600));

    // Screenshot 2: Studio Expanded showing all 6 color pickers & 8 starters
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'custom_palette_02_expanded_studio.png'),
    });
    console.log('Saved custom_palette_02_expanded_studio.png');

    // 3. Click "Amethyst Twilight" starter harmony
    console.log('Selecting Amethyst Twilight starter...');
    await page.waitForSelector('[data-testid="starter-palette-amethyst-twilight"]', { timeout: 5000 });
    await page.click('[data-testid="starter-palette-amethyst-twilight"]');
    await new Promise((r) => setTimeout(r, 800));

    // Check custom theme CSS variables applied to document
    const amethystVars = await page.evaluate(() => {
      const root = document.documentElement;
      return {
        themeAttr: root.getAttribute('data-theme'),
        bgPrimary: root.style.getPropertyValue('--bg-primary'),
        accent: root.style.getPropertyValue('--accent'),
        highlight: root.style.getPropertyValue('--highlight'),
      };
    });
    console.log('Applied Amethyst variables:', amethystVars);

    // Screenshot 3: Modal showing Amethyst Twilight active & live preview
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'custom_palette_03_amethyst_active.png'),
    });
    console.log('Saved custom_palette_03_amethyst_active.png');

    // 4. Close modal to view dashboard in Amethyst Twilight
    console.log('Closing modal to view dashboard in Amethyst...');
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const doneBtn = buttons.find((b) => b.textContent && b.textContent.includes('Done & Save'));
      if (doneBtn) doneBtn.click();
    });

    await new Promise((r) => setTimeout(r, 800));

    // Screenshot 4: Main dashboard with custom Amethyst palette running
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'custom_palette_04_dashboard_amethyst.png'),
    });
    console.log('Saved custom_palette_04_dashboard_amethyst.png');

    // 5. Re-open Settings, select Tokyo Cyber starter
    console.log('Re-opening preferences & testing Tokyo Cyber...');
    await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const prefBtn = btns.find((b) => b.textContent && b.textContent.includes('Preferences')) || btns[btns.length - 1];
      if (prefBtn) prefBtn.click();
    });
    await new Promise((r) => setTimeout(r, 600));

    await page.waitForSelector('[data-testid="starter-palette-tokyo-cyber"]', { timeout: 5000 });
    await page.click('[data-testid="starter-palette-tokyo-cyber"]');
    await new Promise((r) => setTimeout(r, 600));

    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const doneBtn = buttons.find((b) => b.textContent && b.textContent.includes('Done & Save'));
      if (doneBtn) doneBtn.click();
    });
    await new Promise((r) => setTimeout(r, 800));

    // Screenshot 5: Dashboard with Tokyo Cyber
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'custom_palette_05_dashboard_tokyo_cyber.png'),
    });
    console.log('Saved custom_palette_05_dashboard_tokyo_cyber.png');

  } catch (err) {
    console.error('Error during verification:', err);
  } finally {
    await browser.close();
  }
}

main();
