import { readFileSync } from 'node:fs'
import { defineConfig } from 'tsdown'

const hasUseClient = (id: string): boolean => {
  try {
    return readFileSync(id, 'utf8').trimStart().startsWith('"use client"')
  } catch {
    return false
  }
}

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    '*': 'src/components/[!_]*.tsx',
  },
  format: 'esm',
  platform: 'neutral',
  dts: true,
  clean: true,
  outDir: 'dist',
  outExtensions: () => ({ js: '.js' }),
  // Rolldown drops module-level directives while bundling: re-add them per output chunk.
  inputOptions: { onLog: (level, log, defaultHandler) => (log.code === 'MODULE_LEVEL_DIRECTIVE' ? undefined : defaultHandler(level, log)) },
  outputOptions: {
    banner: (chunk) => (chunk.moduleIds.some(hasUseClient) ? '"use client";' : ''),
  },
})
