import { defineConfig } from 'vite'
import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    proxy: {
      // The Aadhaar OTP API (meeseva.telangana.gov.in) has no reason to allow
      // cross-origin browser requests from a dev server, so in dev the client
      // calls this same-origin path instead; Vite forwards it server-side,
      // which sidesteps CORS entirely. Production needs its own resolution —
      // this proxy only exists for `npm run dev`.
      '/gov-api': {
        target: 'https://meeseva.telangana.gov.in',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/gov-api/, ''),
      },
      // Certificate-status-by-Aadhaar API lives on a different subdomain
      // (ts.meeseva.telangana.gov.in), so it needs its own proxy entry. Prefix
      // must NOT start with "/gov-api" — Vite's proxy matches by prefix, and
      // "/gov-api-ts".startsWith("/gov-api") would otherwise steal these
      // requests into the rule above and send them to the wrong host.
      '/ts-gov-api': {
        target: 'https://ts.meeseva.telangana.gov.in',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/ts-gov-api/, ''),
      },
    },
  },
})
