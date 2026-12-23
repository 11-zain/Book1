// Development only: keep the Chapter 15 Python API unchanged.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
    proxy: { '/lesson-posts': 'http://127.0.0.1:8000' },
  },
});
