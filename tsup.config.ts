import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/web/index.ts'],
  format: ['cjs'],
  outDir: 'dist',
  clean: true,
})