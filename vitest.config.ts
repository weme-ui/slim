import vue from '@vitejs/plugin-vue'
import path from 'node:path'
import { defineConfig } from 'vitest/config'

function resolve(dir: string) {
  return path.resolve(import.meta.dirname, dir)
}

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '~': resolve('./src'),
      '@iconify/vue': resolve('./test/iconify-vue.stub.ts'),
      'virtual:weme-ui-config': resolve('./test/weme-ui-config.stub.ts'),
    },
  },
  test: {
    environment: 'happy-dom',
    isolate: false,
    include: ['src/**/*.test.ts'],
    setupFiles: ['./test/vitest.setup.ts'],
  },
})
