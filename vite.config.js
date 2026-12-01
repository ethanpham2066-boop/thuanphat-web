import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Khi deploy lên GitHub Pages, workflow sẽ đặt VITE_BASE = /ten-repo/
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
});
