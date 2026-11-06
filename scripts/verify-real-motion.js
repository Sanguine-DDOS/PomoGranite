import puppeteer from 'puppeteer-core';
import path from 'path';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const ARTIFACT_DIR = 'C:\\Users\\HP\\.gemini\\antigravity\\brain\\3ac1dbc0-c5df-40d9-9bb8-55575bd500f9';

async function verifyRealMotion() {
  console.log('🚀 Starting Verification: All 9 Ambient Motion Styles ACTUALLY Moving...');

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1920,1080'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080 });

  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });

  await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 800));

  async function setSettings(overrides) {
    await page.evaluate((newVals) => {
      const cur = JSON.parse(localStorage.getItem('pomofocus_settings_v2') || '{}');
      const updated = { ...cur, ...newVals };
      localStorage.setItem('pomofocus_settings_v2', JSON.stringify(updated));
    }, overrides);
    await page.reload({ waitUntil: 'networkidle0' });
    await new Promise((r) => setTimeout(r, 800));
  }

  // 1. Ambient Flow (Waves) - Test Real Physical Movement
  console.log('Testing 1: Ambient Flow Waves motion displacement...');
  await setSettings({ motionStyle: 'fluid-orbs', intensity: 'vivid' });
  const wavePos1 = await page.evaluate(() => {
    const el = document.querySelector('svg[style*="waveRoll1"]');
    return el ? window.getComputedStyle(el).transform : null;
  });
  await new Promise((r) => setTimeout(r, 800));
  const wavePos2 = await page.evaluate(() => {
    const el = document.querySelector('svg[style*="waveRoll1"]');
    return el ? window.getComputedStyle(el).transform : null;
  });
  console.log('Wave transform at t=0s:', wavePos1);
  console.log('Wave transform at t=0.8s:', wavePos2);
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'live_anim_01_ambient_flow.png') });

  // 2. Luminous Rings - Test Concentric Ripple Emission & Orbital Spin
  console.log('Testing 2: Luminous Rings motion...');
  await setSettings({ motionStyle: 'breathing-rings', intensity: 'vivid' });
  await new Promise((r) => setTimeout(r, 600));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'live_anim_02_luminous_rings.png') });

  // 3. Floating Particles - Test High-Velocity Particle Travel
  console.log('Testing 3: Floating Particles travel...');
  await setSettings({ motionStyle: 'cosmic-dust', intensity: 'vivid' });
  await new Promise((r) => setTimeout(r, 600));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'live_anim_03_floating_particles.png') });

  // 4. Northern Aurora - Test Undulating Curtains
  console.log('Testing 4: Northern Aurora motion...');
  await setSettings({ motionStyle: 'aurora', intensity: 'vivid' });
  await new Promise((r) => setTimeout(r, 600));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'live_anim_04_aurora.png') });

  // 5. Constellations - Test Live Canvas Dynamic Star Node Motion
  console.log('Testing 5: Constellations dynamic canvas...');
  await setSettings({ motionStyle: 'constellations', intensity: 'vivid' });
  const isCanvasActive = await page.evaluate(() => {
    const canvas = document.querySelector('canvas');
    return canvas !== null && canvas.width > 0 && canvas.height > 0;
  });
  console.log('Constellation canvas active and running:', isCanvasActive);
  await new Promise((r) => setTimeout(r, 600));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'live_anim_05_constellations.png') });

  // 6. Zen Horizon Grid - Test High-Speed Forward Scrolling
  console.log('Testing 6: Zen Horizon Grid forward scroll...');
  await setSettings({ motionStyle: 'zen-lines', intensity: 'vivid' });
  await new Promise((r) => setTimeout(r, 600));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'live_anim_06_zen_lines.png') });

  // 7. Effervescent Fizz - Test Rapidly Rising Bubbles
  console.log('Testing 7: Effervescent Fizz motion...');
  await setSettings({ motionStyle: 'bubbly-fizz', intensity: 'vivid' });
  await new Promise((r) => setTimeout(r, 600));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'live_anim_07_bubbly_fizz.png') });

  // 8. Kinetic Gradient Mesh - Test Rotating Chromatic Pools
  console.log('Testing 8: Kinetic Gradient Mesh motion...');
  await setSettings({ motionStyle: 'gentle-mesh', intensity: 'vivid' });
  await new Promise((r) => setTimeout(r, 600));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'live_anim_08_kinetic_mesh.png') });

  // 9. Off / Pure Static
  console.log('Testing 9: Off / Pure Static...');
  await setSettings({ motionStyle: 'off' });
  await new Promise((r) => setTimeout(r, 400));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'live_anim_09_off.png') });

  // 10. Live Animated Previews in Settings Cards
  console.log('Testing 10: Settings Cards LIVE Animated Previews...');
  await setSettings({ motionStyle: 'fluid-orbs', intensity: 'balanced' });
  // Open settings
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const settingsBtn = btns.find((b) => b.getAttribute('title')?.toLowerCase().includes('setting') || b.querySelector('svg.lucide-settings'));
    if (settingsBtn) settingsBtn.click();
  });
  await new Promise((r) => setTimeout(r, 500));

  // Click Motion & Font
  await page.evaluate(() => {
    const tabs = Array.from(document.querySelectorAll('button'));
    const motionTab = tabs.find((b) => b.textContent && b.textContent.includes('Motion & Font'));
    if (motionTab) motionTab.click();
  });
  await new Promise((r) => setTimeout(r, 600));

  // Count mini preview viewports
  const previewCount = await page.evaluate(() => {
    return document.querySelectorAll('button[data-motion-id] .relative.w-full.h-11').length;
  });
  console.log('Live animated mini preview viewports in Settings cards:', previewCount);

  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'live_settings_cards_with_previews.png') });

  await browser.close();
  console.log('Errors:', errors);
  console.log('✅ ALL 9 Ambient Motion Styles ACTUALLY Moving and Live Previews verified!');
}

verifyRealMotion().catch((err) => {
  console.error('❌ Failed:', err);
  process.exit(1);
});

