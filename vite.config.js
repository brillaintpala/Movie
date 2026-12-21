import { defineConfig } from 'vite';
export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/Movie/' : '/',
  server: { allowedHosts: true },
  build: { outDir: 'dist' }
});
