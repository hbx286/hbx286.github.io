import { copyFile, mkdir } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { fileURLToPath, URL } from 'node:url'

import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'
import { notes } from './src/data/notes'

let outputDir: string

const staticRouteEntries: Plugin = {
  name: 'static-route-entries',
  apply: 'build',
  configResolved(config) {
    outputDir = resolve(config.root, config.build.outDir)
  },
  async closeBundle() {
    const entry = join(outputDir, 'index.html')
    const paths = [
      'home',
      'project',
      'lab',
      'note',
      'about',
      ...notes.map(({ slug }) => `note/${slug}`),
    ]

    for (const path of paths) {
      const directory = join(outputDir, path)
      await mkdir(directory, { recursive: true })
      await copyFile(entry, join(directory, 'index.html'))
    }
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), vueDevTools(), tailwindcss(), staticRouteEntries],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
