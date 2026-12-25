import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { llmsTxt, seoHtml, seoJsonLd } from './src/seo.ts'

// Puts the site's text into index.html for search engines and AI assistants,
// and writes llms.txt next to it (see src/seo.ts)
function seo(): Plugin {
  return {
    name: 'seo',
    transformIndexHtml: (html) =>
      html
        .replace('<!--seo-jsonld-->', `<script type="application/ld+json">${seoJsonLd()}</script>`)
        .replace('<div id="root"></div>', `<div id="root">${seoHtml()}</div>`),
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llmsTxt() })
    },
  }
}

// GitHub Pages serves the site from /portfolio/, Vercel from the root
export default defineConfig({
  base: process.env.BASE_PATH ?? (process.env.VERCEL ? '/' : '/portfolio/'),
  plugins: [react(), tailwindcss(), seo()],
})
