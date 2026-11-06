import { ThemeId, CustomThemeColors } from '../types';

/**
 * Validate if a string is a valid 3, 6, or 8-digit hex color
 */
export function isValidHex(hex: string): boolean {
  return /^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6}|[A-Fa-f0-9]{8})$/.test(hex.trim());
}

/**
 * Convert Hex color string to rgba() format
 */
export function hexToRgba(hex: string, alpha: number): string {
  let cleanHex = hex.trim().replace('#', '');

  if (cleanHex.length === 3) {
    cleanHex = cleanHex
      .split('')
      .map((c) => c + c)
      .join('');
  }

  if (cleanHex.length < 6) {
    return `rgba(110, 171, 142, ${alpha})`;
  }

  const r = parseInt(cleanHex.substring(0, 2), 16) || 0;
  const g = parseInt(cleanHex.substring(2, 4), 16) || 0;
  const b = parseInt(cleanHex.substring(4, 6), 16) || 0;

  return `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, alpha))})`;
}

/**
 * Determine if a hex color is light or dark (YIQ formula)
 */
export function isLightColor(hex: string): boolean {
  let cleanHex = hex.trim().replace('#', '');
  if (cleanHex.length === 3) {
    cleanHex = cleanHex
      .split('')
      .map((c) => c + c)
      .join('');
  }
  if (cleanHex.length < 6) return false;

  const r = parseInt(cleanHex.substring(0, 2), 16) || 0;
  const g = parseInt(cleanHex.substring(2, 4), 16) || 0;
  const b = parseInt(cleanHex.substring(4, 6), 16) || 0;

  const yiq = (r * 299 + g * 587 + b * 114) / 1000;
  return yiq >= 135;
}

/**
 * Adjust brightness of a hex color by a given percentage
 * Positive percent = lighter, Negative percent = darker
 */
export function adjustBrightness(hex: string, percent: number): string {
  let cleanHex = hex.trim().replace('#', '');
  if (cleanHex.length === 3) {
    cleanHex = cleanHex
      .split('')
      .map((c) => c + c)
      .join('');
  }
  if (cleanHex.length < 6) return hex;

  const num = parseInt(cleanHex, 16);
  if (isNaN(num)) return hex;

  let r = (num >> 16) + Math.round(255 * (percent / 100));
  let g = ((num >> 8) & 0x00ff) + Math.round(255 * (percent / 100));
  let b = (num & 0x0000ff) + Math.round(255 * (percent / 100));

  r = Math.min(255, Math.max(0, r));
  g = Math.min(255, Math.max(0, g));
  b = Math.min(255, Math.max(0, b));

  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

const THEME_CSS_VARIABLES = [
  '--bg-primary',
  '--bg-window',
  '--bg-sidebar',
  '--bg-card',
  '--bg-card-subtle',
  '--accent',
  '--accent-subtle',
  '--accent-glow',
  '--highlight',
  '--highlight-hover',
  '--highlight-glow',
  '--text-main',
  '--text-muted',
  '--text-subtle',
  '--border-subtle',
  '--border-highlight',
];

/**
 * Applies custom theme CSS variables or clears inline overrides for curated themes
 */
export function applyThemeVariables(
  themeId: ThemeId,
  customColors?: CustomThemeColors
): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;

  if (themeId === 'custom' && customColors) {
    const isLight = isLightColor(customColors.bgPrimary);

    root.setAttribute('data-theme', 'custom');

    // Canvas & Windows
    root.style.setProperty('--bg-primary', customColors.bgPrimary);
    root.style.setProperty(
      '--bg-window',
      adjustBrightness(customColors.bgPrimary, isLight ? -3 : 4)
    );
    root.style.setProperty(
      '--bg-sidebar',
      adjustBrightness(customColors.bgPrimary, isLight ? -5 : -3)
    );

    // Cards & Surfaces
    root.style.setProperty('--bg-card', customColors.bgCard);
    root.style.setProperty(
      '--bg-card-subtle',
      adjustBrightness(customColors.bgCard, isLight ? -4 : 6)
    );

    // Accents & Glows
    root.style.setProperty('--accent', customColors.accent);
    root.style.setProperty(
      '--accent-subtle',
      hexToRgba(customColors.accent, isLight ? 0.14 : 0.12)
    );
    root.style.setProperty(
      '--accent-glow',
      hexToRgba(customColors.accent, isLight ? 0.2 : 0.25)
    );

    // Highlights
    root.style.setProperty('--highlight', customColors.highlight);
    root.style.setProperty(
      '--highlight-hover',
      adjustBrightness(customColors.highlight, isLight ? -8 : 12)
    );
    root.style.setProperty(
      '--highlight-glow',
      hexToRgba(customColors.highlight, isLight ? 0.2 : 0.25)
    );

    // Typography
    root.style.setProperty('--text-main', customColors.textMain);
    root.style.setProperty('--text-muted', customColors.textMuted);
    root.style.setProperty(
      '--text-subtle',
      hexToRgba(customColors.textMuted, 0.7)
    );

    // Borders
    root.style.setProperty(
      '--border-subtle',
      isLight ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.08)'
    );
    root.style.setProperty(
      '--border-highlight',
      hexToRgba(customColors.accent, 0.35)
    );
  } else {
    // Preset Theme: Set the data-theme attribute and clear all inline overrides
    root.setAttribute('data-theme', themeId);
    THEME_CSS_VARIABLES.forEach((cssVar) => root.style.removeProperty(cssVar));
  }
}

