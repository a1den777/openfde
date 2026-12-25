import {defineConfig} from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
const repository = process.env.GITHUB_REPOSITORY || '';
const [owner, project] = repository.split('/');
const base = process.env.SITE_BASE || (project && !project.endsWith('.github.io') ? '/' + project : '/');
export default defineConfig({
  site: process.env.SITE_URL || (owner ? 'https://' + owner + '.github.io' : 'http://localhost:4321'),
  base,
  integrations: [react()],
  vite: {plugins:[tailwindcss()],define: {'import.meta.env.PROJECT_REPO': JSON.stringify(repository)}}
});
