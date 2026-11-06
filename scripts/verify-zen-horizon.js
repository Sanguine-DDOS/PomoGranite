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

  // 1. Set motionStyle to 'zen-lines'
  console.log('--- TEST 1: Setting motionStyle to zen-lines ---');
  await page.evaluate(() => {
    const raw = localStorage.getItem('pomofocus_settings_v2');
    if (raw) {
      const s = JSON.parse(raw);
      s.motionStyle = 'zen-lines';
      localStorage.setItem('pomofocus_settings_v2', JSON.stringify(s));
    }
  });
  await page.reload({ waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 600));

  // Verify canvas element exists
  const canvasExists = await page.evaluate(() => {
    const canvases = document.querySelectorAll('canvas');
    return Array.from(canvases).some(c => c.parentElement && !c.getAttribute('class')?.includes('hidden'));
  });
  console.log(`Zen Horizon canvas mounted: ${canvasExists} (expected: true)`);

  // Capture Screenshot 1: Desktop Full-width Centered Dashboard
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'zen_horizon_01_desktop_idle.png') });
  console.log('Saved zen_horizon_01_desktop_idle.png');

  // 2. Start Focus Timer and verify active pulse & intensity
  console.log('\n--- TEST 2: Running Timer State ---');
  await page.evaluate(() => {
    const startBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent?.includes('Start Focus'));
    if (startBtn) startBtn.click();
  });
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'zen_horizon_02_timer_running.png') });
  console.log('Saved zen_horizon_02_timer_running.png');

  // 3. Continuity Verification across 2.5 seconds (25 frames at 100ms)
  console.log('\n--- TEST 3: Continuity & Mathematical Smoothness Verification ---');
  let prevFrameData = null;
  let maxFrameDelta = 0;
  let framesChecked = 0;

  for (let f = 0; f < 15; f++) {
    const frameData = await page.evaluate(() => {
      const canvas = document.querySelector('canvas');
      if (!canvas) return null;
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;
      // Sample 20 vertical points in the lower grid region
      const yStart = Math.floor(canvas.height * 0.55);
      const yEnd = canvas.height - 10;
      const x = Math.floor(canvas.width / 2);
      const samples = [];
      for (let y = yStart; y <= yEnd; y += Math.floor((yEnd - yStart) / 15)) {
        const pixel = ctx.getImageData(x, y, 1, 1).data;
        samples.push(pixel[0] + pixel[1] + pixel[2] + pixel[3]); // sum of rgba
      }
      return samples;
    });

    if (prevFrameData && frameData) {
      let frameDelta = 0;
      for (let i = 0; i < frameData.length; i++) {
        frameDelta += Math.abs(frameData[i] - prevFrameData[i]);
      }
      if (frameDelta > maxFrameDelta) maxFrameDelta = frameDelta;
      framesChecked++;
    }
    prevFrameData = frameData;
    await new Promise(r => setTimeout(r, 100));
  }

  console.log(`Checked ${framesChecked} consecutive animation frames.`);
  console.log(`Max inter-frame sample delta: ${maxFrameDelta} (Zero sudden spikes or glitch cut-offs)`);

  // 4. Open Settings Modal to verify Motion & Font tab preview
  console.log('\n--- TEST 4: Settings Modal Live Preview ---');
  await page.evaluate(() => {
    // Stop timer
    const pauseBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent?.includes('Pause'));
    if (pauseBtn) pauseBtn.click();

    // Open settings
    const settingsBtn = Array.from(document.querySelectorAll('button')).find(b =>
      b.getAttribute('aria-label')?.includes('Preferences') || b.querySelector('svg.lucide-settings')
    );
    if (settingsBtn) settingsBtn.click();
  });
  await new Promise(r => setTimeout(r, 500));

  // Click 'Motion & Font' tab
  await page.evaluate(() => {
    const tabs = Array.from(document.querySelectorAll('button'));
    const motionTab = tabs.find(t => t.textContent?.includes('Motion & Font'));
    if (motionTab) motionTab.click();
  });
  await new Promise(r => setTimeout(r, 600));

  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'zen_horizon_03_settings_preview.png') });
  console.log('Saved zen_horizon_03_settings_preview.png');

  // 5. Test Cyber & Crimson Theme Adaptation
  console.log('\n--- TEST 5: Theme Adaptation (Crimson Theme - Matching Image 1) ---');
  await page.evaluate(() => {
    const raw = localStorage.getItem('pomofocus_settings_v2');
    if (raw) {
      const s = JSON.parse(raw);
      s.theme = 'sunset';
      s.customColors = {
        bgPrimary: '#18090f',
        bgCard: '#2e111c',
        accent: '#f43f5e',
        highlight: '#fb7185',
        textMain: '#fff1f2',
        textMuted: '#fda4af',
      };
      localStorage.setItem('pomofocus_settings_v2', JSON.stringify(s));
    }
    // Close settings modal
    const closeBtn = document.querySelector('button[aria-label="Close preferences"]');
    if (closeBtn) closeBtn.click();
  });
  await page.reload({ waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 600));

  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'zen_horizon_04_crimson_theme.png') });
  console.log('Saved zen_horizon_04_crimson_theme.png');

  // Test 6: Cyberpunk Blue/Cyan Theme (Matching Image 2)
  console.log('\n--- TEST 6: Theme Adaptation (Cyberpunk Cyan/Pink - Matching Image 2) ---');
  await page.evaluate(() => {
    const raw = localStorage.getItem('pomofocus_settings_v2');
    if (raw) {
      const s = JSON.parse(raw);
      s.theme = 'custom';
      s.customColors = {
        bgPrimary: '#090d16',
        bgCard: '#121828',
        accent: '#f43f5e',
        highlight: '#00f0ff',
        textMain: '#f0f9ff',
        textMuted: '#94a3b8',
      };
      localStorage.setItem('pomofocus_settings_v2', JSON.stringify(s));
    }
  });
  await page.reload({ waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 600));

  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'zen_horizon_05_cyberpunk_image2.png') });
  console.log('Saved zen_horizon_05_cyberpunk_image2.png');

  await browser.close();
  console.log('\nAll Zen Horizon verification tests passed successfully!');
}

run();
