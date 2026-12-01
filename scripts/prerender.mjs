// Writes the React markup into dist/index.html so the page is complete before any script runs.
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const { render } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href)
const html = render()
const file = resolve('dist/index.html')
const page = readFileSync(file, 'utf8')
  .replace('<!--app-nav-->', html.nav)
  .replace('<!--app-main-->', html.main)
  .replace('<!--app-footer-->', html.footer)
writeFileSync(file, page)
rmSync('dist-ssr', { recursive: true, force: true })
console.log('prerendered dist/index.html')
