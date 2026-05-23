export const Colors = {
  primary: '#0F6E56',
  primaryLight: '#1D9E75',
  primaryDark: '#085041',
  primarySubtle: '#E1F5EE',
  
  accent: '#BA7517',
  accentLight: '#FAC775',
  accentSubtle: '#FAEEDA',

  danger: '#A32D2D',
  dangerLight: '#F09595',
  dangerSubtle: '#FCEBEB',

  warning: '#BA7517',
  warningSubtle: '#FAEEDA',

  success: '#3B6D11',
  successSubtle: '#EAF3DE',

  info: '#185FA5',
  infoSubtle: '#E6F1FB',

  text: {
    primary: '#1A1A1A',
    secondary: '#5F5E5A',
    tertiary: '#888780',
    inverse: '#FFFFFF',
    onPrimary: '#FFFFFF',
  },

  background: {
    primary: '#FFFFFF',
    secondary: '#F8F7F4',
    tertiary: '#F1EFE8',
    card: '#FFFFFF',
  },

  border: {
    light: '#E8E6DF',
    default: '#D3D1C7',
    strong: '#B4B2A9',
  },

  // Risk levels for RentGuard
  risk: {
    clean: '#3B6D11',
    cleanBg: '#EAF3DE',
    caution: '#BA7517',
    cautionBg: '#FAEEDA',
    high: '#A32D2D',
    highBg: '#FCEBEB',
  },
};

export const Typography = {
  fontFamily: {
    regular: 'System',
    medium: 'System',
    bold: 'System',
  },
  size: {
    xs: 11,
    sm: 13,
    base: 15,
    md: 16,
    lg: 18,
    xl: 22,
    xxl: 28,
    display: 34,
  },
  weight: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
  lineHeight: {
    tight: 1.3,
    normal: 1.5,
    relaxed: 1.7,
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  section: 40,
};

export const Radius = {
  sm: 6,
  md: 10,
  lg: 14,
  xl: 20,
  full: 9999,
};

export const Shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 8,
  },
};
