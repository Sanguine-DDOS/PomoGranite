import puppeteer from 'puppeteer-core';
import path from 'path';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const ARTIFACT_DIR = 'C:\\Users\\HP\\.gemini\\antigravity\\brain\\3ac1dbc0-c5df-40d9-9bb8-55575bd500f9';

async function testTheme(name, accent, highlight, bg) {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  page.on('pageerror', err => console.log(`[${name}] Page error:`, err.message));

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { background: ${bg}; overflow: hidden; width: 100vw; height: 100vh; }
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

    const colAccent = parseColor('${accent}');
    const colHighlight = parseColor('${highlight}');
    const colBg = parseColor('${bg}');

    let startTime = performance.now();

    function render(now) {
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, width, height);

      const yHorizon = height * 0.46;
      const xVanish = width / 2;

      // 1. Sky Gradient (Theme matched)
      const skyGrad = ctx.createLinearGradient(0, 0, 0, yHorizon);
      skyGrad.addColorStop(0, rgba(colBg, 1));
      skyGrad.addColorStop(0.5, rgba(blend(colBg, colAccent, 0.22), 1));
      skyGrad.addColorStop(1, rgba(blend(colBg, colAccent, 0.55), 1));
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, yHorizon);

      // Sky scanlines
      ctx.save();
      ctx.fillStyle = 'rgba(0, 0, 0, 0.32)';
      for (let y = 0; y < yHorizon; y += 3) {
        ctx.fillRect(0, y, width, 1.25);
      }
      ctx.restore();

      // 2. Sun (Theme matched with 6 horizontal slits)
      const sunRadius = Math.min(width * 0.175, 160);
      const sunCenterY = yHorizon + sunRadius * 0.15;

      // Sun Aura
      const sunAura = ctx.createRadialGradient(
        xVanish, sunCenterY, sunRadius * 0.2,
        xVanish, sunCenterY, sunRadius * 2.4
      );
      sunAura.addColorStop(0, rgba(colHighlight, 0.5));
      sunAura.addColorStop(0.4, rgba(colAccent, 0.3));
      sunAura.addColorStop(1, 'transparent');
      ctx.fillStyle = sunAura;
      ctx.fillRect(0, 0, width, yHorizon);

      // Sun Body (Clipped above horizon)
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, width, yHorizon);
      ctx.clip();

      const sunGrad = ctx.createLinearGradient(xVanish, sunCenterY - sunRadius, xVanish, sunCenterY + sunRadius);
      const sunTop = lighten(colHighlight, 0.65);
      sunGrad.addColorStop(0, rgba(sunTop, 1));
      sunGrad.addColorStop(0.35, rgba(colHighlight, 1));
      sunGrad.addColorStop(0.7, rgba(colAccent, 1));
      sunGrad.addColorStop(1, rgba(blend(colAccent, colBg, 0.3), 1));

      ctx.beginPath();
      ctx.arc(xVanish, sunCenterY, sunRadius, 0, Math.PI * 2);
      ctx.fillStyle = sunGrad;
      ctx.shadowColor = rgba(colHighlight, 0.85);
      ctx.shadowBlur = 35;
      ctx.fill();
      ctx.shadowBlur = 0;

      // 6 Distinct Horizontal Sun Slits (Like Image 2)
      const numSlits = 7;
      const slitStartY = sunCenterY - sunRadius * 0.05;
      const slitEndY = sunCenterY + sunRadius;

      ctx.fillStyle = rgba(blend(colBg, colAccent, 0.45), 1);
      for (let s = 0; s < numSlits; s++) {
        const progress = s / (numSlits - 1);
        const slitY = slitStartY + progress * (slitEndY - slitStartY);
        const slitH = 2.0 + Math.pow(progress, 1.4) * 6.5;
        ctx.fillRect(xVanish - sunRadius - 10, slitY, (sunRadius + 10) * 2, slitH);
      }
      ctx.restore();

      // 3. Cyberpunk Waving Jaggedy Mountains (Background Flanks)
      const numMtnCols = 52;
      const numMtnRows = 10;
      const mtnWaveTime = elapsed * 0.0014;

      function drawMountainFlank(isRight) {
        const flankWidth = width * 0.46;
        const flankStartX = isRight ? width * 0.54 : 0;
        const mPoints = [];

        for (let r = 0; r <= numMtnRows; r++) {
          mPoints[r] = [];
          const rowNorm = r / numMtnRows;

          for (let c = 0; c <= numMtnCols; c++) {
            const colNorm = c / numMtnCols;
            const heightProfile = isRight ? (1 - colNorm) : colNorm;

            const freq1 = Math.abs(Math.sin(c * 0.72 + (isRight ? 2.5 : 0.8)));
            const freq2 = Math.abs(Math.cos(c * 1.45 + (isRight ? 1.2 : 3.1))) * 0.6;
            const freq3 = Math.sin(c * 2.8 + mtnWaveTime) * 0.25;

            const waveDrift = Math.sin(c * 0.45 - mtnWaveTime * 1.5) * 14;

            const peakMaxHeight = (height * 0.34) * Math.pow(heightProfile, 1.25);
            const jaggedNoise = (freq1 + freq2 + freq3) * peakMaxHeight;
            const totalElevation = (jaggedNoise + waveDrift * heightProfile) * (1 - rowNorm * 0.5);

            const x = flankStartX + colNorm * flankWidth;
            const baseY = yHorizon + rowNorm * 35;
            const y = baseY - Math.max(0, totalElevation);

            mPoints[r][c] = { x, y, elevation: totalElevation, rowNorm };
          }
        }

        // Render solid mountain polygons
        for (let r = 0; r < numMtnRows; r++) {
          for (let c = 0; c < numMtnCols; c++) {
            const p00 = mPoints[r][c];
            const p10 = mPoints[r + 1][c];
            const p11 = mPoints[r + 1][c + 1];
            const p01 = mPoints[r][c + 1];

            ctx.beginPath();
            ctx.moveTo(p00.x, p00.y);
            ctx.lineTo(p10.x, p10.y);
            ctx.lineTo(p11.x, p11.y);
            ctx.lineTo(p01.x, p01.y);
            ctx.closePath();
            ctx.fillStyle = rgba(blend(colBg, { r: 6, g: 4, b: 14 }, 0.8), 0.96);
            ctx.fill();

            ctx.beginPath();
            ctx.moveTo(p00.x, p00.y);
            ctx.lineTo(p01.x, p01.y);
            ctx.moveTo(p00.x, p00.y);
            ctx.lineTo(p10.x, p10.y);

            if (c % 2 === 0) {
              ctx.moveTo(p00.x, p00.y);
              ctx.lineTo(p11.x, p11.y);
            }

            ctx.strokeStyle = rgba(colHighlight, 0.78);
            ctx.lineWidth = 1.0;
            ctx.stroke();
          }
        }

        // Bold crest ridge line
        ctx.beginPath();
        for (let c = 0; c <= numMtnCols; c++) {
          const pt = mPoints[0][c];
          if (c === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = rgba(lighten(colHighlight, 0.5), 0.95);
        ctx.lineWidth = 2.2;
        ctx.shadowColor = rgba(colHighlight, 0.9);
        ctx.shadowBlur = 10;
        ctx.stroke();
        ctx.shadowBlur = 0;
      }

      drawMountainFlank(false);
      drawMountainFlank(true);

      // 4. Neon Horizon Center Flare & Seam
      const horizonFlare = ctx.createRadialGradient(xVanish, yHorizon, 0, xVanish, yHorizon, width * 0.28);
      horizonFlare.addColorStop(0, rgba(colHighlight, 0.85));
      horizonFlare.addColorStop(0.3, rgba(colAccent, 0.45));
      horizonFlare.addColorStop(1, 'transparent');
      ctx.fillStyle = horizonFlare;
      ctx.fillRect(xVanish - width * 0.28, yHorizon - 18, width * 0.56, 36);

      // 5. Foreground Perspective Ground Grid (Animated Forward Scrolling Grid)
      const gridRows = 22;
      const gridCols = 26;
      const gridVelocity = 0.00045;
      const gridPhase = (elapsed * gridVelocity) % 1;
      const groundHeight = height - yHorizon;

      for (let r = 0; r < gridRows; r++) {
        const p = (r + gridPhase) / gridRows;
        const y = yHorizon + groundHeight * Math.pow(p, 2.2);

        const fadeIn = Math.min(1, p * 4.0);
        const fadeOut = Math.pow(Math.max(0, 1 - p), 1.25);
        const alpha = fadeIn * fadeOut;

        if (alpha <= 0.005) continue;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.strokeStyle = rgba(colAccent, alpha * 0.95);
        ctx.lineWidth = Math.max(0.8, 0.8 + p * 2.2);
        if (p > 0.2 && p < 0.85) {
          ctx.shadowColor = rgba(colAccent, 0.8);
          ctx.shadowBlur = 7 * p;
        }
        ctx.stroke();
        ctx.restore();
      }

      ctx.save();
      for (let c = 0; c <= gridCols; c++) {
        const norm = (c / gridCols - 0.5) * 2;
        const bottomX = xVanish + norm * (width * 1.35);

        const rayGrad = ctx.createLinearGradient(xVanish, yHorizon, bottomX, height);
        rayGrad.addColorStop(0, 'transparent');
        rayGrad.addColorStop(0.15, rgba(colAccent, 0.25));
        rayGrad.addColorStop(0.7, rgba(colAccent, 0.85));
        rayGrad.addColorStop(1, rgba(colAccent, 0.45));

        ctx.beginPath();
        ctx.moveTo(xVanish, yHorizon);
        ctx.lineTo(bottomX, height);
        ctx.strokeStyle = rayGrad;
        ctx.lineWidth = Math.max(0.7, 1.25 - Math.abs(norm) * 0.35);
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

  await page.setContent(html);
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, `${name}.png`) });
  console.log(`Saved ${name}.png`);
  await browser.close();
}

async function main() {
  await testTheme('cyberpunk_theme_image2_match', '#f43f5e', '#00f0ff', '#090d16');
  await testTheme('cyberpunk_theme_image1_crimson', '#f43f5e', '#fb7185', '#18090f');
  await testTheme('cyberpunk_theme_emerald', '#10b981', '#34d399', '#081c15');
}

main();
