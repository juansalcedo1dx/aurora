import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

export default defineConfig({
  plugins: [vue()],
  build: {
    rollupOptions: {
      input: {
        motor: path.resolve(__dirname, 'ui-factory-v5/index-motor.html')
      }
    }
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@motorCE': fileURLToPath(new URL('./ui-factory-v5/motorCE.js', import.meta.url))
    }
  },
  vue: {
    template: {
      compilerOptions: {
        isCustomElement: (tag) => tag.startsWith('zh') || tag.startsWith('zm') || tag.startsWith('zf')
      }
    }
  }
})
