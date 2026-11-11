import { defineConfig } from 'vitest/config';
import { seoPlugin } from './seo/kit.mjs';
import site from './seo/site.mjs';

export default defineConfig({
  // metadados, JSON-LD, texto sem JavaScript, páginas internas, Markdown, robots, sitemap e llms.txt (seo/)
  plugins: [seoPlugin(site)],
  server: { host: true, port: 5173 },
  preview: { port: 4173 },
  build: { target: 'es2022', chunkSizeWarningLimit: 2500 },
  test: { include: ['tests/**/*.test.ts'], environment: 'node' },
});
