// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://silano08.github.io',
  i18n: {
    locales: ['ko', 'en'],
    defaultLocale: 'ko',
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: true,
    },
  },
});
