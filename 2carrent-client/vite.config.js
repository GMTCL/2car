import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),
  tailwindcss(),
  ],
  define: {
    // Development URLs (localhost)
    // 'import.meta.env.VITE_API_URL': JSON.stringify('http://localhost:7200/api/v1'),
    // 'import.meta.env.VITE_IMAGE_BASE_URL': JSON.stringify('https://localhost:7200/public/'),
    // 'import.meta.env.VITE_GOOGLE_CLIENT_ID': JSON.stringify('335103472837-7hov6gj048ksrnv7v9au32c8in5at5hj.apps.googleusercontent.com'),
    
    // Production URLs (commented out)
    'import.meta.env.VITE_API_URL': JSON.stringify('https://api.2carrent.com/api/v1'),
    'import.meta.env.VITE_IMAGE_BASE_URL': JSON.stringify('https://api.2carrent.com/public/'),
    'import.meta.env.VITE_GOOGLE_CLIENT_ID': JSON.stringify('335103472837-7hov6gj048ksrnv7v9au32c8in5at5hj.apps.googleusercontent.com'),
    'import.meta.env.VITE_DEBUG_MODE': JSON.stringify('false'), // Set to 'true' to enable console logs in production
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
    },
    // Ensure proper asset handling
    assetsDir: 'assets',
    sourcemap: false, // Disable sourcemaps in production
  },
  server: {
    // Development server configuration (not needed for production)
    fs: {
      // Allow serving files from one level up to the project root
      allow: ['..']
    }
  },
  // Properly handle static assets
  assetsInclude: ['**/*.svg', '**/*.png', '**/*.jpg', '**/*.jpeg', '**/*.gif'],
  // Set base path to handle subdirectory deployment if needed
  base: './',
  // Optimize for production
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom', 'framer-motion']
  }
})
