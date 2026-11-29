/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { devLeadApi } from './scripts/dev-lead-api';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), devLeadApi()],
  // "/" for metaspaces.in; e.g. BASE_PATH=/metaspacesnew/ for the GitHub Pages preview.
  base: process.env.BASE_PATH || '/',
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    sourcemap: false,
    manifest: !isSsrBuild,
    assetsInlineLimit: 2048,
    rollupOptions: isSsrBuild
      ? undefined
      : {
          output: {
            manualChunks: {
              react: ['react', 'react-dom', 'react-router-dom', 'react-helmet-async'],
              motion: ['framer-motion'],
              forms: ['react-hook-form', 'zod', '@hookform/resolvers'],
            },
          },
        },
  },
  ssr: {
    noExternal: ['react-helmet-async'],
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
}));
