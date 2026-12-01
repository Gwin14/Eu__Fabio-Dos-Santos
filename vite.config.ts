import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The design kit lives in public/assets and is served as plain files, so the
// bundles go to /build to keep the two apart.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: { assetsDir: 'build' },
})
