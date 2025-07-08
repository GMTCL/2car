import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),
  tailwindcss(),
  ],
  define: {
    'import.meta.env.VITE_API_URL': JSON.stringify('http://localhost:7200/api/v1'),
    'import.meta.env.VITE_IMAGE_BASE_URL': JSON.stringify('https://api.2carrent.com/public/'),
  },
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor': ['react', 'react-dom', 'react-router-dom'],
          'ui-framework': ['framer-motion'],
          'icons': ['react-icons'],
          'corporate': ['./src/pages/CorporateRental.jsx'],
        }
      }
    }
  },
  server: {
    allowedHosts: [
      '1b12-124-121-173-103.ngrok-free.app' // ✅ เพิ่มตรงนี้
    ],
    fs: {
      // Allow serving files from one level up to the project root

      allow: ['..']
    }
  },
  // Properly handle static assets
  assetsInclude: ['**/*.svg', '**/*.png', '**/*.jpg', '**/*.jpeg', '**/*.gif'],
  // Set base path to handle subdirectory deployment if needed
  base: './'
})
