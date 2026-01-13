import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from 'tailwindcss'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    'process.env.VITE_ENABLE_SUBSCRIPTION': JSON.stringify(process.env.VITE_ENABLE_SUBSCRIPTION),
    'process.env.VITE_REACT_APP_APPID': JSON.stringify(process.env.VITE_REACT_APP_APPID),
    'process.env.VITE_REACT_APP_GTM': JSON.stringify(process.env.VITE_REACT_APP_GTM),
    'process.env.VITE_REACT_APP_SERVERURL': JSON.stringify(process.env.VITE_REACT_APP_SERVERURL),
  },
  server: {
    port: 3000
  },
  preview: {
    port: 3000,
  },
  css: {
    postcss: {
      plugins: [tailwindcss()],
    },
  },
  entry: "./src/script/PublicTemplate.jsx",
  exbuild: {
    jsxInject: `import React from 'react'`,
    loader: 'jsx',
    include: /\.js$/,
  }
})