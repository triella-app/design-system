import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

const customTheme = create({
  base: 'light',
  brandTitle: 'Triella',
  brandUrl: 'https://triella-app.github.io/',
  brandImage: undefined,
  brandTarget: '_self',
});

addons.setConfig({
  theme: customTheme,
});