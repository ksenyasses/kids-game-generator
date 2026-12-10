import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'AI Конструктор Игр',
        short_name: 'GameMaker',
        description: 'Генератор игр для детей',
        theme_color: '#6c5ce7',
        background_color: '#ffffff',
        display: 'standalone'
      }
    })
  ],
  server: {
    port: 5173
  }
});
