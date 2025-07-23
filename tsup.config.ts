import { defineConfig } from 'tsup'

export default defineConfig((options) => {
  return {
    ...options,
    loader: {
      '.sql': 'text',
    },
    format: ['esm'],
  }
})
