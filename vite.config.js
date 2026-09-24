import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // esbuild is bundled with Vite (no extra dependency needed, unlike terser)
    minify: 'esbuild',
    // Code splitting for better performance
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          markdown: ['react-markdown', 'remark-gfm'],
          motion: ['framer-motion'],
          icons: ['lucide-react'],
        },
      },
    },
    // Target modern browsers
    target: 'esnext',
    // Generate sourcemaps for debugging
    sourcemap: false,
  },
  esbuild: {
    // Strip console.* and debugger statements in production builds
    drop: ['console', 'debugger'],
  },
  // Optimize dependencies
  optimizeDeps: {
    include: ['react', 'react-dom', 'framer-motion', 'lucide-react'],
  },
  // Dev server: listen on all interfaces for container/sandbox previews
  server: {
    host: '0.0.0.0',
    allowedHosts: ['.e2b.app'],
  },
  preview: {
    host: '0.0.0.0',
    allowedHosts: ['.e2b.app'],
  },
});
