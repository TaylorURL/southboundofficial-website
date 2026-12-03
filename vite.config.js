import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import { readFileSync } from 'node:fs';

const { version } = JSON.parse(readFileSync('./package.json', 'utf8'));

export default defineConfig({
  plugins: [react()],
  build: {
    // Below ES2020 so browsers that run module scripts but not `?.` (Chrome 61+, Safari 11+)
    // don't fail to parse the whole bundle. Costs under a kilobyte.
    target: 'es2019',
    modulePreload: { polyfill: false },
    // React and the router change far less often than the site does, so they
    // ship in a file of their own that a returning visitor keeps between deploys.
    rollupOptions: {
      output: {
        manualChunks: (id) =>
          id.includes('node_modules/react') || id.includes('node_modules/scheduler')
            ? 'vendor'
            : undefined,
      },
    },
  },
  define: { __BUILD_VERSION__: JSON.stringify(version) },
  // Mirrors the production headers in vercel.json so a local measurement sees
  // the same caching a visitor gets.
  preview: {
    headers: { 'Cache-Control': 'public, max-age=31536000, immutable' },
  },
  resolve: {
    alias: {
      '@app': fileURLToPath(new URL('./src', import.meta.url)),
      '@components': fileURLToPath(new URL('./src/components', import.meta.url)),
      '@views': fileURLToPath(new URL('./src/views', import.meta.url)),
      '@constants': fileURLToPath(new URL('./src/constants', import.meta.url)),
    },
  },
});
