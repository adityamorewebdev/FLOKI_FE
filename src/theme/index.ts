export { palette, colors, COLORS } from './colors';
export { premiumColors, premiumButtons } from './premiumTheme';
export { fontSize, fontWeight, lineHeight, letterSpacing } from './typography';
export { spacing, radii } from './spacing';
export { shadows } from './shadows';

import { palette, colors } from './colors';
import { fontSize, fontWeight, lineHeight, letterSpacing } from './typography';
import { spacing, radii } from './spacing';
import { shadows } from './shadows';

export const theme = {
  palette,
  colors,
  fontSize,
  fontWeight,
  lineHeight,
  letterSpacing,
  spacing,
  radii,
  shadows,
} as const;

export type Theme = typeof theme;
