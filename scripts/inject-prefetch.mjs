import { readFileSync, writeFileSync, readdirSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, '..')
const htmlPath = resolve(root, 'dist/index.html')
const assetsDir = resolve(root, 'dist/assets')

const html = readFileSync(htmlPath, 'utf-8')
const entryScript = html.match(/src="\.\/assets\/(index-[^"]+\.js)"/)?.[1]
const jsFiles = readdirSync(assetsDir).filter(f => f.endsWith('.js'))
const lazyChunks = jsFiles.filter(f => f !== entryScript)

const prefetchTags = lazyChunks
  .map(name => `<link rel="prefetch" href="./assets/${name}" as="script">`)
  .join('\n    ')

const newHtml = html.replace('</head>', `    ${prefetchTags}\n  </head>`)
writeFileSync(htmlPath, newHtml)
console.log(`Injected ${lazyChunks.length} prefetch hints`)
