export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 40,
} as const;

export const radii = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  pill: 999,
} as const;

export const fontSize = {
  tiny: 11,
  caption: 13,
  body: 15,
  bodyLarge: 16,
  h3: 18,
  h2: 20,
  h1: 24,
  display: 32,
} as const;

export const fontWeight = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const;

export const lightPalette = {
  background: '#FFFFFF',
  surface: '#FFFFFF',
  surfaceElevated: '#F7F7F9',
  surfaceSunken: '#F1F1F4',
  border: '#ECECEF',
  borderStrong: '#DEDEE3',
  textPrimary: '#14141A',
  textSecondary: '#6B6B76',
  textTertiary: '#9B9BA6',
  textInverse: '#FFFFFF',
  primary: '#FF5A36',
  primaryDark: '#E14A28',
  primarySoft: '#FFEAE3',
  onPrimary: '#FFFFFF',
  success: '#2FB380',
  successSoft: '#E3F6EE',
  warning: '#F5A623',
  warningSoft: '#FEF3DD',
  info: '#3B82F6',
  infoSoft: '#E7F0FE',
  danger: '#E5484D',
  dangerSoft: '#FDE8E8',
  overlay: 'rgba(20, 20, 26, 0.5)',
  skeletonBase: '#ECECEF',
  skeletonHighlight: '#F8F8FA',
};

export const darkPalette = {
  background: '#0F0F13',
  surface: '#1A1A20',
  surfaceElevated: '#212128',
  surfaceSunken: '#0B0B0E',
  border: '#2C2C34',
  borderStrong: '#38383F',
  textPrimary: '#F5F5F7',
  textSecondary: '#A3A3AE',
  textTertiary: '#6E6E78',
  textInverse: '#14141A',
  primary: '#FF6B48',
  primaryDark: '#FF5A36',
  primarySoft: '#3A241D',
  onPrimary: '#14141A',
  success: '#34D399',
  successSoft: '#153429',
  warning: '#FBBF24',
  warningSoft: '#3A2E0E',
  info: '#60A5FA',
  infoSoft: '#122A47',
  danger: '#F87171',
  dangerSoft: '#3B1818',
  overlay: 'rgba(0, 0, 0, 0.6)',
  skeletonBase: '#26262E',
  skeletonHighlight: '#302F38',
};

export type Palette = typeof lightPalette;

export const shadow = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.14,
    shadowRadius: 20,
    elevation: 10,
  },
} as const;
