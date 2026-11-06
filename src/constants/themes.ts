import { Theme, CustomThemeColors } from '../types';

export const DEFAULT_CUSTOM_COLORS: CustomThemeColors = {
  bgPrimary: '#0e1117',
  bgCard: '#161b24',
  accent: '#38bdf8',
  highlight: '#818cf8',
  textMain: '#f8fafc',
  textMuted: '#94a3b8',
};

export interface StarterPalette {
  id: string;
  name: string;
  description: string;
  colors: CustomThemeColors;
}

export const CUSTOM_STARTER_PALETTES: StarterPalette[] = [
  {
    id: 'nordic-frost',
    name: 'Nordic Frost',
    description: 'Arctic navy with icy cerulean accent',
    colors: {
      bgPrimary: '#0b1320',
      bgCard: '#142236',
      accent: '#38bdf8',
      highlight: '#818cf8',
      textMain: '#f8fafc',
      textMuted: '#94a3b8',
    },
  },
  {
    id: 'emerald-grove',
    name: 'Emerald Grove',
    description: 'Deep rainforest & luminous jade',
    colors: {
      bgPrimary: '#081c15',
      bgCard: '#102e23',
      accent: '#10b981',
      highlight: '#34d399',
      textMain: '#ecfdf5',
      textMuted: '#6ee7b7',
    },
  },
  {
    id: 'amethyst-twilight',
    name: 'Amethyst Twilight',
    description: 'Deep plum violet & electric orchid',
    colors: {
      bgPrimary: '#13091f',
      bgCard: '#221236',
      accent: '#a855f7',
      highlight: '#ec4899',
      textMain: '#faf5ff',
      textMuted: '#c084fc',
    },
  },
  {
    id: 'sunset-terracotta',
    name: 'Sunset Terracotta',
    description: 'Warm espresso & sunlit apricot',
    colors: {
      bgPrimary: '#180e0a',
      bgCard: '#2b1912',
      accent: '#f97316',
      highlight: '#fb923c',
      textMain: '#fff7ed',
      textMuted: '#fdba74',
    },
  },
  {
    id: 'crimson-rose',
    name: 'Crimson Rose',
    description: 'Velvet noir & radiant rose quartz',
    colors: {
      bgPrimary: '#18090f',
      bgCard: '#2e111c',
      accent: '#f43f5e',
      highlight: '#fb7185',
      textMain: '#fff1f2',
      textMuted: '#fda4af',
    },
  },
  {
    id: 'tokyo-cyber',
    name: 'Tokyo Cyber',
    description: 'Midnight obsidian & neon cyan',
    colors: {
      bgPrimary: '#090d16',
      bgCard: '#121828',
      accent: '#06b6d4',
      highlight: '#f43f5e',
      textMain: '#f0f9ff',
      textMuted: '#94a3b8',
    },
  },
  {
    id: 'minimal-slate',
    name: 'Minimal Slate',
    description: 'Monochrome charcoal & silver steel',
    colors: {
      bgPrimary: '#111215',
      bgCard: '#1c1e24',
      accent: '#94a3b8',
      highlight: '#cbd5e1',
      textMain: '#f8fafc',
      textMuted: '#64748b',
    },
  },
  {
    id: 'paper-sand-light',
    name: 'Paper Linen (Light)',
    description: 'Warm cream canvas & sage tea',
    colors: {
      bgPrimary: '#f5f4ef',
      bgCard: '#eae8e0',
      accent: '#447d63',
      highlight: '#6b9e83',
      textMain: '#1c1c1b',
      textMuted: '#64635e',
    },
  },
];

export const THEMES: Theme[] = [
  {
    id: 'default',
    name: 'Dark Studio',
    tagline: 'Deep slate & muted sage green',
    colors: {
      bgPrimary: '#111112',
      bgCard: '#1f1f22',
      accent: '#6EAB8E',
      highlight: '#6EAB8E',
      textMain: '#F2F2EF',
      textMuted: '#9A9A9A',
    },
  },
  {
    id: 'cosmic',
    name: 'Cosmic Night',
    tagline: 'Deep indigo & muted periwinkle',
    colors: {
      bgPrimary: '#0d0b18',
      bgCard: '#1a1828',
      accent: '#7B9BC7',
      highlight: '#A07BB5',
      textMain: '#E8E6F0',
      textMuted: '#9890b0',
    },
  },
  {
    id: 'matcha',
    name: 'Forest Zen',
    tagline: 'Earthy pine & warm amber',
    colors: {
      bgPrimary: '#0e1510',
      bgCard: '#1a241c',
      accent: '#7FAF88',
      highlight: '#C49A6C',
      textMain: '#E8F0E9',
      textMuted: '#96A898',
    },
  },
  {
    id: 'sunset',
    name: 'Dusk Horizon',
    tagline: 'Twilight plum & soft terracotta',
    colors: {
      bgPrimary: '#180d1a',
      bgCard: '#281630',
      accent: '#C49AB0',
      highlight: '#D4836C',
      textMain: '#F0E8EC',
      textMuted: '#A09098',
    },
  },
  {
    id: 'ocean',
    name: 'Deep Pacific',
    tagline: 'Nordic slate & soft marine blue',
    colors: {
      bgPrimary: '#091620',
      bgCard: '#142432',
      accent: '#5B9BAF',
      highlight: '#C4A650',
      textMain: '#E0EDF0',
      textMuted: '#8AAAB8',
    },
  },
  {
    id: 'cyber',
    name: 'Graphite Mono',
    tagline: 'Dark carbon & desaturated teal',
    colors: {
      bgPrimary: '#0c0b14',
      bgCard: '#18162a',
      accent: '#5D8FB0',
      highlight: '#A05068',
      textMain: '#E0E8F0',
      textMuted: '#8898B0',
    },
  },
  {
    id: 'latte',
    name: 'Warm Sandstone',
    tagline: 'Roasted espresso & warm linen',
    colors: {
      bgPrimary: '#1a1612',
      bgCard: '#2a2420',
      accent: '#B09070',
      highlight: '#C4785C',
      textMain: '#F0EAE0',
      textMuted: '#A09080',
    },
  },
];
