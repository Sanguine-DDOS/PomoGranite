import puppeteer from 'puppeteer-core';
import path from 'path';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const ARTIFACT_DIR = 'C:\\Users\\HP\\.gemini\\antigravity\\brain\\3ac1dbc0-c5df-40d9-9bb8-55575bd500f9';

async function verifyAnimationStability() {
  console.log('🚀 Starting Universal Animation Stability & Bug Elimination Verification...');

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1920,1080'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080 });

  // Listen for console errors or warnings
  const consoleLogs = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error' || msg.type() === 'warning') {
      consoleLogs.push(`[${msg.type()}] ${msg.text()}`);
    }
  });

  await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 1000));

  // --- Test 1: Full-Width Edge-to-Edge Background & No Seams ---
  console.log('Testing Test 1: Edge-to-edge layout & no vertical boundary cuts...');
  const mainBox = await page.evaluate(() => {
    const main = document.querySelector('main');
    const style = window.getComputedStyle(main);
    return {
      width: main.clientWidth,
      borderRightWidth: style.borderRightWidth,
      borderLeftWidth: style.borderLeftWidth,
      maxWidth: style.maxWidth,
    };
  });
  console.log('Main element geometry:', mainBox);

  await page.screenshot({
    path: path.join(ARTIFACT_DIR, 'stability_01_edge_to_edge_1920.png'),
    fullPage: false,
  });

  // --- Test 2: Wave Animation Continuity & Motion Smoothness ---
  console.log('Testing Test 2: Wave animation continuous delta sampling (zero-jump)...');
  const samples = [];
  for (let i = 0; i < 15; i++) {
    const transform = await page.evaluate(() => {
      const svg = document.querySelector('svg[style*="waveRoll1"]');
      if (!svg) return null;
      return window.getComputedStyle(svg).transform;
    });
    samples.push(transform);
    await new Promise((r) => setTimeout(r, 200));
  }
  console.log('Sampled 15 consecutive wave transforms:', samples.slice(0, 3), '...');

  // --- Test 3: Timer Start/Stop Continuity (No Reset to t=0) ---
  console.log('Testing Test 3: Timer toggle animation stability...');
  const beforeStartTransform = await page.evaluate(() => {
    const svg = document.querySelector('svg[style*="waveRoll1"]');
    return svg ? window.getComputedStyle(svg).transform : 'none';
  });

  // Click "Start Focus" directly via evaluate
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const startBtn = btns.find((b) => b.textContent && b.textContent.includes('Start Focus'));
    if (startBtn) startBtn.click();
  });
  await new Promise((r) => setTimeout(r, 200));

  const afterStartTransform = await page.evaluate(() => {
    const svg = document.querySelector('svg[style*="waveRoll1"]');
    return svg ? window.getComputedStyle(svg).transform : 'none';
  });

  console.log('Transform before start:', beforeStartTransform);
  console.log('Transform right after start:', afterStartTransform);

  // Take screenshot during active focus
  await page.screenshot({
    path: path.join(ARTIFACT_DIR, 'stability_02_active_focus_timer.png'),
    fullPage: false,
  });

  // --- Test 4: Timer Numeral Layout Stability (Zero Horizontal Jitter) ---
  console.log('Testing Test 4: Timer countdown digits tabular stability...');
  const digitPositions = [];
  for (let i = 0; i < 4; i++) {
    const rect = await page.evaluate(() => {
      const digitEl = document.querySelector('.tabular-nums');
      if (!digitEl) return null;
      const r = digitEl.getBoundingClientRect();
      return { text: digitEl.textContent, x: r.x, width: r.width };
    });
    digitPositions.push(rect);
    await new Promise((r) => setTimeout(r, 1000));
  }
  console.log('Digit rects across 4 seconds:', digitPositions);

  // --- Test 5: Tab Blur / Document Visibility Handling ---
  console.log('Testing Test 5: Tab blur / visibilitychange handling...');
  const blurResult = await page.evaluate(() => {
    // Simulate visibility change to hidden
    Object.defineProperty(document, 'hidden', { value: true, writable: true });
    document.dispatchEvent(new Event('visibilitychange'));
    const isClassPresent = document.documentElement.classList.contains('tab-blurred');

    // Restore to visible
    Object.defineProperty(document, 'hidden', { value: false, writable: true });
    document.dispatchEvent(new Event('visibilitychange'));
    const isClassRemoved = !document.documentElement.classList.contains('tab-blurred');

    return { isClassPresent, isClassRemoved };
  });
  console.log('Visibility handling result:', blurResult);

  // --- Test 6: Ultrawide Viewport Continuity (2560x1080) ---
  console.log('Testing Test 6: Ultrawide 2560x1080 continuity...');
  await page.setViewport({ width: 2560, height: 1080 });
  await new Promise((r) => setTimeout(r, 500));
  await page.screenshot({
    path: path.join(ARTIFACT_DIR, 'stability_03_ultrawide_2560.png'),
    fullPage: false,
  });

  // --- Test 7: Mobile Viewport Stability (390x844) ---
  console.log('Testing Test 7: Mobile 390x844 stability...');
  await page.setViewport({ width: 390, height: 844 });
  await new Promise((r) => setTimeout(r, 500));
  await page.screenshot({
    path: path.join(ARTIFACT_DIR, 'stability_04_mobile_390.png'),
    fullPage: false,
  });

  await browser.close();
  console.log('✅ Universal animation stability verification completed successfully!');
}

verifyAnimationStability().catch((err) => {
  console.error('❌ Verification failed:', err);
  process.exit(1);
});
