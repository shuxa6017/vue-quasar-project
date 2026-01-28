import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { quasar, transformAssetUrls } from '@quasar/vite-plugin';

// Minimal Vite + Quasar configuration.
// This avoids needing the global Quasar CLI while still using Quasar components.

export default defineConfig({
  plugins: [
    vue({
      template: { transformAssetUrls },
    }),
    quasar({
      sassVariables: '', // not using custom variables file for now
    }),
  ],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
  server: {
    port: 5173,
    allowedHosts: [
      'devserver-main--fabulous-starlight-b33f3d.netlify.app'
    ]
  },
});


