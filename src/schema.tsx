export type ThemeColors = {
  primary: string;
  secondary: string;
  background: string;
  text: string;
  muted: string;
  border: string;
  error: string;
  success: string;
  warning: string;
  info: string;
};
export const colors: ThemeColors = {
  primary: "#FFD600",
  secondary: "#c3c2be",
  background: "#fff",
  text: "#222",
  muted: "#f5f5f5",
  border: "#e0e0e0",
  error: "#e53935",
  success: "#43a047",
  warning: "#ffa726",
  info: "#29b6f6",
};

export type ThemeSpacing = {
  xs: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
  xxl: string;
};

export type ThemeSpacingKeys = keyof ThemeSpacing;

export const spacing: ThemeSpacing = {
  xs: "4px",
  sm: "8px",
  md: "16px",
  lg: "24px",
  xl: "32px",
  xxl: "48px",
};

export type ThemeRadii = {
  sm: string;
  md: string;
  lg: string;
  round: string;
};
export const radii: ThemeRadii = {
  sm: "4px",
  md: "8px",
  lg: "16px",
  round: "50%",
};

export type ThemeFontSizes = {
  xs: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
  h1: string;
  h2: string;
  h3: string;
};
export const fontSizes: ThemeFontSizes = {
  xs: "0.75rem",
  sm: "0.875rem",
  md: "1rem",
  lg: "1.25rem",
  xl: "2rem",
  h1: "2.5rem",
  h2: "2rem",
  h3: "1.5rem",
};

export type ThemeFontWeights = {
  regular: number;
  medium: number;
  bold: number;
};
export const fontWeights: ThemeFontWeights = {
  regular: 400,
  medium: 500,
  bold: 700,
};

export type ThemeBreakpoints = {
  mobile: string;
  tablet: string;
  desktop: string;
};
export const breakpoints: ThemeBreakpoints = {
  mobile: "480px",
  tablet: "768px",
  desktop: "1200px",
};

export type ThemeShadows = {
  sm: string;
  md: string;
  lg: string;
};
export const shadows: ThemeShadows = {
  sm: "0 1px 2px rgba(0,0,0,0.05)",
  md: "0 2px 8px rgba(0,0,0,0.10)",
  lg: "0 4px 16px rgba(0,0,0,0.15)",
};

export const schema = {
  colors,
  spacing,
  radii,
  fontSizes,
  fontWeights,
  breakpoints,
  shadows,
};

export type ThemeScheme = typeof schema;
