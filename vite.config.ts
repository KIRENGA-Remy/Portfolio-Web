import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  // Set the third parameter to '' to load all env regardless of the `VITE_` prefix.
  const env = loadEnv(mode, process.cwd(), '');
  
  return {
    plugins: [react()],
    optimizeDeps: {
      exclude: ['lucide-react'],
    },
    server: {
      proxy: {
        '/api': {
          target: 'http://localhost:4321',
          changeOrigin: true,
        },
      },
    },
    define: {
      // Define global constants
      __APP_ENV__: env.APP_ENV,
      'ecfg_udlw8lytcvmhw4mgcxz8jglxppet': JSON.stringify("ecfg_udlw8lytcvmhw4mgcxz8jglxppet"),
    },
    build: {
      outDir: 'dist', // Default, but explicit for clarity
      sourcemap: true, // Helpful for debugging middleware
    },
  };
});