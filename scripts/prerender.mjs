// Writes static HTML for each public route so marketing content is crawlable without JavaScript.
import fs from 'node:fs'
import path from 'node:path'
import { render } from '../dist-ssr/entry-server.js'

const template = fs.readFileSync('dist/index.html', 'utf8')
const routes = {
  '/': null,
  '/privacy': ['Privacy Policy — Tracevia', 'https://www.tracevia.shop/privacy'],
  '/terms': ['Terms of Service — Tracevia', 'https://www.tracevia.shop/terms'],
  '/app': ['Tracevia — Application Kit', 'https://www.tracevia.shop/app'],
  '/404': ['Page not found — Tracevia', null],
}
for (const [route, meta] of Object.entries(routes)) {
  let html = template.replace('<div id="root"><!--app--></div>', `<div id="root" data-route="${route}">${render(route)}</div>`)
  if (meta) {
    html = html.replace(/<title>.*?<\/title>/, `<title>${meta[0]}</title>`)
    if (meta[1]) html = html.replace(/(rel="canonical" href=")[^"]*/, `$1${meta[1]}`)
    else html = html.replace(/\s*<link rel="canonical"[^>]*>/, '')
  }
  if (route === '/app' || route === '/404') html = html.replace('<meta name="viewport"', '<meta name="robots" content="noindex" />\n    <meta name="viewport"')
  const out = route === '/' ? 'dist/index.html' : route === '/404' ? 'dist/404.html' : path.join('dist', route, 'index.html')
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, html)
  console.log('prerendered', route, '->', out)
}
fs.rmSync('dist-ssr', { recursive: true, force: true })
