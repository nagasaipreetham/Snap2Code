import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        content: 'src/content.jsx',
        background: 'src/background.js'
      },
      output: {
        entryFileNames: (chunkInfo) => {
          // Background script goes to root, others to assets
          return chunkInfo.name === 'background' 
            ? '[name].js' 
            : 'assets/[name].js';
        },
        chunkFileNames: 'assets/[name].js',
        assetFileNames: 'assets/[name].[ext]'
      }
    }
  }
})
