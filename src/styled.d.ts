import { type ThemeScheme } from "./schema";

declare module "styled-components" {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface DefaultTheme extends ThemeScheme {}
}

module "*.woff2"