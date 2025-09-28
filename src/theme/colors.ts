export const namedColors = {
  coral: '#FF4A5C',
  violet: '#B347D9',
  cyan: '#3498DB',

  coralLight: '#FF7A8C',
  coralDark: '#CC3A49',
  violetLight: '#C97BE6',
  violetDark: '#8C36A6',
  cyanLight: '#6FC3F7',
  cyanDark: '#2176AE',

  gray100: '#F8F9FA',
  gray200: '#E9ECEF',
  gray300: '#DEE2E6',
  gray400: '#CED4DA',
  gray500: '#ADB5BD',
  gray600: '#6C757D',
  gray700: '#495057',
  gray800: '#343A40',
  gray900: '#212529',

  white: '#FFFFFF',
  black: '#000000',
};

export const lightColors = {
  primary: namedColors.coral,
  primaryLight: namedColors.coralLight,
  primaryDark: namedColors.coralDark,

  secondary: namedColors.violet,
  secondaryLight: namedColors.violetLight,
  secondaryDark: namedColors.violetDark,

  accent: namedColors.cyan,
  accentLight: namedColors.cyanLight,
  accentDark: namedColors.cyanDark,

  background: namedColors.gray100,
  surface: namedColors.white,
  error: '#E74C3C',

  textPrimary: namedColors.gray900,
  textSecondary: namedColors.gray700,
  textDisabled: namedColors.gray500,

  border: namedColors.gray300,
  borderHover: namedColors.gray400,
};

export const darkColors = {
  primary: namedColors.coralLight,
  primaryLight: namedColors.coral,
  primaryDark: namedColors.coralDark,

  secondary: namedColors.violetLight,
  secondaryLight: namedColors.violet,
  secondaryDark: namedColors.violetDark,

  accent: namedColors.cyanLight,
  accentLight: namedColors.cyan,
  accentDark: namedColors.cyanDark,

  background: namedColors.gray900,
  surface: namedColors.gray800,
  error: '#E74C3C',

  textPrimary: namedColors.gray100,
  textSecondary: namedColors.gray300,
  textDisabled: namedColors.gray500,

  border: namedColors.gray700,
  borderHover: namedColors.gray600,
};

export const gradients = {
  primary: `linear-gradient(90deg, 
    ${namedColors.coral} 0%, 
    ${namedColors.violet} 50%, 
    ${namedColors.cyan} 100%
  )`
}

export const colorTheme = {
  namedColors,
  gradients,
  light: lightColors,
  dark: darkColors,
};
