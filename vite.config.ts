import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// In production builds, strip articles whose status is not "published" so drafts
// never reach the bundle. In dev they load normally for preview.
function excludeUnpublished(): Plugin {
  let isBuild = false
  return {
    name: 'exclude-unpublished-articles',
    enforce: 'pre',
    configResolved(config) {
      isBuild = config.command === 'build'
    },
    load(id) {
      const [file, query] = id.split('?')
      if (!isBuild || query !== 'raw' || !/\/content\/[^/]+\/[^/]+\.md$/.test(file)) return null
      const raw = readFileSync(file, 'utf8')
      const status = raw.match(/^status:\s*['"]?(\w+)/m)?.[1]
      return status === 'published' ? null : 'export default ""'
    },
  }
}

export default defineConfig({
  // GitHub Pages serves the site under /<repo>/; CI sets BASE_PATH.
  base: process.env.BASE_PATH ? `${process.env.BASE_PATH.replace(/\/$/, '')}/` : '/',
  plugins: [excludeUnpublished(), react()],
})
