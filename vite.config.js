import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Ganti 'nama-repo-anda' sesuai dengan nama repo GitHub tempat frontend ini di-push
  // Pastikan ada garis miring di awal dan akhir!
  base: '/porto-frontend/',
})
