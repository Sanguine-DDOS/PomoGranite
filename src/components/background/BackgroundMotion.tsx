import React, { useRef, useEffect } from 'react';
import { useReducedMotion } from 'framer-motion';
import { MotionStyle } from '../../types';

interface BackgroundMotionProps {
  style: MotionStyle;
  isRunning?: boolean;
  intensity?: 'subtle' | 'balanced' | 'vivid';
  isMiniPreview?: boolean;
}

// ── Dynamic Canvas for Constellations (Living, drifting stars with auto-connecting starlight vectors) ──
export const ConstellationCanvas: React.FC<{
  isRunning?: boolean;
  intensityMultiplier?: number;
  isMini?: boolean;
}> = ({ isRunning = false, intensityMultiplier = 1.0, isMini = false }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    const numStars = isMini ? 12 : 28;
    const speedScale = (isMini ? 0.7 : 1.1) * intensityMultiplier;

    // Stars with continuous physical velocities
    const stars = Array.from({ length: numStars }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 1.2 * speedScale,
      vy: (Math.random() - 0.5) * 1.2 * speedScale,
      radius: isMini ? (i % 3 === 0 ? 2.5 : 1.5) : (i % 3 === 0 ? 3.5 : 2.2),
      isAccent: i % 2 === 0,
      pulse: Math.random() * Math.PI * 2,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Read current dynamic theme colors from computed root style
      const compStyle = getComputedStyle(document.documentElement);
      const accent = compStyle.getPropertyValue('--accent').trim() || '#6EAB8E';
      const highlight = compStyle.getPropertyValue('--highlight').trim() || '#C49A6C';
      const maxDist = isMini ? 70 : 170;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.x += s.vx;
        s.y += s.vy;
        s.pulse += 0.05;

        // Seamless wrap around edges
        if (s.x < 0) s.x = width;
        else if (s.x > width) s.x = 0;
        if (s.y < 0) s.y = height;
        else if (s.y > height) s.y = 0;

        const currentRadius = s.radius + Math.sin(s.pulse) * 0.6;
        ctx.beginPath();
        ctx.arc(s.x, s.y, Math.max(1, currentRadius), 0, Math.PI * 2);
        ctx.fillStyle = s.isAccent ? accent : highlight;
        ctx.shadowBlur = isMini ? 3 : 8;
        ctx.shadowColor = s.isAccent ? accent : highlight;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Dynamic connecting starlight lines
        for (let j = i + 1; j < stars.length; j++) {
          const s2 = stars[j];
          const dx = s.x - s2.x;
          const dy = s.y - s2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.45 * intensityMultiplier;
            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(s2.x, s2.y);
            ctx.strokeStyle = accent;
            ctx.globalAlpha = alpha;
            ctx.lineWidth = isMini ? 0.7 : 1;
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, [intensityMultiplier, isMini]);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
};

// ── Dynamic Canvas for Zen Horizon (Cyberpunk Sunset with Waving Jagged Mountains & Animated Grid Floor) ──
export const ZenHorizonCanvas: React.FC<{
  isRunning?: boolean;
  intensityMultiplier?: number;
  speedScale?: number;
  isMini?: boolean;
  reducedMotion?: boolean;
}> = ({
  isRunning = false,
  intensityMultiplier = 1.0,
  speedScale = 1.0,
  isMini = false,
  reducedMotion = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    // Color conversion & blending helpers
    const parseColor = (str: string) => {
      let hex = str.trim().replace('#', '');
      if (hex.length === 3) hex = hex.split('').map((c) => c + c).join('');
      if (hex.length >= 6) {
        return {
          r: parseInt(hex.substring(0, 2), 16) || 0,
          g: parseInt(hex.substring(2, 4), 16) || 0,
          b: parseInt(hex.substring(4, 6), 16) || 0,
        };
      }
      return { r: 0, g: 240, b: 255 };
    };

    const rgba = (c: { r: number; g: number; b: number }, a: number) => {
      return `rgba(${c.r}, ${c.g}, ${c.b}, ${Math.max(0, Math.min(1, a))})`;
    };

    const blend = (
      c1: { r: number; g: number; b: number },
      c2: { r: number; g: number; b: number },
      factor: number
    ) => {
      const f = Math.max(0, Math.min(1, factor));
      return {
        r: Math.round(c1.r + (c2.r - c1.r) * f),
        g: Math.round(c1.g + (c2.g - c1.g) * f),
        b: Math.round(c1.b + (c2.b - c1.b) * f),
      };
    };

    const lighten = (c: { r: number; g: number; b: number }, factor: number) => {
      return {
        r: Math.round(c.r + (255 - c.r) * factor),
        g: Math.round(c.g + (255 - c.g) * factor),
        b: Math.round(c.b + (255 - c.b) * factor),
      };
    };

    const startTime = performance.now();

    const render = (now: number) => {
      const elapsed = reducedMotion ? 0 : now - startTime;
      ctx.clearRect(0, 0, width, height);

      // Read current dynamic theme colors from computed root style
      const compStyle = getComputedStyle(document.documentElement);
      const themeAccentStr = compStyle.getPropertyValue('--accent').trim() || '#f43f5e';
      const themeHighlightStr = compStyle.getPropertyValue('--highlight').trim() || '#00f0ff';
      const themeBgStr = compStyle.getPropertyValue('--bg-primary').trim() || '#090d16';

      const colAccent = parseColor(themeAccentStr);
      const colHighlight = parseColor(themeHighlightStr);
      const colBg = parseColor(themeBgStr);

      const stateOpacity = (isRunning ? 1.25 : 1.0) * intensityMultiplier;

      // Horizon coordinates
      const yHorizon = isMini ? height * 0.44 : height * 0.46;
      const xVanish = width / 2;

      // ── 1. Sky Gradient (Theme-Matched Cosmic Atmosphere) ──
      const skyGrad = ctx.createLinearGradient(0, 0, 0, yHorizon);
      skyGrad.addColorStop(0, rgba(colBg, 0.98));
      skyGrad.addColorStop(0.5, rgba(blend(colBg, colAccent, 0.22), 0.98));
      skyGrad.addColorStop(1, rgba(blend(colBg, colAccent, 0.55), 0.98));
      ctx.save();
      ctx.globalAlpha = Math.min(1, 0.95 * stateOpacity);
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, yHorizon);
      ctx.restore();

      // Atmospheric Sky Scanlines
      ctx.save();
      ctx.fillStyle = 'rgba(0, 0, 0, 0.32)';
      const scanStep = isMini ? 2 : 3;
      for (let y = 0; y < yHorizon; y += scanStep) {
        ctx.fillRect(0, y, width, isMini ? 0.8 : 1.25);
      }
      ctx.restore();

      // ── 2. The Iconic Sun (Matching User's Theme with Segmented Slits) ──
      const sunRadius = isMini ? Math.min(width * 0.14, 18) : Math.min(width * 0.175, 160);
      const sunCenterY = yHorizon + sunRadius * 0.15; // Sunk slightly into the horizon

      // Gentle sun heartbeat pulse during active focus
      const sunPulse = isRunning ? Math.sin(elapsed * 0.0025) * 0.05 + 1.0 : 1.0;
      const currentSunRadius = sunRadius * sunPulse;

      // Deep atmospheric sun aura (pulsing with theme colors)
      ctx.save();
      const sunAura = ctx.createRadialGradient(
        xVanish,
        sunCenterY,
        currentSunRadius * 0.2,
        xVanish,
        sunCenterY,
        currentSunRadius * 2.4
      );
      sunAura.addColorStop(0, rgba(colHighlight, 0.5));
      sunAura.addColorStop(0.4, rgba(colAccent, 0.3));
      sunAura.addColorStop(1, 'transparent');
      ctx.globalAlpha = Math.min(1, 0.85 * stateOpacity);
      ctx.fillStyle = sunAura;
      ctx.fillRect(0, 0, width, yHorizon);
      ctx.restore();

      // Sun Body (Clipped above horizon)
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, width, yHorizon);
      ctx.clip();

      const sunGrad = ctx.createLinearGradient(
        xVanish,
        sunCenterY - currentSunRadius,
        xVanish,
        sunCenterY + currentSunRadius
      );
      const sunTop = lighten(colHighlight, 0.65);
      sunGrad.addColorStop(0, rgba(sunTop, 1));
      sunGrad.addColorStop(0.35, rgba(colHighlight, 1));
      sunGrad.addColorStop(0.7, rgba(colAccent, 1));
      sunGrad.addColorStop(1, rgba(blend(colAccent, colBg, 0.3), 1));

      ctx.beginPath();
      ctx.arc(xVanish, sunCenterY, currentSunRadius, 0, Math.PI * 2);
      ctx.fillStyle = sunGrad;
      ctx.shadowColor = rgba(colHighlight, 0.85);
      ctx.shadowBlur = isMini ? 8 : 35;
      ctx.globalAlpha = Math.min(1, 0.95 * stateOpacity);
      ctx.fill();
      ctx.shadowBlur = 0;

      // 6-7 Distinct Horizontal Sun Slits (Like Image 2)
      const numSlits = isMini ? 5 : 7;
      const slitStartY = sunCenterY - currentSunRadius * 0.05;
      const slitEndY = sunCenterY + currentSunRadius;

      ctx.fillStyle = rgba(blend(colBg, colAccent, 0.45), 1);
      for (let s = 0; s < numSlits; s++) {
        const progress = s / (numSlits - 1);
        const slitY = slitStartY + progress * (slitEndY - slitStartY);
        const slitH = isMini
          ? 0.8 + progress * 2.0
          : 2.0 + Math.pow(progress, 1.4) * 6.5;
        ctx.fillRect(
          xVanish - currentSunRadius - 10,
          slitY,
          (currentSunRadius + 10) * 2,
          slitH
        );
      }
      ctx.restore();

      // ── 3. Crisp Neon Horizon Seam Line & Central Flare ──
      ctx.save();
      // Continuous glowing horizon line
      ctx.beginPath();
      ctx.moveTo(0, yHorizon);
      ctx.lineTo(width, yHorizon);
      ctx.strokeStyle = rgba(colHighlight, 0.85 * stateOpacity);
      ctx.lineWidth = isMini ? 1.0 : 1.8;
      ctx.shadowColor = rgba(colHighlight, 0.9);
      ctx.shadowBlur = isMini ? 4 : 12;
      ctx.stroke();

      // Central horizon flare
      const horizonFlare = ctx.createRadialGradient(
        xVanish,
        yHorizon,
        0,
        xVanish,
        yHorizon,
        width * 0.32
      );
      horizonFlare.addColorStop(0, rgba(colHighlight, 0.95));
      horizonFlare.addColorStop(0.25, rgba(colAccent, 0.5));
      horizonFlare.addColorStop(1, 'transparent');
      ctx.globalAlpha = Math.min(1, 0.9 * stateOpacity);
      ctx.fillStyle = horizonFlare;
      ctx.fillRect(
        xVanish - width * 0.32,
        yHorizon - (isMini ? 8 : 20),
        width * 0.64,
        isMini ? 16 : 40
      );
      ctx.restore();

      // ── 4. Foreground Perspective Ground Grid (Animated Forward Scrolling Grid) ──
      // Ground plane below horizon with active cruising forward motion
      const groundHeight = height - yHorizon;

      // Dark ground backdrop below horizon
      ctx.save();
      const groundGrad = ctx.createLinearGradient(0, yHorizon, 0, height);
      groundGrad.addColorStop(0, rgba(blend(colBg, { r: 5, g: 3, b: 12 }, 0.8), 0.96));
      groundGrad.addColorStop(1, rgba(colBg, 1.0));
      ctx.fillStyle = groundGrad;
      ctx.fillRect(0, yHorizon, width, groundHeight);
      ctx.restore();

      const gridRows = isMini ? 12 : 22;
      const gridCols = isMini ? 14 : 26;
      const gridVelocity = (isMini ? 0.0005 : 0.00045) * (1 / speedScale) * (isRunning ? 1.4 : 1.0);
      const gridPhase = (elapsed * gridVelocity) % 1; // Seamless [0, 1)

      // Draw Transversal Horizontal Lines (Flowing smoothly forward from horizon)
      for (let r = 0; r < gridRows; r++) {
        const p = (r + gridPhase) / gridRows; // 0 at horizon to 1 at bottom
        // Optical perspective curve: y spacing increases quadratically towards camera
        const y = yHorizon + groundHeight * Math.pow(p, 2.2);

        // Continuous envelope: 0 opacity at horizon, peaks in middle, 0 at bottom
        const fadeIn = Math.min(1, p * 4.0);
        const fadeOut = Math.pow(Math.max(0, 1 - p), 1.25);
        const alpha = fadeIn * fadeOut;

        if (alpha <= 0.005) continue;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        // Transversal lines: Vibrant Neon Accent (e.g. Hot Pink / Cyan)
        ctx.strokeStyle = rgba(colAccent, alpha * 0.95 * stateOpacity);
        ctx.lineWidth = isMini
          ? Math.max(0.6, 0.6 + p * 1.0)
          : Math.max(0.8, 0.8 + p * 2.2);
        if (!isMini && p > 0.2 && p < 0.85) {
          ctx.shadowColor = rgba(colAccent, 0.8);
          ctx.shadowBlur = 7 * p;
        }
        ctx.stroke();
        ctx.restore();
      }

      // Draw Longitudinal Perspective Rays (Radiating from vanishing point)
      ctx.save();
      for (let c = 0; c <= gridCols; c++) {
        const norm = (c / gridCols - 0.5) * 2; // -1 to +1
        const bottomX = xVanish + norm * (width * 1.35);

        const rayGrad = ctx.createLinearGradient(xVanish, yHorizon, bottomX, height);
        rayGrad.addColorStop(0, 'transparent');
        rayGrad.addColorStop(0.15, rgba(colAccent, 0.25 * stateOpacity));
        rayGrad.addColorStop(0.7, rgba(colAccent, 0.85 * stateOpacity));
        rayGrad.addColorStop(1, rgba(colAccent, 0.45 * stateOpacity));

        ctx.beginPath();
        ctx.moveTo(xVanish, yHorizon);
        ctx.lineTo(bottomX, height);
        ctx.strokeStyle = rayGrad;
        ctx.lineWidth = isMini ? 0.7 : Math.max(0.7, 1.25 - Math.abs(norm) * 0.35);
        ctx.stroke();
      }
      ctx.restore();

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, [isRunning, intensityMultiplier, speedScale, isMini, reducedMotion]);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
};

export const BackgroundMotion: React.FC<BackgroundMotionProps> = ({
  style,
  isRunning = false,
  intensity = 'balanced',
  isMiniPreview = false,
}) => {
  const shouldReduceMotion = useReducedMotion();

  // Multiplier for intensity setting
  const intensityMultiplier = intensity === 'subtle' ? 0.75 : intensity === 'vivid' ? 1.4 : 1.0;
  const speedScale = intensity === 'subtle' ? 1.25 : intensity === 'vivid' ? 0.75 : 1.0;

  if (style === 'off') return null;

  // Base opacity factor combining running state and user intensity preference
  const stateOpacity = (isRunning ? 1.25 : 1.0) * intensityMultiplier;

  return (
    <div
      data-intensity={intensity}
      className={`${isMiniPreview ? 'absolute' : 'fixed'} inset-0 pointer-events-none overflow-hidden select-none z-0 hardware-accel`}
      aria-hidden
    >
      {/* ══════════════════════════════════════════════════════════════════
          STYLE 1: Ambient Flow (Smooth, Satisfying Liquid Motion)
          Mathematically continuous C1/C2 curvature with 8s–16s natural cadence
          ══════════════════════════════════════════════════════════════════ */}
      {style === 'fluid-orbs' && (
        <>
          {/* Top Descending Canopy Wave */}
          <div
            className="absolute top-0 left-0 w-full overflow-hidden pointer-events-none"
            style={{ height: isMiniPreview ? '55%' : '45vh', minHeight: isMiniPreview ? 40 : 220 }}
          >
            <svg
              className={`w-[220%] max-w-none h-full relative -left-[15%] ${
                shouldReduceMotion ? '' : isMiniPreview ? 'wave-mini-canopy' : 'wave-canopy'
              }`}
              viewBox="0 0 2880 400"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id={isMiniPreview ? 'topWaveGradMini' : 'topWaveGrad'} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="var(--accent)" stopOpacity={Math.min(1, (isRunning ? 0.36 : 0.24) * stateOpacity)} />
                  <stop offset="50%" stopColor="var(--highlight)" stopOpacity={Math.min(1, (isRunning ? 0.28 : 0.18) * stateOpacity)} />
                  <stop offset="100%" stopColor="var(--accent)" stopOpacity={Math.min(1, (isRunning ? 0.34 : 0.22) * stateOpacity)} />
                </linearGradient>
              </defs>
              <path
                d="M0,0 L2880,0 L2880,120 C2740,90 2660,70 2520,70 C2260,70 2060,170 1800,170 C1540,170 1340,70 1080,70 C820,70 620,170 360,170 C220,170 140,150 0,120 Z"
                fill={`url(#${isMiniPreview ? 'topWaveGradMini' : 'topWaveGrad'})`}
              />
              <path
                d="M0,120 C140,150 220,170 360,170 C620,170 820,70 1080,70 C1340,70 1540,170 1800,170 C2060,170 2260,70 2520,70 C2660,70 2740,90 2880,120"
                fill="none"
                stroke="var(--accent)"
                strokeWidth={isMiniPreview ? 1.5 : 2.5}
                strokeOpacity={Math.min(1, (isRunning ? 0.75 : 0.52) * stateOpacity)}
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Bottom Multi-Tier Active Surging Waves */}
          <div
            className="absolute bottom-0 left-0 w-full overflow-hidden pointer-events-none"
            style={{ height: isMiniPreview ? '90%' : '85vh', minHeight: isMiniPreview ? 55 : 460 }}
          >
            {/* Layer 1: Deep Ocean Stratum (16s cycle) */}
            <div className="absolute bottom-0 left-0 w-full h-full overflow-hidden">
              <svg
                className={`w-[220%] max-w-none h-full relative -left-[15%] ${
                  shouldReduceMotion ? '' : isMiniPreview ? 'wave-mini-deep' : 'wave-deep'
                }`}
                viewBox="0 0 2880 700"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id={isMiniPreview ? 'waveGradDeepMini' : 'waveGradDeep'} x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="var(--accent)" stopOpacity={Math.min(1, (isRunning ? 0.32 : 0.22) * stateOpacity)} />
                    <stop offset="50%" stopColor="var(--highlight)" stopOpacity={Math.min(1, (isRunning ? 0.24 : 0.16) * stateOpacity)} />
                    <stop offset="100%" stopColor="var(--accent)" stopOpacity={Math.min(1, (isRunning ? 0.32 : 0.22) * stateOpacity)} />
                  </linearGradient>
                </defs>
                <path
                  d="M0,340 C140,305 220,270 360,270 C620,270 820,410 1080,410 C1340,410 1540,270 1800,270 C2060,270 2260,410 2520,410 C2660,410 2740,375 2880,340 L2880,700 L0,700 Z"
                  fill={`url(#${isMiniPreview ? 'waveGradDeepMini' : 'waveGradDeep'})`}
                />
                <path
                  d="M0,340 C140,305 220,270 360,270 C620,270 820,410 1080,410 C1340,410 1540,270 1800,270 C2060,270 2260,410 2520,410 C2660,410 2740,375 2880,340"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth={isMiniPreview ? 1.5 : 2.5}
                  strokeOpacity={Math.min(1, (isRunning ? 0.70 : 0.48) * stateOpacity)}
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Layer 2: Mid Liquid Silk Stratum (11.5s cycle) */}
            <div className="absolute bottom-0 left-0 w-full h-[90%] overflow-hidden">
              <svg
                className={`w-[220%] max-w-none h-full relative -left-[20%] ${
                  shouldReduceMotion ? '' : isMiniPreview ? 'wave-mini-mid' : 'wave-mid'
                }`}
                viewBox="0 0 2880 700"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id={isMiniPreview ? 'waveGradMidMini' : 'waveGradMid'} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="var(--highlight)" stopOpacity={Math.min(1, (isRunning ? 0.32 : 0.22) * stateOpacity)} />
                    <stop offset="50%" stopColor="var(--accent)" stopOpacity={Math.min(1, (isRunning ? 0.26 : 0.18) * stateOpacity)} />
                    <stop offset="100%" stopColor="var(--highlight)" stopOpacity={Math.min(1, (isRunning ? 0.30 : 0.20) * stateOpacity)} />
                  </linearGradient>
                </defs>
                <path
                  d="M0,260 C140,290 220,325 360,325 C620,325 820,195 1080,195 C1340,195 1540,325 1800,325 C2060,325 2260,195 2520,195 C2660,195 2740,230 2880,260 L2880,700 L0,700 Z"
                  fill={`url(#${isMiniPreview ? 'waveGradMidMini' : 'waveGradMid'})`}
                />
                <path
                  d="M0,260 C140,290 220,325 360,325 C620,325 820,195 1080,195 C1340,195 1540,325 1800,325 C2060,325 2260,195 2520,195 C2660,195 2740,230 2880,260"
                  fill="none"
                  stroke="var(--highlight)"
                  strokeWidth={isMiniPreview ? 1.5 : 2.5}
                  strokeOpacity={Math.min(1, (isRunning ? 0.72 : 0.52) * stateOpacity)}
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Layer 3: Foreground Luminous Crest (8.5s cycle) */}
            <div className="absolute bottom-0 left-0 w-full h-[78%] overflow-hidden">
              <svg
                className={`w-[220%] max-w-none h-full relative -left-[10%] ${
                  shouldReduceMotion ? '' : isMiniPreview ? 'wave-mini-fore' : 'wave-fore'
                }`}
                viewBox="0 0 2880 700"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id={isMiniPreview ? 'waveGradForeMini' : 'waveGradFore'} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="var(--accent)" stopOpacity={Math.min(1, (isRunning ? 0.44 : 0.32) * stateOpacity)} />
                    <stop offset="50%" stopColor="var(--accent)" stopOpacity={Math.min(1, (isRunning ? 0.52 : 0.38) * stateOpacity)} />
                    <stop offset="100%" stopColor="var(--highlight)" stopOpacity={Math.min(1, (isRunning ? 0.40 : 0.28) * stateOpacity)} />
                  </linearGradient>
                </defs>
                <path
                  d="M0,175 C90,155 150,130 240,130 C410,130 550,220 720,220 C890,220 1030,130 1200,130 C1370,130 1510,220 1680,220 C1850,220 1990,130 2160,130 C2330,130 2470,220 2640,220 C2730,220 2790,195 2880,175 L2880,700 L0,700 Z"
                  fill={`url(#${isMiniPreview ? 'waveGradForeMini' : 'waveGradFore'})`}
                />
                <path
                  d="M0,175 C90,155 150,130 240,130 C410,130 550,220 720,220 C890,220 1030,130 1200,130 C1370,130 1510,220 1680,220 C1850,220 1990,130 2160,130 C2330,130 2470,220 2640,220 C2730,220 2790,195 2880,175"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth={isMiniPreview ? 2.0 : 3.2}
                  strokeOpacity={Math.min(1, (isRunning ? 0.95 : 0.75) * stateOpacity)}
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </>
      )}

      {/* ══════════════════════════════════════════════════════════════════
          STYLE 2: Luminous Rings (Improved: Non-Clashing Concentric Halos Framing Timer)
          ══════════════════════════════════════════════════════════════════ */}
      {style === 'breathing-rings' && (
        <div className="absolute inset-0 overflow-hidden flex items-center justify-center pointer-events-none">
          {/* Subtle Deep Ambient Glow Backdrop (Well diffused, non-distracting) */}
          <div
            className="absolute rounded-full pointer-events-none"
            style={{
              width: isMiniPreview ? '65px' : '480px',
              height: isMiniPreview ? '65px' : '480px',
              top: '50%',
              left: '50%',
              background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)',
              animation: shouldReduceMotion ? undefined : `luminousHaloVeil ${8 * speedScale}s ease-in-out infinite alternate`,
              opacity: (isRunning ? 0.35 : 0.22) * stateOpacity,
              filter: isMiniPreview ? 'blur(10px)' : 'blur(60px)',
            }}
          />

          {/* Halo Ring 1: Framing outside timer perimeter (Zero intersection with timer digits) */}
          <div
            className="absolute rounded-full border border-[var(--accent)]"
            style={{
              width: isMiniPreview ? '46px' : '580px',
              height: isMiniPreview ? '46px' : '580px',
              top: '50%',
              left: '50%',
              animation: shouldReduceMotion
                ? undefined
                : `luminousAuraBreathe1 ${7 * speedScale}s ease-in-out infinite alternate`,
              boxShadow: isMiniPreview ? '0 0 6px var(--accent-glow)' : '0 0 28px var(--accent-glow)',
              opacity: (isRunning ? 0.65 : 0.42) * stateOpacity,
              transition: 'box-shadow 0.8s ease, opacity 0.8s ease',
            }}
          />

          {/* Halo Ring 2: Spacious mid-orbital halo */}
          <div
            className="absolute rounded-full border border-[var(--highlight)]"
            style={{
              width: isMiniPreview ? '70px' : '820px',
              height: isMiniPreview ? '70px' : '820px',
              top: '50%',
              left: '50%',
              animation: shouldReduceMotion
                ? undefined
                : `luminousAuraBreathe2 ${9 * speedScale}s ease-in-out infinite alternate`,
              boxShadow: isMiniPreview ? '0 0 8px var(--highlight-glow)' : '0 0 35px var(--highlight-glow)',
              opacity: (isRunning ? 0.55 : 0.35) * stateOpacity,
              transition: 'box-shadow 0.8s ease, opacity 0.8s ease',
            }}
          />

          {/* Halo Ring 3: Deep outer meditative perimeter */}
          <div
            className="absolute rounded-full border border-dashed border-[var(--accent)]"
            style={{
              width: isMiniPreview ? '96px' : '1080px',
              height: isMiniPreview ? '96px' : '1080px',
              top: '50%',
              left: '50%',
              animation: shouldReduceMotion
                ? undefined
                : `luminousAuraBreathe3 ${11 * speedScale}s ease-in-out infinite alternate`,
              boxShadow: isMiniPreview ? '0 0 10px var(--accent-glow)' : '0 0 45px var(--accent-glow)',
              opacity: (isRunning ? 0.45 : 0.25) * stateOpacity,
              transition: 'box-shadow 0.8s ease, opacity 0.8s ease',
            }}
          />
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════
          STYLE 3: Northern Aurora (Actively Flowing Chromatic Curtains)
          ══════════════════════════════════════════════════════════════════ */}
      {style === 'aurora' && (
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ opacity: (isRunning ? 0.9 : 0.7) * stateOpacity }}
        >
          {/* Aurora Ribbon 1 */}
          <div
            className="absolute -top-[15%] -left-[20%] w-[140%] h-[85%]"
            style={{
              background: `radial-gradient(ellipse at 35% 25%, var(--accent) 0%, transparent 65%),
                           linear-gradient(135deg, var(--accent) 0%, transparent 70%)`,
              animation: shouldReduceMotion
                ? undefined
                : `auroraFlow1 ${5.5 * speedScale}s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite alternate`,
              filter: isMiniPreview ? 'blur(25px)' : 'blur(85px)',
              opacity: 0.75,
            }}
          />

          {/* Aurora Ribbon 2 */}
          <div
            className="absolute top-[10%] -right-[20%] w-[140%] h-[80%]"
            style={{
              background: `radial-gradient(ellipse at 65% 35%, var(--highlight) 0%, transparent 60%),
                           linear-gradient(225deg, var(--accent) 0%, transparent 65%)`,
              animation: shouldReduceMotion
                ? undefined
                : `auroraFlow2 ${6.5 * speedScale}s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite alternate`,
              filter: isMiniPreview ? 'blur(28px)' : 'blur(90px)',
              opacity: 0.7,
            }}
          />
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════
          STYLE 4: Celestial Constellations (Live Dynamic Canvas with Real-Time Drifting Stars)
          ══════════════════════════════════════════════════════════════════ */}
      {style === 'constellations' && (
        <ConstellationCanvas
          isRunning={isRunning}
          intensityMultiplier={intensityMultiplier}
          isMini={isMiniPreview}
        />
      )}

      {/* ══════════════════════════════════════════════════════════════════
          STYLE 5: Zen Horizon Grid (Continuous Perspective Horizon with Zero Cut-offs)
          ══════════════════════════════════════════════════════════════════ */}
      {style === 'zen-lines' && (
        <ZenHorizonCanvas
          isRunning={isRunning}
          intensityMultiplier={intensityMultiplier}
          speedScale={speedScale}
          isMini={isMiniPreview}
          reducedMotion={Boolean(shouldReduceMotion)}
        />
      )}

      {/* Universal Complementary Soft Radial Backlights */}
      {!isMiniPreview && (
        <>
          <div
            className="absolute top-1/4 -left-28 w-[750px] h-[750px] rounded-full blur-[180px] pointer-events-none"
            style={{
              background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)',
              opacity: Math.min(0.35, (isRunning ? 0.25 : 0.16) * stateOpacity),
              transition: 'opacity 0.8s ease',
            }}
          />
          <div
            className="absolute bottom-1/4 -right-20 w-[700px] h-[700px] rounded-full blur-[170px] pointer-events-none"
            style={{
              background: 'radial-gradient(circle, var(--highlight) 0%, transparent 70%)',
              opacity: Math.min(0.35, (isRunning ? 0.22 : 0.16) * stateOpacity),
              transition: 'opacity 0.8s ease',
            }}
          />
        </>
      )}
    </div>
  );
};
