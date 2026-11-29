import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
  ],
  resolve: {
    alias: [
      { find: /^@utils\/(.*)$/, replacement: fileURLToPath(new URL(`./src/utils/$1`, import.meta.url)) },
      { find: /^@constants\/(.*)$/, replacement: fileURLToPath(new URL(`./src/utils/constants/$1`, import.meta.url)) },
      { find: /^@redux\/(.*)$/, replacement: fileURLToPath(new URL(`./src/store/$1`, import.meta.url)) },
    ],
  },
})
