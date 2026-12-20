// Astro settings. Docs: https://docs.astro.build/en/reference/configuration-reference/
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://sahilpatel02.dev',
  // "file" makes /projects build to projects.html, so the old links keep working.
  build: { format: 'file' },
});
