import puppeteer from 'puppeteer-core';
import path from 'path';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const ARTIFACT_DIR = 'C:\\Users\\HP\\.gemini\\antigravity\\brain\\3ac1dbc0-c5df-40d9-9bb8-55575bd500f9';

const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { background: #080811; overflow: hidden; width: 100vw; height: 100vh; }
    canvas { display: block; width: 100%; height: 100%; }
  </style>
</head>
<body>
  <canvas id="zenCanvas"></canvas>
  <script>
    const canvas = document.getElementById('zenCanvas');
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    function parseColor(str) {
      let hex = str.trim().replace('#', '');
      if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
      if (hex.length >= 6) {
        return {
          r: parseInt(hex.substring(0, 2), 16) || 0,
          g: parseInt(hex.substring(2, 4), 16) || 0,
          b: parseInt(hex.substring(4, 6), 16) || 0,
        };
      }
      return { r: 0, g: 240, b: 255 };
    }

    function rgba(c, a) {
      return 'rgba(' + c.r + ',' + c.g + ',' + c.b + ',' + Math.max(0, Math.min(1, a)) + ')';
    }

    function blend(c1, c2, f) {
      f = Math.max(0, Math.min(1, f));
      return {
        r: Math.round(c1.r + (c2.r - c1.r) * f),
        g: Math.round(c1.g + (c2.g - c1.g) * f),
        b: Math.round(c1.b + (c2.b - c1.b) * f),
      };
    }

    function lighten(c, f) {
      return {
        r: Math.round(c.r + (255 - c.r) * f),
        g: Math.round(c.g + (255 - c.g) * f),
        b: Math.round(c.b + (255 - c.b) * f),
      };
    }

    // Test with Theme Colors (e.g. Cosmic / Cyberpunk)
    // Accent: Electric Neon Cyan / Magenta
    // Highlight: Golden Amber / Hot Pink
    const themeAccentHex = '#f43f5e';  // Vibrant Rose / Pink
    const themeHighlightHex = '#00F0FF'; // Neon Cyan
    const themeBgHex = '#090d16';     // Dark obsidian

    const colAccent = parseColor(themeAccentHex);
    const colHighlight = parseColor(themeHighlightHex);
    const colBg = parseColor(themeBgHex);

    let startTime = performance.now();

    function render(now) {
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, width, height);

      const yHorizon = height * 0.45;
      const xVanish = width / 2;

      // ── 1. Sky Gradient (Theme-matched dark atmosphere) ──
      const skyGrad = ctx.createLinearGradient(0, 0, 0, yHorizon);
      skyGrad.addColorStop(0, rgba(colBg, 1));
      skyGrad.addColorStop(0.5, rgba(blend(colBg, colAccent, 0.25), 1));
      skyGrad.addColorStop(1, rgba(blend(colBg, colAccent, 0.6), 1));
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, yHorizon);

      // Subtle sky scanlines
      ctx.save();
      ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
      for (let y = 0; y < yHorizon; y += 3) {
        ctx.fillRect(0, y, width, 1.2);
      }
      ctx.restore();

      // ── 2. The Iconic Synthwave Sun (Theme-colored gradient) ──
      const sunRadius = Math.min(width * 0.17, 155);
      const sunCenterY = yHorizon + sunRadius * 0.15; // Sunk slightly into horizon

      // Sun Glow Aura
      const sunAura = ctx.createRadialGradient(
        xVanish, sunCenterY, sunRadius * 0.2,
        xVanish, sunCenterY, sunRadius * 2.5
      );
      sunAura.addColorStop(0, rgba(colHighlight, 0.55));
      sunAura.addColorStop(0.4, rgba(colAccent, 0.35));
      sunAura.addColorStop(1, 'transparent');
      ctx.fillStyle = sunAura;
      ctx.fillRect(0, 0, width, yHorizon);

      // Sun Body (Clipped above horizon)
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, width, yHorizon);
      ctx.clip();

      const sunGrad = ctx.createLinearGradient(xVanish, sunCenterY - sunRadius, xVanish, sunCenterY + sunRadius);
      const sunTop = lighten(colHighlight, 0.6); // Luminous top
      sunGrad.addColorStop(0, rgba(sunTop, 1));
      sunGrad.addColorStop(0.35, rgba(colHighlight, 1));
      sunGrad.addColorStop(0.7, rgba(colAccent, 1));
      sunGrad.addColorStop(1, rgba(blend(colAccent, colBg, 0.3), 1));

      ctx.beginPath();
      ctx.arc(xVanish, sunCenterY, sunRadius, 0, Math.PI * 2);
      ctx.fillStyle = sunGrad;
      ctx.shadowColor = rgba(colHighlight, 0.8);
      ctx.shadowBlur = 35;
      ctx.fill();
      ctx.shadowBlur = 0;

      // 6 Distinct Horizontal Sun Slits (like Image 2)
      const numSlits = 7;
      const slitStartY = sunCenterY - sunRadius * 0.05;
      const slitEndY = sunCenterY + sunRadius;

      ctx.fillStyle = rgba(blend(colBg, colAccent, 0.4), 1);
      for (let s = 0; s < numSlits; s++) {
        const progress = s / (numSlits - 1);
        const slitY = slitStartY + progress * (slitEndY - slitStartY);
        const slitH = 2.0 + Math.pow(progress, 1.4) * 6.5;
        ctx.fillRect(xVanish - sunRadius - 10, slitY, (sunRadius + 10) * 2, slitH);
      }
      ctx.restore();

      // ── 3. Cyberpunk Waving Jaggedy Mountains (Background Flanks) ──
      // Mountains on left and right, framing the sun in the center
      const numMtnCols = 48; // Dense mesh for jagged detail
      const numMtnRows = 10;
      const mtnWaveTime = elapsed * 0.0012; // Gentle organic wave motion

      // We render two mountain ranges: Left Flank and Right Flank
      function drawMountainFlank(isRight) {
        const sideFactor = isRight ? 1 : -1;
        const flankWidth = width * 0.46; // Covers side 46% of width
        const flankStartX = isRight ? width * 0.54 : 0;

        // Generate 2D array of vertices for this flank
        const mPoints = [];

        for (let r = 0; r <= numMtnRows; r++) {
          mPoints[r] = [];
          const rowNorm = r / numMtnRows; // 0 (horizon/base) to 1 (front edge)
          const zDepth = 1.0 + (1 - rowNorm) * 2.5;

          for (let c = 0; c <= numMtnCols; c++) {
            const colNorm = c / numMtnCols; // 0 (edge of screen) to 1 (near center gap)
            // Distance from outer edge (1 at outer edge, 0 near center valley)
            const heightProfile = isRight ? (1 - colNorm) : colNorm;

            // Jagged mountain elevation profile (synthesized crags & sharp peaks)
            // Multi-frequency absolute sine / triangle waves create crisp jagged ridges
            const freq1 = Math.abs(Math.sin(c * 0.65 + (isRight ? 2.5 : 0.8)));
            const freq2 = Math.abs(Math.cos(c * 1.35 + (isRight ? 1.2 : 3.1))) * 0.6;
            const freq3 = Math.sin(c * 2.8 + mtnWaveTime) * 0.25;

            // Waving undulation: Traveling organic wave
            const waveDrift = Math.sin(c * 0.45 - mtnWaveTime * 1.5) * 12;

            // Peak height scales with heightProfile (tall at screen edge, dips to 0 near center)
            const peakMaxHeight = (height * 0.32) * Math.pow(heightProfile, 1.3);
            const jaggedNoise = (freq1 + freq2 + freq3) * peakMaxHeight;
            const totalElevation = (jaggedNoise + waveDrift * heightProfile) * (1 - rowNorm * 0.5);

            // Screen projection
            const x = flankStartX + colNorm * flankWidth;
            const baseY = yHorizon + rowNorm * 35;
            const y = baseY - Math.max(0, totalElevation);

            mPoints[r][c] = { x, y, elevation: totalElevation, rowNorm };
          }
        }

        // Render solid mountain polygons (dark silhouette facet with glowing wireframe)
        for (let r = 0; r < numMtnRows; r++) {
          for (let c = 0; c < numMtnCols; c++) {
            const p00 = mPoints[r][c];
            const p10 = mPoints[r + 1][c];
            const p11 = mPoints[r + 1][c + 1];
            const p01 = mPoints[r][c + 1];

            // Dark facet fill (blocks sun behind mountains)
            ctx.beginPath();
            ctx.moveTo(p00.x, p00.y);
            ctx.lineTo(p10.x, p10.y);
            ctx.lineTo(p11.x, p11.y);
            ctx.lineTo(p01.x, p01.y);
            ctx.closePath();
            ctx.fillStyle = rgba(blend(colBg, { r: 5, g: 3, b: 12 }, 0.7), 0.96);
            ctx.fill();

            // Wireframe stroke (Glowing Cyan/Teal mesh lines)
            ctx.beginPath();
            ctx.moveTo(p00.x, p00.y);
            ctx.lineTo(p01.x, p01.y);
            ctx.moveTo(p00.x, p00.y);
            ctx.lineTo(p10.x, p10.y);

            // Diagonal mesh line for high-density cyberpunk triangulated ridges
            if (c % 2 === 0) {
              ctx.moveTo(p00.x, p00.y);
              ctx.lineTo(p11.x, p11.y);
            }

            // Mountain wireframe stroke color: Glowing neon cyan/highlight
            ctx.strokeStyle = rgba(colHighlight, 0.75);
            ctx.lineWidth = 1.0;
            ctx.stroke();
          }
        }

        // Draw bold mountain silhouette crest ridge line along top edge (r = 0)
        ctx.beginPath();
        for (let c = 0; c <= numMtnCols; c++) {
          const pt = mPoints[0][c];
          if (c === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = rgba(lighten(colHighlight, 0.4), 0.95);
        ctx.lineWidth = 2.0;
        ctx.shadowColor = rgba(colHighlight, 1);
        ctx.shadowBlur = 8;
        ctx.stroke();
        ctx.shadowBlur = 0;
      }

      drawMountainFlank(false); // Left mountain range
      drawMountainFlank(true);  // Right mountain range

      // ── 4. Neon Horizon Center Flare & Seam ──
      const horizonFlare = ctx.createRadialGradient(xVanish, yHorizon, 0, xVanish, yHorizon, width * 0.25);
      horizonFlare.addColorStop(0, rgba(colHighlight, 0.8));
      horizonFlare.addColorStop(0.3, rgba(colAccent, 0.4));
      horizonFlare.addColorStop(1, 'transparent');
      ctx.fillStyle = horizonFlare;
      ctx.fillRect(xVanish - width * 0.25, yHorizon - 15, width * 0.5, 30);

      // ── 5. Foreground Perspective Ground Grid (Animated Forward Scrolling Grid) ──
      // Ground plane below horizon
      const gridRows = 20;
      const gridCols = 24;
      const gridVelocity = 0.00045; // Satisfying cruising speed
      const gridPhase = (elapsed * gridVelocity) % 1; // Seamless [0, 1)

      const groundHeight = height - yHorizon;

      // Draw Transversal Horizontal Lines (Flowing forward from horizon)
      for (let r = 0; r < gridRows; r++) {
        const p = (r + gridPhase) / gridRows; // 0 at horizon to 1 at bottom
        // Optical perspective curve: y spacing increases quadratically towards camera
        const y = yHorizon + groundHeight * Math.pow(p, 2.2);

        // Continuous envelope: 0 opacity at horizon (p=0), full in middle, 0 at bottom (p=1)
        const fadeIn = Math.min(1, p * 4.0);
        const fadeOut = Math.pow(Math.max(0, 1 - p), 1.2);
        const alpha = fadeIn * fadeOut;

        if (alpha <= 0.005) continue;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        // Transversal lines: Vibrant Neon Accent (e.g. Hot Pink/Magenta in Image 2)
        ctx.strokeStyle = rgba(colAccent, alpha * 0.95);
        ctx.lineWidth = Math.max(0.8, 0.8 + p * 2.2); // Thicker in foreground
        if (p > 0.2 && p < 0.85) {
          ctx.shadowColor = rgba(colAccent, 0.8);
          ctx.shadowBlur = 6 * p;
        }
        ctx.stroke();
        ctx.restore();
      }

      // Draw Longitudinal Perspective Rays (Radiating from vanishing point)
      ctx.save();
      for (let c = 0; c <= gridCols; c++) {
        const norm = (c / gridCols - 0.5) * 2; // -1 to +1
        // Fan out symmetrically towards the bottom of the screen
        const bottomX = xVanish + norm * (width * 1.3);

        const rayGrad = ctx.createLinearGradient(xVanish, yHorizon, bottomX, height);
        rayGrad.addColorStop(0, 'transparent');
        rayGrad.addColorStop(0.15, rgba(colAccent, 0.3));
        rayGrad.addColorStop(0.7, rgba(colAccent, 0.85));
        rayGrad.addColorStop(1, rgba(colAccent, 0.4));

        ctx.beginPath();
        ctx.moveTo(xVanish, yHorizon);
        ctx.lineTo(bottomX, height);
        ctx.strokeStyle = rayGrad;
        ctx.lineWidth = Math.max(0.7, 1.2 - Math.abs(norm) * 0.3);
        ctx.stroke();
      }
      ctx.restore();

      requestAnimationFrame(render);
    }

    requestAnimationFrame(render);
  </script>
</body>
</html>
`;

async function testPrototype() {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.setContent(htmlContent);
  await new Promise(r => setTimeout(r, 600));

  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'cyberpunk_mountains_test.png') });
  console.log('Saved cyberpunk_mountains_test.png');

  await browser.close();
}

testPrototype();

