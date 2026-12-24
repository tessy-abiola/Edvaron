// Inlines the built JS + CSS into dist-preview/index.html -> dist-preview/edvaron-preview.html
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
const dir = 'dist-preview'
let html = readFileSync(join(dir, 'index.html'), 'utf8')
const asset = (p) => readFileSync(join(dir, p.replace(/^\//, '')), 'utf8')
html = html.replace(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g, (_, p) => `<style>${asset(p)}</style>`)
html = html.replace(/<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/g, (_, p) =>
  `<script type="module">${asset(p).replace(/<\/script/g, '<\\/script')}</script>`)
// favicon + public images as data URIs so the file works anywhere
const data = (f, mime) => `data:${mime};base64,${readFileSync(join(dir, f)).toString('base64')}`
html = html.replaceAll(/(href|src)="\/favicon\.svg"/g, (_, a) => `${a}="${data('favicon.svg', 'image/svg+xml')}"`)
writeFileSync(join(dir, 'edvaron-preview.html'), html)
console.log('wrote', join(dir, 'edvaron-preview.html'), (html.length / 1024).toFixed(0) + ' KB')
