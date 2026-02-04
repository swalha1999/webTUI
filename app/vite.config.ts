import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/ws/ssh': {
        target: 'ws://localhost:3001',
        ws: true,
      },
    },
  },
})
