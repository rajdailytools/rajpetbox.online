import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { writeSeoFiles } from './scripts/seoGenerator.ts';

const ROOT_DIR = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(({ command }) => {
  return {
    base: '/',
    build: {
      outDir: 'dist',
      emptyOutDir: true,
    },
    plugins: [
      react(),
      tailwindcss(),
      // Automatically generates sitemap.xml and robots.txt from actual published routes
      {
        name: 'generate-rajpetbox-seo',
        buildStart(): void {
          if (command === 'serve') {
            writeSeoFiles([path.resolve(ROOT_DIR, 'public')]);
          }
        },
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(ROOT_DIR, 'dist');
          if (fs.existsSync(distDir)) {
            writeSeoFiles([distDir]);
          }
        },
      },
      // Copies src/assets into dist/ so root-relative image URLs resolve in production builds
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(ROOT_DIR, 'dist');
          const srcAssets = path.resolve(ROOT_DIR, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(ROOT_DIR, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
