import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Firebase ocupa la mayor parte del bundle
    chunkSizeWarningLimit: 900,
  },
})
