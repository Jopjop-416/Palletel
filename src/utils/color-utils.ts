import { argbFromHex, hexFromArgb, themeFromSourceColor, Scheme, CorePalette } from '@material/material-color-utilities';
import tinycolor from 'tinycolor2';
import { MaterialPalette, ColorVisionMode } from '../types';

export function getAppTheme(sourceHex: string, isDark: boolean): MaterialPalette {
  const argb = argbFromHex(sourceHex);
  const theme = themeFromSourceColor(argb);
  
  const scheme = isDark ? theme.schemes.dark : theme.schemes.light;
  const t = scheme.toJSON();
  
  return {
    primary: hexFromArgb(t.primary),
    onPrimary: hexFromArgb(t.onPrimary),
    primaryContainer: hexFromArgb(t.primaryContainer),
    onPrimaryContainer: hexFromArgb(t.onPrimaryContainer),
    secondary: hexFromArgb(t.secondary),
    onSecondary: hexFromArgb(t.onSecondary),
    secondaryContainer: hexFromArgb(t.secondaryContainer),
    onSecondaryContainer: hexFromArgb(t.onSecondaryContainer),
    tertiary: hexFromArgb(t.tertiary),
    onTertiary: hexFromArgb(t.onTertiary),
    tertiaryContainer: hexFromArgb(t.tertiaryContainer),
    onTertiaryContainer: hexFromArgb(t.onTertiaryContainer),
    error: hexFromArgb(t.error),
    onError: hexFromArgb(t.onError),
    errorContainer: hexFromArgb(t.errorContainer),
    onErrorContainer: hexFromArgb(t.onErrorContainer),
    background: hexFromArgb(t.background),
    onBackground: hexFromArgb(t.onBackground),
    surface: hexFromArgb(t.surface),
    onSurface: hexFromArgb(t.onSurface),
    surfaceVariant: hexFromArgb(t.surfaceVariant),
    onSurfaceVariant: hexFromArgb(t.onSurfaceVariant),
    outline: hexFromArgb(t.outline),
    outlineVariant: hexFromArgb(t.outlineVariant),
  };
}

const matrices = {
  normal: [
    1, 0, 0,
    0, 1, 0,
    0, 0, 1
  ],
  protanopia: [
    0.56667, 0.43333, 0,
    0.55833, 0.44167, 0,
    0, 0.24167, 0.75833
  ],
  deuteranopia: [
    0.625, 0.375, 0,
    0.7,   0.3,   0,
    0,     0.3,   0.7
  ],
  tritanopia: [
    0.95, 0.05,  0,
    0,    0.433, 0.567,
    0,    0.475, 0.525
  ],
  achromatopsia: [
    0.299, 0.587, 0.114,
    0.299, 0.587, 0.114,
    0.299, 0.587, 0.114
  ]
};

export function simulateColorBlindness(hex: string, mode: ColorVisionMode): string {
  if (mode === 'normal') return hex;
  const color = tinycolor(hex);
  const { r, g, b } = color.toRgb();
  const matrix = matrices[mode];
  
  const newR = Math.min(255, Math.max(0, r * matrix[0] + g * matrix[1] + b * matrix[2]));
  const newG = Math.min(255, Math.max(0, r * matrix[3] + g * matrix[4] + b * matrix[5]));
  const newB = Math.min(255, Math.max(0, r * matrix[6] + g * matrix[7] + b * matrix[8]));
  
  return tinycolor({ r: newR, g: newG, b: newB }).toHexString();
}

export function simulatePaletteSequence(palette: MaterialPalette, mode: ColorVisionMode): MaterialPalette {
  if (mode === 'normal') return palette;
  const newPalette: any = {};
  for (const [key, value] of Object.entries(palette)) {
    newPalette[key] = simulateColorBlindness(value, mode);
  }
  return newPalette as MaterialPalette;
}

export function getContrastRatio(hex1: string, hex2: string): number {
  return tinycolor.readability(hex1, hex2);
}

export function checkWCAG(hex1: string, hex2: string) {
  const ratio = getContrastRatio(hex1, hex2);
  return {
    ratio,
    aa: {
      normal: ratio >= 4.5,
      large: ratio >= 3.0
    },
    aaa: {
      normal: ratio >= 7.0,
      large: ratio >= 4.5
    }
  };
}

export function getLuminanceScore(palette: MaterialPalette): number {
  const contrasts = [
    getContrastRatio(palette.primary, palette.onPrimary),
    getContrastRatio(palette.secondary, palette.onSecondary),
    getContrastRatio(palette.tertiary, palette.onTertiary),
    getContrastRatio(palette.background, palette.onBackground),
    getContrastRatio(palette.surface, palette.onSurface)
  ];
  const passing = contrasts.filter(c => c >= 4.5).length;
  return Math.round((passing / contrasts.length) * 100);
}
