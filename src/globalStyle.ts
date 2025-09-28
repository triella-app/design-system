import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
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
    /* font-variation-settings: "wdth" 75; */

    font-synthesis: none;
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;

    color: #213547;
    background-color: #ffffff;
  }

  * {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    width: 100dvw;
    height: 100dvh;
  }

  #root {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    position: relative;
  }
 `;
