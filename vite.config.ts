import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  base: '/tactical-aviation/',
  plugins: [react()],
  test: { include: ['src/**/*.test.{ts,tsx}'] },
})
