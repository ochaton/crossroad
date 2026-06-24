import { defineConfig } from 'vite';

// GitHub Pages serves the repo at /crossroad/
export default defineConfig({
  base: '/crossroad/',
  build: {
    target: 'esnext',
  },
});
