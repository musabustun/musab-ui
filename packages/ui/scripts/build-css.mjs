import { copyFileSync, mkdirSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const styles = resolve(root, 'src/styles')
const dist = resolve(root, 'dist')

mkdirSync(dist, { recursive: true })

// Source stylesheets for Tailwind v4 consumers (relative imports stay valid).
for (const file of ['fonts.css', 'theme.css', 'motion.css']) {
  copyFileSync(resolve(styles, file), resolve(dist, file))
}

// Precompiled stylesheet: tokens + every utility the components use.
const require = createRequire(import.meta.url)
const cli = resolve(dirname(require.resolve('@tailwindcss/cli/package.json')), 'dist/index.mjs')
execFileSync(
  process.execPath,
  [cli, '-i', resolve(styles, 'styles.css'), '-o', resolve(dist, 'styles.css'), '--minify'],
  { cwd: root, stdio: 'inherit' },
)
