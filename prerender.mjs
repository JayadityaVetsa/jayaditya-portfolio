import { readFile, writeFile } from 'node:fs/promises'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { build } from 'vite'

// Compile the same App used by the client, keeping server code out of dist.
await build({
  build: {
    ssr: 'src/App.tsx',
    outDir: 'node_modules/.tmp/portfolio-render',
    rollupOptions: { output: { entryFileNames: 'app.mjs' } },
  },
})
const { default: App } = await import('./node_modules/.tmp/portfolio-render/app.mjs')
const html = await readFile('dist/index.html', 'utf8')
const emptyRoot = '<div id="root"></div>'
const body = renderToString(createElement(App))
if (!html.includes(emptyRoot) || !body.includes('<h1') || !body.includes('id="work"')) {
  throw new Error('Portfolio markup is missing from the production build')
}
await writeFile('dist/index.html', html.replace(emptyRoot, () => `<div id="root">${body}</div>`))
