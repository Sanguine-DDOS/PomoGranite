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
    body { background: #06020e; overflow: hidden; width: 100vw; height: 100vh; }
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

    const isMini = false;
    let startTime = performance.now();

    function render(now) {
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, width, height);

      const yHorizon = height * 0.46;
      const xVanish = width / 2;

      // ── 1. Sky Gradient (Cosmic deep purple-indigo to rich neon violet) ──
      const skyGrad = ctx.createLinearGradient(0, 0, 0, yHorizon);
      skyGrad.addColorStop(0, '#0a0218');
      skyGrad.addColorStop(0.35, '#16042e');
      skyGrad.addColorStop(0.75, '#3b0656');
      skyGrad.addColorStop(1, '#780a6c');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, yHorizon);

      // ── 2. Top-Corner Neon Vignettes (Upper Left & Right Violet Glow) ──
      const cornerGlowL = ctx.createRadialGradient(0, 0, 0, 0, 0, width * 0.45);
      cornerGlowL.addColorStop(0, 'rgba(155, 30, 230, 0.45)');
      cornerGlowL.addColorStop(1, 'transparent');
      ctx.fillStyle = cornerGlowL;
      ctx.fillRect(0, 0, width * 0.5, yHorizon);

      const cornerGlowR = ctx.createRadialGradient(width, 0, 0, width, 0, width * 0.45);
      cornerGlowR.addColorStop(0, 'rgba(155, 30, 230, 0.45)');
      cornerGlowR.addColorStop(1, 'transparent');
      ctx.fillStyle = cornerGlowR;
      ctx.fillRect(width * 0.5, 0, width * 0.5, yHorizon);

      // ── 3. Atmospheric Horizontal Sky Scanlines ──
      ctx.save();
      ctx.fillStyle = 'rgba(0, 0, 0, 0.38)';
      for (let y = 0; y < yHorizon; y += 3) {
        ctx.fillRect(0, y, width, 1.25);
      }
      ctx.restore();

      // ── 4. Deep Atmospheric Sun Bloom ──
      const sunRadius = Math.min(width * 0.17, 165);
      const sunCenterY = yHorizon + sunRadius * 0.12;

      const sunBloom = ctx.createRadialGradient(
        xVanish, sunCenterY, sunRadius * 0.2,
        xVanish, sunCenterY, sunRadius * 2.6
      );
      sunBloom.addColorStop(0, 'rgba(255, 110, 20, 0.55)');
      sunBloom.addColorStop(0.35, 'rgba(255, 0, 128, 0.35)');
      sunBloom.addColorStop(0.7, 'rgba(120, 10, 140, 0.18)');
      sunBloom.addColorStop(1, 'transparent');

      ctx.save();
      ctx.fillStyle = sunBloom;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();

      // ── 5. The Iconic Synthwave Sun (With Sliced Blinds) ──
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, width, yHorizon);
      ctx.clip();

      // Radiant Sun Gradient
      const sunGrad = ctx.createLinearGradient(xVanish, sunCenterY - sunRadius, xVanish, sunCenterY + sunRadius);
      sunGrad.addColorStop(0, '#FFF275');    // Bright golden solar yellow
      sunGrad.addColorStop(0.35, '#FF8000'); // Warm fiery neon orange
      sunGrad.addColorStop(0.7, '#FF1475');  // Radiant synthwave hot pink
      sunGrad.addColorStop(1, '#C80064');    // Deep magenta

      ctx.beginPath();
      ctx.arc(xVanish, sunCenterY, sunRadius, 0, Math.PI * 2);
      ctx.fillStyle = sunGrad;
      ctx.shadowColor = '#FF6A00';
      ctx.shadowBlur = 40;
      ctx.fill();
      ctx.shadowBlur = 0;

      // Segmented Horizontal Sun Slits
      // Starts around 45% down the sun body, expanding toward bottom
      const slitStartY = sunCenterY - sunRadius * 0.1;
      const slitEndY = sunCenterY + sunRadius;
      const numSlits = 14;

      ctx.fillStyle = '#0d041a'; // Matches dark sky
      for (let s = 0; s < numSlits; s++) {
        const progress = s / (numSlits - 1);
        const slitY = slitStartY + progress * (slitEndY - slitStartY);
        const slitThickness = 1.2 + Math.pow(progress, 1.6) * 7.5;
        ctx.fillRect(xVanish - sunRadius - 10, slitY, (sunRadius + 10) * 2, slitThickness);
      }
      ctx.restore();

      // ── 6. Intense Neon Horizon Glow & Fog ──
      const horizonGlow = ctx.createLinearGradient(0, yHorizon - 30, 0, yHorizon + 40);
      horizonGlow.addColorStop(0, 'transparent');
      horizonGlow.addColorStop(0.4, 'rgba(255, 0, 128, 0.45)');
      horizonGlow.addColorStop(0.5, 'rgba(0, 240, 255, 0.65)');
      horizonGlow.addColorStop(0.65, 'rgba(255, 0, 128, 0.4)');
      horizonGlow.addColorStop(1, 'transparent');

      ctx.save();
      ctx.fillStyle = horizonGlow;
      ctx.fillRect(0, yHorizon - 30, width, 70);
      ctx.restore();

      // ── 7. 3D Undulating Wireframe Terrain Grid (Low-Poly Mountains & Center Highway) ──
      const numCols = 36;
      const numRows = 24;
      const gridVelocity = 0.00032;
      const phase = (elapsed * gridVelocity) % 1; // Seamless [0, 1)

      const fov = 350;
      const camY = 110;
      const zNear = 0.9;
      const zFar = 18.0;

      const points = [];

      for (let r = 0; r <= numRows; r++) {
        points[r] = [];
        const p = (r + phase) / numRows;
        const z = zFar - p * (zFar - zNear);

        for (let c = 0; c <= numCols; c++) {
          const colNorm = (c / numCols - 0.5) * 2; // -1 to +1
          const worldX = colNorm * (z * 1.55);

          // Mountain elevation on sides, smooth valley highway in center
          const absX = Math.abs(colNorm);
          const valleyWidth = 0.18; // Clean central corridor
          let mountainFactor = Math.max(0, (absX - valleyWidth) / (1 - valleyWidth));
          mountainFactor = Math.pow(mountainFactor, 1.6);

          // Harmonic terrain noise waves
          const wave1 = Math.sin(colNorm * 7.5 + (r + phase) * 0.75) * 22;
          const wave2 = Math.cos(colNorm * 13.0 - (r + phase) * 1.1) * 12;
          const wave3 = Math.sin(colNorm * 21.0 + (r + phase) * 1.8) * 6;
          const elevation = (wave1 + wave2 + wave3) * mountainFactor;

          const projX = xVanish + (worldX * fov) / z;
          const projY = yHorizon + ((camY - elevation) * fov) / z;

          // Seamless alpha envelope: 0 at horizon, peaks in middle, 0 at screen edge
          const fadeIn = Math.min(1, p * 4.2);
          const fadeOut = Math.pow(Math.max(0, 1 - p), 1.25);
          const alpha = fadeIn * fadeOut;

          points[r][c] = { x: projX, y: projY, alpha, p, elevation, isValley: absX <= valleyWidth };
        }
      }

      // Render wireframe mesh back-to-front
      for (let r = 0; r < numRows; r++) {
        for (let c = 0; c < numCols; c++) {
          const p00 = points[r][c];
          const p10 = points[r + 1][c];
          const p11 = points[r + 1][c + 1];
          const p01 = points[r][c + 1];

          const avgAlpha = (p00.alpha + p10.alpha + p11.alpha + p01.alpha) / 4;
          if (avgAlpha <= 0.01) continue;

          // Solid dark facet under grid (occludes mountains behind foreground peaks)
          ctx.beginPath();
          ctx.moveTo(p00.x, p00.y);
          ctx.lineTo(p10.x, p10.y);
          ctx.lineTo(p11.x, p11.y);
          ctx.lineTo(p01.x, p01.y);
          ctx.closePath();
          ctx.fillStyle = '#060212';
          ctx.fill();

          // Neon Grid Lines: Electric Cyan (#00F0FF) / Neon Sky Blue (#00D8FF)
          ctx.beginPath();
          // Transversal top edge
          ctx.moveTo(p00.x, p00.y);
          ctx.lineTo(p01.x, p01.y);
          // Longitudinal left edge
          ctx.moveTo(p00.x, p00.y);
          ctx.lineTo(p10.x, p10.y);

          ctx.strokeStyle = '#00F0FF';
          ctx.lineWidth = Math.max(0.65, 0.75 + p00.p * 1.6);
          ctx.globalAlpha = Math.min(1, avgAlpha * 0.9);
          if (p00.p > 0.25 && p00.p < 0.85) {
            ctx.shadowColor = '#00F0FF';
            ctx.shadowBlur = 4 * p00.p;
          }
          ctx.stroke();
          ctx.shadowBlur = 0;
        }
      }

      // ── 8. Luminous Center Highway Vanishing Laser Beam ──
      const centerHighway = ctx.createLinearGradient(xVanish, yHorizon, xVanish, height);
      centerHighway.addColorStop(0, 'rgba(0, 240, 255, 0.95)');
      centerHighway.addColorStop(0.2, 'rgba(0, 240, 255, 0.6)');
      centerHighway.addColorStop(0.7, 'rgba(0, 240, 255, 0.2)');
      centerHighway.addColorStop(1, 'transparent');

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(xVanish, yHorizon);
      ctx.lineTo(xVanish, height);
      ctx.strokeStyle = centerHighway;
      ctx.lineWidth = 2.4;
      ctx.shadowColor = '#00F0FF';
      ctx.shadowBlur = 12;
      ctx.stroke();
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
  await new Promise(r => setTimeout(r, 800));

  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'synthwave_prototype_v2.png') });
  console.log('Saved synthwave_prototype_v2.png');

  await browser.close();
}

testPrototype();
