import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const normalize = (value) => value
    ?.trim()
    .replace(/^['"]/, '')
    .replace(/['"],?\s*$/, '')

  return {
    plugins: [react()],
    server: {
      port: 3000,
      open: true
    },
    base: "/Portfolio/",
    define: {
      'import.meta.env.VITE_EMAILJS_SERVICE_ID': JSON.stringify(
        normalize(env.VITE_EMAILJS_SERVICE_ID || env.SERVICE_ID)
      ),
      'import.meta.env.VITE_EMAILJS_TEMPLATE_ID': JSON.stringify(
        normalize(env.VITE_EMAILJS_TEMPLATE_ID || env.TEMPLATE_ID)
      ),
      'import.meta.env.VITE_EMAILJS_SERVICE_TEMPLATE_ID': JSON.stringify(
        normalize(env.VITE_EMAILJS_SERVICE_TEMPLATE_ID || env.TEMPLATE_ID_SERVICE)
      ),
      'import.meta.env.VITE_EMAILJS_PUBLIC_KEY': JSON.stringify(
        normalize(env.VITE_EMAILJS_PUBLIC_KEY || env.PUBLIC_KEY)
      )
    }
  }
})
