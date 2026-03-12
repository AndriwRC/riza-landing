// @ts-check
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';

import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

import netlify from '@astrojs/netlify';

import markdoc from '@astrojs/markdoc';

import keystatic from '@keystatic/astro';

// https://astro.build/config
const mode = process.env.MODE ?? process.env.NODE_ENV ?? 'development';
const env = loadEnv(mode, process.cwd(), '');

export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
    define: {
      'process.env.KEYSTATIC_GITHUB_REPO_OWNER': JSON.stringify(
        env.KEYSTATIC_GITHUB_REPO_OWNER ?? ''
      ),
      'process.env.KEYSTATIC_GITHUB_REPO_NAME': JSON.stringify(
        env.KEYSTATIC_GITHUB_REPO_NAME ?? ''
      ),
    },
  },
  integrations: [react(), markdoc(), keystatic()],
  adapter: netlify(),
});