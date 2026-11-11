import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Sovellus on juuressa sekä kehityksessä että tuotannossa
// (vainoai.jaricode.fi)
export default defineConfig({
  base: '/',
  plugins: [react()],
  server: {
    proxy: {
      // Kehityksessä /api-kutsut ohjataan paikalliselle taustapalvelimelle
      '/api': 'http://localhost:3001',
    },
  },
})