import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

const fromHere = (path: string) => fileURLToPath(new URL(path, import.meta.url))

const uiSrc = fromHere('../../packages/ui/src')
const tokensSrc = fromHere('../../packages/tokens/src')

/**
 * Component pages show the library source as copy-paste code.
 * Rewrite package-internal specifiers so the shown code matches the registry style.
 */
function componentSourceForDocs(): Plugin {
  return {
    name: 'docs:component-source',
    enforce: 'post',
    transform(code, id) {
      if (!id.includes('/packages/ui/src/components/') || !id.endsWith('?raw')) return null
      const cleaned = code
        .replace('export default "\\"use client\\"\\n\\n', 'export default "')
        .replaceAll('../lib/cn', '@/lib/cn')
      return { code: cleaned, map: null }
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), componentSourceForDocs()],
  resolve: {
    alias: [
      { find: /^@\/components\/ui\/(.*)$/, replacement: `${uiSrc}/components/$1` },
      { find: /^@\/lib\/(.*)$/, replacement: `${uiSrc}/lib/$1` },
      { find: /^@\/tokens$/, replacement: tokensSrc },
      { find: /^@\/(.*)$/, replacement: `${fromHere('./src')}/$1` },
    ],
  },
})
