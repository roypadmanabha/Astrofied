import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss()
  ],
  resolve: {
    alias: {
      react: path.resolve(__dirname, 'node_modules/react'),
      'react-dom': path.resolve(__dirname, 'node_modules/react-dom'),
    },
  },
  server: {
    port: 5003,
    fs: {
      allow: ['..'],
    },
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
