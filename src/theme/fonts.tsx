import type { PropsWithChildren } from "react";
import styled, { createGlobalStyle } from "styled-components";

export const GlobalFontStyle = createGlobalStyle`
   @font-face {
    font-family: "system-stack";
    font-style: normal;
    font-weight: 300;
    src: local(".SFNSText-Light"), local(".HelveticaNeueDeskInterface-Light"), local(".LucidaGrandeUI"), local("Ubuntu Light"), local("Segoe UI Light"), local("Roboto-Light"), local("DroidSans"), local("Tahoma");
  }

  @font-face {
    font-family: 'Sora Variable';
    font-style: normal;
    font-display: swap;
    font-weight: 100 800;
    src: url(sora-latin-wght-normal.woff2) format('woff2-variations');
    unicode-range: U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;
  }

  :root {
    font-family: 'Sora Variable', sans-serif;
    line-height: 1.5;
    font-size: 14px;
    font-weight: normal;

    font-synthesis: none;
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;

    color: #213547;
    background-color: #ffffff;
  }
`
const StyledText = styled.span`
  font-size: inherit;
  font-style: inherit;
  font-weight: inherit;
  line-height: 1.5;
  padding-block-start: inherit;
  padding-block-end: inherit;
  margin-block-start: 0;
  margin-block-end: 0;
`

const H1 = styled(StyledText).attrs({as: 'h1'})`
  font-size: 32px;
  font-weight: 900;
  padding-block-start: 10px;
  padding-block-end: 10px;
`

const H2 = styled(StyledText).attrs({as: 'h2'})`
  font-size: 24px;
  font-weight: 700;
  padding-block-start: 8px;
  padding-block-end: 8px;
`

const H3 = styled(StyledText).attrs({as: 'h3'})`
  font-size: 20px;
  font-weight: 600;
  padding-block-start: 6px;
  padding-block-end: 6px;
`

const H4 = styled(StyledText).attrs({as: 'h4'})`
  font-size: 18px;
  font-weight: 500;
  padding-block-start: 4px;
  padding-block-end: 4px;
`

const H5 = styled(StyledText).attrs({as: 'h5'})`
  font-size: 16px;
  font-weight: 600;
  padding-block-start: 2px;
  padding-block-end: 2px;
`

const H6 = styled(StyledText).attrs({as: 'h6'})`
  font-size: 15px;
  font-weight: 600;
  padding-block-start: 2px;
  padding-block-end: 2px;
`

const P = styled(StyledText).attrs({as: 'p'})`
  font-size: 14px;
  font-weight: normal;
  padding-block-start: 2px;
  padding-block-end: 2px;
`

const B = styled(StyledText).attrs({as: 'b'})`
  font-weight: 900;
`

const Em = styled(StyledText).attrs({as: 'em'})`
  font-style: italic;
`

const componentByDOM = {
  h1: H1,
  h2: H2,
  h3: H3,
  h4: H4,
  h5: H5,
  h6: H6,
  p: P,
  span: StyledText,
  b: B,
  em: Em,
} as const

type AsProp = keyof typeof componentByDOM

const BasicText = ({ children, as }: PropsWithChildren<{
  as?: AsProp;
}>) => {
  const TextComponent = as && as in componentByDOM
    ? componentByDOM[as]
    : componentByDOM.span

  return <TextComponent>{children}</TextComponent>
};


const componentByComponentName = {
  H1: H1,
  H2: H2,
  H3: H3,
  H4: H4,
  H5: H5,
  H6: H6,
  P: P,
  Span: StyledText,
  B: B,
  Em: Em,
} as const

type ComponentByName = typeof componentByComponentName

type TextType = typeof BasicText & {
  [K in keyof ComponentByName]: ComponentByName[K];
};

export const Text = Object.assign(BasicText, componentByComponentName) as TextType;
