import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/app/server.ts'],
  format: ['cjs'],
  sourcemap: true,
  clean: true,
  loader: {
    '.sql': 'text',
  },
})
