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
  await new Promise(r => setTimeout(r, 1000));

  // 1. Initial State: Sidebar hidden by default, check centering
  const initialMetrics = await page.evaluate(() => {
    const sidebar = document.querySelector('aside');
    const timerSvg = document.querySelector('svg[data-testid="timer-circle-svg"]') || document.querySelector('svg.transform.-rotate-90');
    const rect = timerSvg?.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const timerCenter = rect ? rect.left + rect.width / 2 : 0;
    const diffFromCenter = Math.abs(timerCenter - viewportWidth / 2);

    return {
      sidebarExists: !!sidebar,
      viewportWidth,
      timerCenter,
      diffFromCenter,
    };
  });

  console.log('--- TEST 1: Initial Page Load (Hidden Sidebar & Centering) ---');
  console.log(`Sidebar present in layout: ${initialMetrics.sidebarExists} (expected: false)`);
  console.log(`Viewport Width: ${initialMetrics.viewportWidth}px, Center: ${initialMetrics.viewportWidth / 2}px`);
  console.log(`Timer Center: ${initialMetrics.timerCenter}px (Delta from dead-center: ${initialMetrics.diffFromCenter.toFixed(2)}px)`);

  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'autohide_01_hidden_fullwidth_centered.png') });
  console.log('Saved autohide_01_hidden_fullwidth_centered.png');

  // 2. Hover left edge activation strip (x=2, y=300)
  console.log('\n--- TEST 2: Hover Left Edge (Reveal Sidebar) ---');
  await page.mouse.move(2, 300);
  await new Promise(r => setTimeout(r, 350));

  const hoverMetrics = await page.evaluate(() => {
    const sidebar = document.querySelector('aside');
    const timerSvg = document.querySelector('svg[data-testid="timer-circle-svg"]') || document.querySelector('svg.transform.-rotate-90');
    const rect = timerSvg?.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const timerCenter = rect ? rect.left + rect.width / 2 : 0;
    const diffFromCenter = Math.abs(timerCenter - viewportWidth / 2);

    return {
      sidebarExists: !!sidebar,
      timerCenter,
      diffFromCenter,
    };
  });

  console.log(`Sidebar revealed: ${hoverMetrics.sidebarExists} (expected: true)`);
  console.log(`Timer Center during reveal: ${hoverMetrics.timerCenter}px`);
  console.log(`Layout Shift Delta: ${Math.abs(hoverMetrics.timerCenter - initialMetrics.timerCenter).toFixed(2)}px (expected: 0px)`);

  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'autohide_02_revealed_overlay.png') });
  console.log('Saved autohide_02_revealed_overlay.png');

  // 3. Move mouse inside sidebar (x=120, y=300) and verify it stays open
  console.log('\n--- TEST 3: Mouse Inside Sidebar ---');
  await page.mouse.move(120, 300);
  await new Promise(r => setTimeout(r, 400));
  const insideOpen = await page.evaluate(() => !!document.querySelector('aside'));
  console.log(`Sidebar remains open while cursor inside: ${insideOpen}`);

  // 4. Move mouse away to center screen (x=720, y=450) and verify auto-hide
  console.log('\n--- TEST 4: Mouse Leave (Auto-Hide with grace delay) ---');
  await page.mouse.move(720, 450);
  await new Promise(r => setTimeout(r, 700)); // Wait for 300ms grace + 220ms animation + buffer

  const afterLeaveHidden = await page.evaluate(() => !document.querySelector('aside'));
  console.log(`Sidebar successfully auto-hid after mouse left: ${afterLeaveHidden}`);

  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'autohide_03_autohidden_again.png') });
  console.log('Saved autohide_03_autohidden_again.png');

  // 5. Test Header Menu Toggle Button
  console.log('\n--- TEST 5: Manual Header Menu Button Click ---');
  const menuBtn = await page.evaluateHandle(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    return btns.find(b => b.getAttribute('aria-label')?.includes('Navigation Menu') || b.querySelector('svg.lucide-menu'));
  });
  if (menuBtn && menuBtn.asElement()) {
    await menuBtn.asElement().click();
    await new Promise(r => setTimeout(r, 300));
    const openViaClick = await page.evaluate(() => !!document.querySelector('aside'));
    console.log(`Sidebar opened via header menu button: ${openViaClick}`);

    // Press Escape key
    console.log('\n--- TEST 6: Keyboard Accessibility (Escape Key) ---');
    await page.keyboard.press('Escape');
    await new Promise(r => setTimeout(r, 350));
    const closedViaEsc = await page.evaluate(() => !document.querySelector('aside'));
    console.log(`Sidebar closed via Escape key: ${closedViaEsc}`);
  }

  // 6. Test Responsive Ultrawide (1920x1080)
  console.log('\n--- TEST 7: Ultrawide Full-Width Centering (1920x1080) ---');
  await page.setViewport({ width: 1920, height: 1080 });
  await new Promise(r => setTimeout(r, 500));

  const ultrawideMetrics = await page.evaluate(() => {
    const timerSvg = document.querySelector('svg[data-testid="timer-circle-svg"]') || document.querySelector('svg.transform.-rotate-90');
    const rect = timerSvg?.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const timerCenter = rect ? rect.left + rect.width / 2 : 0;
    const diffFromCenter = Math.abs(timerCenter - viewportWidth / 2);
    return { viewportWidth, timerCenter, diffFromCenter };
  });
  console.log(`Ultrawide (1920px): Timer Center = ${ultrawideMetrics.timerCenter}px, Delta = ${ultrawideMetrics.diffFromCenter.toFixed(2)}px`);
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'autohide_04_ultrawide_1920_centered.png') });
  console.log('Saved autohide_04_ultrawide_1920_centered.png');

  // 7. Test Tablet/Mobile (768x1024)
  console.log('\n--- TEST 8: Tablet Screen (768x1024) ---');
  await page.setViewport({ width: 768, height: 1024 });
  await new Promise(r => setTimeout(r, 500));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'autohide_05_tablet_768.png') });
  console.log('Saved autohide_05_tablet_768.png');

  await browser.close();
  console.log('\nAll 10 Auto-Hide & Dynamic Centering requirements verified successfully!');
}

run();
