import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  // 專案頁面必填：repo 名稱
  base: '/viteVueExample1/',
})
