import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  server: {
    allowedHosts: ['.trycloudflare.com'],
    port: process.env.PORT ? Number(process.env.PORT) : undefined,
  },
  build: isSsrBuild
    ? {
        outDir: 'dist-server',
        rollupOptions: {
          output: { format: 'es' },
        },
      }
    : {},
}))
