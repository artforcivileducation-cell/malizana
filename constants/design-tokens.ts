// Design System Tokens for Treeps App
export const Colors = {
  primary: {
    main: '#0B3D2E', // Safari Green
    light: '#1A5C44',
    dark: '#083020',
  },
  accent: {
    main: '#FF6F61', // Coral Sunset
    light: '#FF8A7C',
    dark: '#E55A4D',
  },
  neutral: {
    background: '#F4F1EB', // Sand
    surface: '#FFFFFF',
    text: {
      primary: '#111213', // Charcoal
      secondary: '#6B7280', // Slate
      muted: '#9CA3AF',
    },
  },
  semantic: {
    danger: '#D9534F', // Brick
    success: '#10B981',
    warning: '#F59E0B',
    info: '#3B82F6',
  },
};

export const Typography = {
  h1: {
    fontSize: 28,
    lineHeight: 32,
    fontWeight: '600' as const,
  },
  h2: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '600' as const,
  },
  h3: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '600' as const,
  },
  body: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '400' as const,
  },
  caption: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '400' as const,
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
  xxxl: 48,
};

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 999,
};

export const Shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
};

export const TouchTargets = {
  minimum: 44,
  icon: 24,
};