export const Colors = {
  primary: '#0B5D6B',       // azul-verdoso Atlántico
  primaryLight: '#12808F',
  primaryLighter: '#4FB6BE',
  accent: '#E9A23B',        // arena/dorado de playa
  accentLight: '#F3C177',
  background: '#F5F9FA',
  surface: '#FFFFFF',
  surfaceSecondary: '#EAF2F3',
  text: '#12262A',
  textSecondary: '#5C6E71',
  textMuted: '#93A3A5',
  border: '#DCE7E8',
  success: '#2D8A5B',
  error: '#C62828',
  warning: '#E9A23B',
  white: '#FFFFFF',
  black: '#000000',
  overlay: 'rgba(0,0,0,0.5)',
};

export const FlagColors: Record<string, string> = {
  verde: '#2D8A5B',
  amarilla: '#E9A23B',
  roja: '#C62828',
};

export const Typography = {
  h1: { fontSize: 28, fontWeight: '700' as const, lineHeight: 36 },
  h2: { fontSize: 22, fontWeight: '700' as const, lineHeight: 30 },
  h3: { fontSize: 18, fontWeight: '600' as const, lineHeight: 26 },
  h4: { fontSize: 16, fontWeight: '600' as const, lineHeight: 22 },
  body: { fontSize: 15, fontWeight: '400' as const, lineHeight: 22 },
  bodySmall: { fontSize: 13, fontWeight: '400' as const, lineHeight: 20 },
  caption: { fontSize: 11, fontWeight: '400' as const, lineHeight: 16 },
  button: { fontSize: 15, fontWeight: '600' as const, lineHeight: 20 },
};

export const Spacing = {
  xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48,
};

export const BorderRadius = {
  sm: 6, md: 12, lg: 16, xl: 24, full: 999,
};

export const Shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
  },
};
