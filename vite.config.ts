/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Port 5210 is reserved for Pawtown so it never collides with other local projects.
export default defineConfig({
  plugins: [react()],
  server: { port: 5210, strictPort: true },
  preview: { port: 5210, strictPort: true },
  test: { environment: 'node', include: ['src/**/*.test.ts'] },
})
