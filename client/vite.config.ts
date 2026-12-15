import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const { version } = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8')) as {
  version: string;
};

export default defineConfig({
  plugins: [react()],
  define: {
    __APP_VERSION__: JSON.stringify(version),
  },
  server: {
    // En dev el cliente llama a /api igual que en producción: Vite lo proxea al
    // server local y nginx lo hace en Docker. Así no hay URL de API que configurar.
    proxy: {
      '/api': 'http://localhost:4000',
    },
  },
});
