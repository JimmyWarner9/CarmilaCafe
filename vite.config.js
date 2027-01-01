import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig(({ mode }) => ({
  root: 'src',
  server: {
    proxy: {
      '/api': {
        target: `http://127.0.0.1:${loadEnv(mode, process.cwd(), 'SERVER_PORT').SERVER_PORT || 4000}`,
        changeOrigin: true,
      },
    },
  },
  plugins: [react()],
  build: {
    outDir: '../dist',
    emptyOutDir: true,
  },
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
}));
