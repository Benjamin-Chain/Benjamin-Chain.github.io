// Después de `vite build`: mete el HTML de la página y los datos estructurados en dist/index.html.
import { readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const raiz = process.cwd()
const indexPath = path.join(raiz, 'dist', 'index.html')
const ssrPath = path.join(raiz, 'dist-ssr', 'entry-server.js')

const { render, structuredData, keywords } = await import(pathToFileURL(ssrPath).href)
const html = await readFile(indexPath, 'utf8')

const contenedor = '<div id="root"></div>'
if (!html.includes(contenedor)) throw new Error('No encontré <div id="root"></div> en dist/index.html')

const jsonLd = JSON.stringify(structuredData()).replace(/</g, '\\u003c')
const escapar = (texto) => texto.replace(/&/g, '&amp;').replace(/"/g, '&quot;')

const salida = html
  .replace(contenedor, `<div id="root">${render()}</div>`)
  .replace(
    '</head>',
    `  <meta name="keywords" content="${escapar(keywords())}" />\n` +
      `    <script type="application/ld+json">${jsonLd}</script>\n  </head>`,
  )

await writeFile(indexPath, salida)
await rm(path.join(raiz, 'dist-ssr'), { recursive: true, force: true })
console.log(`Prerender listo: ${Math.round(salida.length / 1024)} KB en dist/index.html`)
