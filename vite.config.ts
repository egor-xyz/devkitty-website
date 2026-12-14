import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react-swc';
import viteTsconfigPaths from 'vite-tsconfig-paths';
import svgr from 'vite-plugin-svgr';
import { checker } from 'vite-plugin-checker';
import tailwindcss from '@tailwindcss/vite';

import { extensionsPlugin } from './scripts/extensionsPlugin';

/** Preloads the hero fonts on the home page so the text does not reflow when they arrive (layout shift). */
const preloadHeroFonts = (): Plugin => ({
  name: 'preload-hero-fonts',
  transformIndexHtml: {
    handler(_html, ctx) {
      if (ctx.path !== '/index.html' || !ctx.bundle) return;

      return Object.keys(ctx.bundle)
        .filter((f) => /(lilita-one|baloo-2|chewy)-latin-(wght-|400-)normal.*\.woff2$/.test(f))
        .map((f) => ({
          attrs: { as: 'font', crossorigin: '', href: `/${f}`, rel: 'preload', type: 'font/woff2' },
          injectTo: 'head' as const,
          tag: 'link'
        }));
    },
    order: 'post'
  }
});

export default defineConfig({
  build: {
    rolldownOptions: {
      input: { main: 'index.html', privacy: 'privacy/index.html', terms: 'terms/index.html' }
    }
  },
  plugins: [
    preloadHeroFonts(),
    extensionsPlugin(),
    tailwindcss(),
    react(),
    viteTsconfigPaths(),
    svgr(),
    checker({
      eslint: {
        lintCommand: 'eslint',
        useFlatConfig: true
      },
      typescript: true
    })
  ]
});
