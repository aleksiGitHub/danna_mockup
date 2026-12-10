import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Configuración principal de Vite con React, Tailwind CSS y rutas relativas para GitHub Pages
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
});
