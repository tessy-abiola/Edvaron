import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Netlify exposes the deployed site's address as process.env.URL at build time.
// It is used for absolute Open Graph / canonical URLs and left empty locally.
const siteUrl = (process.env.URL || '').replace(/\/$/, '')

const siteUrlPlugin = () => ({
  name: 'edvaron-site-url',
  transformIndexHtml: (html) =>
    html
      .replaceAll('__SITE_URL__', siteUrl)
      .replace(/<link rel="canonical"[^>]*__NO_URL__[^>]*>\s*/g, siteUrl ? `<link rel="canonical" href="${siteUrl}/" />\n    ` : ''),
})

export default defineConfig({
  plugins: [react(), tailwindcss(), siteUrlPlugin()],
  build: { target: 'es2020' },
})
