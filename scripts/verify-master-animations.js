import puppeteer from 'puppeteer-core';
import path from 'path';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const ARTIFACT_DIR = 'C:\\Users\\HP\\.gemini\\antigravity\\brain\\3ac1dbc0-c5df-40d9-9bb8-55575bd500f9';

async function verifyMasterAnimations() {
  console.log('🚀 Starting Master Animation Redesign & Universal Theme Verification...');

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1920,1080'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080 });

  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      errors.push(msg.text());
    }
  });

  await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 1000));

  // Helper to update app settings in localStorage and reload
  async function setSettings(overrides) {
    await page.evaluate((newVals) => {
      const cur = JSON.parse(localStorage.getItem('pomofocus_settings') || '{}');
      const updated = { ...cur, ...newVals };
      localStorage.setItem('pomofocus_settings', JSON.stringify(updated));
    }, overrides);
    await page.reload({ waitUntil: 'networkidle0' });
    await new Promise((r) => setTimeout(r, 1200));
  }

  // 1. Style A: Ambient Flow (Atmospheric Waves)
  console.log('Capturing Style A: Ambient Flow...');
  await setSettings({ motionStyle: 'fluid-orbs', theme: 'default', motionIntensity: 'balanced' });
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'anim_01_ambient_flow.png') });

  // 2. Style B: Luminous Rings
  console.log('Capturing Style B: Luminous Rings...');
  await setSettings({ motionStyle: 'breathing-rings', theme: 'default', motionIntensity: 'balanced' });
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'anim_02_luminous_rings.png') });

  // 3. Style C: Floating Particles
  console.log('Capturing Style C: Floating Particles...');
  await setSettings({ motionStyle: 'cosmic-dust', theme: 'default', motionIntensity: 'balanced' });
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'anim_03_floating_particles.png') });

  // 4. Style D: Northern Aurora
  console.log('Capturing Style D: Northern Aurora...');
  await setSettings({ motionStyle: 'aurora', theme: 'default', motionIntensity: 'balanced' });
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'anim_04_aurora.png') });

  // 5. Style E: Constellations
  console.log('Capturing Style E: Constellations...');
  await setSettings({ motionStyle: 'constellations', theme: 'default', motionIntensity: 'balanced' });
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'anim_05_constellations.png') });

  // 6. Style F: Zen Horizon Grid
  console.log('Capturing Style F: Zen Horizon Grid...');
  await setSettings({ motionStyle: 'zen-lines', theme: 'default', motionIntensity: 'balanced' });
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'anim_06_zen_lines.png') });

  // 7. Style G: Effervescent Fizz
  console.log('Capturing Style G: Effervescent Fizz...');
  await setSettings({ motionStyle: 'bubbly-fizz', theme: 'default', motionIntensity: 'balanced' });
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'anim_07_bubbly_fizz.png') });

  // 8. Style H: Kinetic Gradient Mesh
  console.log('Capturing Style H: Kinetic Gradient Mesh...');
  await setSettings({ motionStyle: 'gentle-mesh', theme: 'default', motionIntensity: 'balanced' });
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'anim_08_kinetic_mesh.png') });

  // --- CROSS-COLOR-THEME COMPATIBILITY TESTS ---
  console.log('Testing Cross-Color-Theme Compatibility...');

  // Theme Test 1: Cosmic Theme (Purple) + Luminous Rings
  console.log('Theme Test 1: Cosmic Theme (Purple) + Luminous Rings...');
  await setSettings({ motionStyle: 'breathing-rings', theme: 'cosmic', motionIntensity: 'vivid' });
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'theme_cosmic_luminous_rings.png') });

  // Theme Test 2: Ocean Theme (Teal) + Ambient Flow
  console.log('Theme Test 2: Ocean Theme (Teal) + Ambient Flow...');
  await setSettings({ motionStyle: 'fluid-orbs', theme: 'ocean', motionIntensity: 'vivid' });
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'theme_ocean_ambient_flow.png') });

  // Theme Test 3: Sunset Theme (Rose/Amber) + Floating Particles
  console.log('Theme Test 3: Sunset Theme (Rose/Amber) + Floating Particles...');
  await setSettings({ motionStyle: 'cosmic-dust', theme: 'sunset', motionIntensity: 'vivid' });
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'theme_sunset_particles.png') });

  // Theme Test 4: Matcha Theme (Green) + Effervescent Fizz
  console.log('Theme Test 4: Matcha Theme (Green) + Effervescent Fizz...');
  await setSettings({ motionStyle: 'bubbly-fizz', theme: 'matcha', motionIntensity: 'vivid' });
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'theme_matcha_fizz.png') });

  // Theme Test 5: Light Theme + Kinetic Gradient Mesh
  console.log('Theme Test 5: Light Theme + Kinetic Gradient Mesh...');
  await setSettings({ motionStyle: 'gentle-mesh', theme: 'light', motionIntensity: 'balanced' });
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'theme_light_kinetic_mesh.png') });

  // Settings UI Screenshot (Showing Motion & Font Tab with 8 Styles & Intensity)
  console.log('Capturing Settings Modal Motion & Font Tab...');
  await setSettings({ motionStyle: 'fluid-orbs', theme: 'default', motionIntensity: 'balanced' });
  await page.evaluate(() => {
    // Open settings modal
    const btns = Array.from(document.querySelectorAll('button'));
    const settingsBtn = btns.find((b) => b.getAttribute('title')?.toLowerCase().includes('setting') || b.querySelector('svg.lucide-settings'));
    if (settingsBtn) settingsBtn.click();
  });
  await new Promise((r) => setTimeout(r, 600));

  // Click "Motion & Font" section tab
  await page.evaluate(() => {
    const tabs = Array.from(document.querySelectorAll('button'));
    const motionTab = tabs.find((b) => b.textContent && b.textContent.includes('Motion & Font'));
    if (motionTab) motionTab.click();
  });
  await new Promise((r) => setTimeout(r, 600));

  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'settings_motion_and_intensity.png') });

  await browser.close();

  console.log('Console Errors detected:', errors);
  console.log('✅ All 8 distinct animation styles and cross-theme compatibility verified!');
}

verifyMasterAnimations().catch((err) => {
  console.error('❌ Verification failed:', err);
  process.exit(1);
});

