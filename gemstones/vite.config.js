import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss()
  ],
  server: {
    port: 5175
  },
  build: {
    sourcemap: false,
    assetsInlineLimit: 24576,
    rollupOptions: {
      output: {
        entryFileNames: 'm/[hash].js',
        chunkFileNames: 'm/[hash].js',
        assetFileNames: 'm/[hash][extname]',
      },
    },
  },
  base: './'
})
