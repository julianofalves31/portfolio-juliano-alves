import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/portfolio-juliano-alves/' : '/',
  plugins: [react(), tailwindcss()],
}));
