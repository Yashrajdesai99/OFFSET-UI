import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 4174,
    host: '127.0.0.1',
    fs: {
      allow: [fileURLToPath(new URL('../..', import.meta.url))],
    },
  },
  preview: {
    port: 4174,
    host: '127.0.0.1',
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('../../src', import.meta.url)),
      '@registry': fileURLToPath(new URL('../../registry/original', import.meta.url)),
      '@catalog-original': fileURLToPath(new URL('../../catalog/original', import.meta.url)),
      'next/link': fileURLToPath(new URL('../../src/lib/next-link-shim.tsx', import.meta.url)),
      'next/navigation': fileURLToPath(new URL('../../src/lib/next-navigation-shim.ts', import.meta.url)),
    },
  },
})
