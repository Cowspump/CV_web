import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
import { bootScreen } from './scripts/boot-screen.ts'

export default defineConfig({
  plugins: [react(), tailwind(), bootScreen()],
  test: { environment: 'jsdom', include: ['tests/*.test.*'] },
})
