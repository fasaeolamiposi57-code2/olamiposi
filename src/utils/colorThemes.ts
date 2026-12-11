export interface PageColorTheme {
  id: string;
  name: string;
  bgHex: string;
  accentHex: string;
  swatchHex: string;
}

export const PAGE_THEMES: PageColorTheme[] = [
  {
    id: 'obsidian',
    name: 'Obsidian Gold',
    bgHex: '#09090B',
    accentHex: '#F59E0B',
    swatchHex: '#18181B',
  },
  {
    id: 'midnight',
    name: 'Midnight Blue',
    bgHex: '#07142B',
    accentHex: '#38BDF8',
    swatchHex: '#102B5C',
  },
  {
    id: 'emerald',
    name: 'Emerald Forest',
    bgHex: '#061D15',
    accentHex: '#34D399',
    swatchHex: '#0D3F2E',
  },
  {
    id: 'violet',
    name: 'Royal Violet',
    bgHex: '#150B2E',
    accentHex: '#A78BFA',
    swatchHex: '#2E1863',
  },
  {
    id: 'crimson',
    name: 'Crimson Rose',
    bgHex: '#240812',
    accentHex: '#FB7185',
    swatchHex: '#521229',
  },
  {
    id: 'ivory',
    name: 'Warm Ivory',
    bgHex: '#F6F4EE',
    accentHex: '#D97706',
    swatchHex: '#EBE6D8',
  },
  {
    id: 'skymist',
    name: 'Sky Mist',
    bgHex: '#E8F2FF',
    accentHex: '#2563EB',
    swatchHex: '#C7DFFF',
  },
  {
    id: 'sage',
    name: 'Sage Breeze',
    bgHex: '#E9F7EF',
    accentHex: '#059669',
    swatchHex: '#C5ECD6',
  },
];

export const DEFAULT_PAGE_BG_HEX = PAGE_THEMES[0].bgHex;
export const DEFAULT_ACCENT_HEX = PAGE_THEMES[0].accentHex;

function clampByte(value: number): number {
  return Math.max(0, Math.min(255, Math.round(value)));
}

export function hexToRgb(hex: string): [number, number, number] {
  const cleaned = hex.replace('#', '').trim();
  const full =
    cleaned.length === 3
      ? cleaned
          .split('')
          .map((c) => c + c)
          .join('')
      : cleaned;
  const num = Number.parseInt(full, 16);
  if (Number.isNaN(num)) return [9, 9, 11];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function rgbToHex(r: number, g: number, b: number): string {
  return (
    '#' +
    [r, g, b]
      .map((v) => clampByte(v).toString(16).padStart(2, '0'))
      .join('')
  );
}

export function mixHex(hexA: string, hexB: string, weightB: number): string {
  const [r1, g1, b1] = hexToRgb(hexA);
  const [r2, g2, b2] = hexToRgb(hexB);
  const w = Math.max(0, Math.min(1, weightB));
  return rgbToHex(
    r1 * (1 - w) + r2 * w,
    g1 * (1 - w) + g2 * w,
    b1 * (1 - w) + b2 * w
  );
}

export function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((channel) => {
    const s = channel / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function getSaturation(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => v / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  if (max === min) return 0;
  const l = (max + min) / 2;
  return l > 0.5 ? (max - min) / (2 - max - min) : (max - min) / (max + min);
}

export function hexToRgba(hex: string, alpha: number): string {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function isDarkBackground(bgHex: string): boolean {
  return relativeLuminance(bgHex) <= 0.179;
}

export function buildAccentPalette(baseHex: string) {
  const normalized = /^#[0-9a-fA-F]{6}$/.test(baseHex)
    ? baseHex
    : DEFAULT_ACCENT_HEX;

  const tone300 = mixHex(normalized, '#FFFFFF', 0.42);
  const tone400 = mixHex(normalized, '#FFFFFF', 0.22);
  const tone500 = normalized;
  const tone600 = mixHex(normalized, '#09090B', 0.16);
  const tone700 = mixHex(normalized, '#09090B', 0.34);

  const lum = relativeLuminance(tone500);
  const ink = lum > 0.25 ? '#09090B' : '#FFFFFF';

  return {
    tone300,
    tone400,
    tone500,
    tone600,
    tone700,
    ink,
  };
}

export function resolveThemeColors(
  bgHex: string,
  explicitAccentHex?: string | null
) {
  const safeBg = /^#[0-9a-fA-F]{6}$/.test(bgHex)
    ? bgHex
    : DEFAULT_PAGE_BG_HEX;

  const matchedPreset = PAGE_THEMES.find(
    (t) => t.bgHex.toLowerCase() === safeBg.toLowerCase()
  );

  const isDark = isDarkBackground(safeBg);
  const saturation = getSaturation(safeBg);

  // Derive a complementary luminous accent if user chose a custom page color
  let accentHex = explicitAccentHex || matchedPreset?.accentHex;
  if (!accentHex) {
    if (saturation < 0.12) {
      accentHex = isDark ? '#F59E0B' : '#D97706';
    } else if (isDark) {
      accentHex = mixHex(safeBg, '#FFFFFF', 0.56);
    } else {
      accentHex = mixHex(safeBg, '#09090B', 0.48);
    }
  }

  const accent = buildAccentPalette(accentHex);

  if (isDark) {
    const pageBg = safeBg;
    const pageBgAlt = mixHex(safeBg, '#FFFFFF', 0.04);
    const pageSurface = mixHex(safeBg, '#FFFFFF', 0.08);
    const pageSurfaceGlass = hexToRgba(pageSurface, 0.86);
    const pageWindowGlass = hexToRgba(safeBg, 0.52);

    const zinc = {
      50: mixHex(safeBg, '#FFFFFF', 0.97),
      100: mixHex(safeBg, '#FFFFFF', 0.93),
      200: mixHex(safeBg, '#FFFFFF', 0.86),
      300: mixHex(safeBg, '#FFFFFF', 0.78),
      400: mixHex(safeBg, '#FFFFFF', 0.66),
      500: mixHex(safeBg, '#FFFFFF', 0.50),
      600: mixHex(safeBg, '#FFFFFF', 0.36),
      700: mixHex(safeBg, '#FFFFFF', 0.25),
      800: mixHex(safeBg, '#FFFFFF', 0.16),
      900: mixHex(safeBg, '#FFFFFF', 0.08),
      950: mixHex(safeBg, '#000000', 0.18),
    };

    return {
      isDark,
      pageBg,
      pageBgAlt,
      pageSurface,
      pageSurfaceGlass,
      pageWindowGlass,
      accentHex,
      accent,
      zinc,
    };
  }

  // Light / bright page background
  const pageBg = safeBg;
  const pageBgAlt = mixHex(safeBg, '#09090B', 0.04);
  const pageSurface = mixHex(safeBg, '#FFFFFF', 0.62);
  const pageSurfaceGlass = hexToRgba(pageSurface, 0.9);
  const pageWindowGlass = hexToRgba(pageSurface, 0.58);

  const zinc = {
    50: mixHex(safeBg, '#FFFFFF', 0.72),
    100: mixHex(safeBg, '#09090B', 0.06),
    200: mixHex(safeBg, '#09090B', 0.13),
    300: mixHex(safeBg, '#09090B', 0.23),
    400: mixHex(safeBg, '#09090B', 0.36),
    500: mixHex(safeBg, '#09090B', 0.52),
    600: mixHex(safeBg, '#09090B', 0.68),
    700: mixHex(safeBg, '#09090B', 0.78),
    800: mixHex(safeBg, '#09090B', 0.86),
    900: mixHex(safeBg, '#09090B', 0.92),
    950: mixHex(safeBg, '#09090B', 0.96),
  };

  return {
    isDark,
    pageBg,
    pageBgAlt,
    pageSurface,
    pageSurfaceGlass,
    pageWindowGlass,
    accentHex,
    accent,
    zinc,
  };
}

export function applyFullPageTheme(
  bgHex: string,
  explicitAccentHex?: string | null
) {
  const resolved = resolveThemeColors(bgHex, explicitAccentHex);
  if (typeof document === 'undefined') return resolved;

  const root = document.documentElement;
  if (resolved.isDark) {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }

  root.style.setProperty('--page-bg', resolved.pageBg);
  root.style.setProperty('--page-bg-alt', resolved.pageBgAlt);
  root.style.setProperty('--page-surface', resolved.pageSurface);
  root.style.setProperty('--page-surface-glass', resolved.pageSurfaceGlass);
  root.style.setProperty('--page-window-glass', resolved.pageWindowGlass);

  root.style.setProperty('--accent-300', resolved.accent.tone300);
  root.style.setProperty('--accent-400', resolved.accent.tone400);
  root.style.setProperty('--accent-500', resolved.accent.tone500);
  root.style.setProperty('--accent-600', resolved.accent.tone600);
  root.style.setProperty('--accent-700', resolved.accent.tone700);
  root.style.setProperty('--accent-ink', resolved.accent.ink);

  root.style.setProperty('--theme-zinc-50', resolved.zinc[50]);
  root.style.setProperty('--theme-zinc-100', resolved.zinc[100]);
  root.style.setProperty('--theme-zinc-200', resolved.zinc[200]);
  root.style.setProperty('--theme-zinc-300', resolved.zinc[300]);
  root.style.setProperty('--theme-zinc-400', resolved.zinc[400]);
  root.style.setProperty('--theme-zinc-500', resolved.zinc[500]);
  root.style.setProperty('--theme-zinc-600', resolved.zinc[600]);
  root.style.setProperty('--theme-zinc-700', resolved.zinc[700]);
  root.style.setProperty('--theme-zinc-800', resolved.zinc[800]);
  root.style.setProperty('--theme-zinc-900', resolved.zinc[900]);
  root.style.setProperty('--theme-zinc-950', resolved.zinc[950]);

  return resolved;
}
