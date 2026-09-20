import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import os from 'os'
import path from 'path'

const tempCacheDir = path.join(os.tmpdir(), 'stylesense_vite_cache')

// https://vite.dev/config/
export default defineConfig({
  cacheDir: tempCacheDir,
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    port: 5173,
    host: '127.0.0.1',
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
      },
    },
  },
})
