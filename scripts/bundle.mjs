/**
 * Build the drop-in generator in bundle/: one file each, no imports.
 *   item-gen.js        ES module
 *   item-gen.iife.js   classic <script>, sets window.ItemGen
 * The pictures script reads bundle/item-gen.js, so it always runs the current src/.
 * Usage: node scripts/bundle.mjs [outDir]   (default: bundle)
 */
import { build } from 'vite';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = resolve(root, process.argv[2] ?? 'bundle');

await build({
  root,
  configFile: false,
  logLevel: 'warn',
  build: {
    outDir,
    emptyOutDir: true,
    minify: false,
    sourcemap: false,
    lib: {
      entry: resolve(root, 'src/index.ts'),
      name: 'ItemGen',
      formats: ['es', 'iife'],
      fileName: (format) => (format === 'es' ? 'item-gen.js' : 'item-gen.iife.js'),
    },
  },
});
console.log(`bundle: wrote ${outDir}`);
