import { FontStyle } from '../types';

export interface FontOption {
  id: FontStyle;
  name: string;
  category: string;
  description: string;
  fontFamily: string;
  previewText: string;
}

export const FONTS: FontOption[] = [
  {
    id: 'inter',
    name: 'Inter',
    category: 'Clean Sans',
    description: 'Precision engineered for high legibility & calm focus',
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    previewText: 'Focus 25:00',
  },
  {
    id: 'jakarta',
    name: 'Plus Jakarta Sans',
    category: 'Geometric',
    description: 'Modern, crisp geometric sans with warm personality',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
    previewText: 'Design 25:00',
  },
  {
    id: 'outfit',
    name: 'Outfit',
    category: 'Contemporary',
    description: 'Delicate, balanced proportions tailored for clean digital screens',
    fontFamily: "'Outfit', 'Inter', sans-serif",
    previewText: 'Studio 25:00',
  },
  {
    id: 'jetbrains-mono',
    name: 'JetBrains Mono',
    category: 'Monospace',
    description: 'Developer grade monospaced type for technical deep work',
    fontFamily: "'JetBrains Mono', monospace",
    previewText: 'const time = 25:00;',
  },
  {
    id: 'dm-sans',
    name: 'DM Sans',
    category: 'Editorial',
    description: 'Geometric sans-serif with subtle humanist clarity',
    fontFamily: "'DM Sans', 'Inter', sans-serif",
    previewText: 'Cadence 25:00',
  },
  {
    id: 'space-grotesk',
    name: 'Space Grotesk',
    category: 'Neo-Grotesque',
    description: 'Distinctive tech styling inspired by deep space research',
    fontFamily: "'Space Grotesk', 'Inter', sans-serif",
    previewText: 'Orbit 25:00',
  },
  {
    id: 'lora',
    name: 'Lora',
    category: 'Literary Serif',
    description: 'Warm contemporary serif with calligraphy roots, great for long reading',
    fontFamily: "'Lora', Georgia, serif",
    previewText: 'Reflect 25:00',
  },
  {
    id: 'quicksand',
    name: 'Quicksand',
    category: 'Soft Rounded',
    description: 'Friendly rounded letterforms to reduce visual tension',
    fontFamily: "'Quicksand', 'Inter', sans-serif",
    previewText: 'Breathe 25:00',
  },
];

