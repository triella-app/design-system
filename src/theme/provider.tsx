import { ThemeProvider as StyledThemeProvider } from "styled-components";
import { schema } from "../schema";
import { GlobalStyle } from "../globalStyle";
import { GlobalFontStyle } from "./fonts";

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <StyledThemeProvider theme={schema}>
      <GlobalFontStyle />
      <GlobalStyle />
      {children}
    </StyledThemeProvider>
  );
};
