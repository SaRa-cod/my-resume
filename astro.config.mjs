import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://sara-cod.github.io',
  base: '/my-resume',
});Select-String -Path .\src\pages\index.astro,.\data\site.json -Pattern 'href="/|src="/|uploads|\.pdf'