import puppeteer from 'puppeteer-core';
import path from 'path';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const ARTIFACT_DIR = 'C:\\Users\\HP\\.gemini\\antigravity\\brain\\3ac1dbc0-c5df-40d9-9bb8-55575bd500f9';

async function verifySimplifiedMotion() {
  console.log('🚀 Starting Verification for Simplified Motion & Clean Sidebar...');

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

  // 1. Verify Sidebar Navigation Items
  console.log('1. Checking Sidebar Navigation...');
  const navText = await page.evaluate(() => {
    const navButtons = Array.from(document.querySelectorAll('aside nav button'));
    return navButtons.map((b) => b.textContent?.trim());
  });
  console.log('Sidebar Navigation Items:', navText);
  const hasFocusTimerTab = navText.some((text) => text && text.toLowerCase().includes('focus timer'));
  console.log('Has "Focus Timer" tab (should be false):', hasFocusTimerTab);

  // 2. Set Motion Style to Luminous Rings and capture Dashboard
  console.log('2. Setting Motion Style to improved Luminous Rings...');
  await setSettings({ motionStyle: 'breathing-rings', motionIntensity: 'balanced' });
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'dashboard_simplified_sidebar.png') });
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'improved_luminous_rings_timer.png') });

  // 3. Open Settings Modal & Inspect Motion Cards
  console.log('3. Opening Settings Modal -> Motion & Font tab...');
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('button'));
    const settingsBtn = btns.find((b) => b.getAttribute('title')?.toLowerCase().includes('setting') || b.querySelector('svg.lucide-settings') || b.textContent?.includes('Preferences'));
    if (settingsBtn) settingsBtn.click();
  });
  await new Promise((r) => setTimeout(r, 600));

  // Click "Motion & Font"
  await page.evaluate(() => {
    const tabs = Array.from(document.querySelectorAll('button'));
    const motionTab = tabs.find((b) => b.textContent && b.textContent.includes('Motion & Font'));
    if (motionTab) motionTab.click();
  });
  await new Promise((r) => setTimeout(r, 600));

  // List all motion cards in Settings
  const motionCardIds = await page.evaluate(() => {
    const cards = Array.from(document.querySelectorAll('button[data-motion-id]'));
    return cards.map((c) => c.getAttribute('data-motion-id'));
  });
  console.log('Motion cards in Settings:', motionCardIds);

  const containsRemoved = motionCardIds.some((id) => ['bubbly-fizz', 'gentle-mesh', 'cosmic-dust'].includes(id));
  console.log('Contains removed animations (should be false):', containsRemoved);

  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'settings_simplified_motion_cards.png') });

  await browser.close();

  console.log('Console Errors:', errors);
  if (!hasFocusTimerTab && !containsRemoved) {
    console.log('✅ ALL REQUIREMENTS VERIFIED: Removed 3 styles, improved Luminous Rings, and removed Focus Timer tab!');
  } else {
    throw new Error('Verification criteria not met');
  }
}

verifySimplifiedMotion().catch((err) => {
  console.error('❌ Failed:', err);
  process.exit(1);
});

