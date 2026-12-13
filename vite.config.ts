import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Resolves peer variant imports inside verbatim ThreeUI bundles when optional
 * sibling variants were not packaged in the targeted source JSON.
 */
function threeUiFallbackPlugin(): Plugin {
  return {
    name: 'threeui-missing-peer-fallback',
    resolveId(source, importer) {
      if (!importer || !importer.replace(/\\/g, '/').includes('/src/shaders/')) return null
      const cleanImporter = importer.split('?')[0]
      if (source.startsWith('./sources/') && source.endsWith('.html?raw')) {
        const target = path.resolve(path.dirname(cleanImporter), source.replace(/\?raw$/, ''))
        if (!existsSync(target)) return `\0threeui-empty-html:${source}`
      }
      if (source.startsWith('.')) {
        const base = path.resolve(path.dirname(cleanImporter), source)
        const exists =
          existsSync(base) ||
          existsSync(`${base}.tsx`) ||
          existsSync(`${base}.ts`) ||
          existsSync(`${base}.js`)
        if (!exists) return `\0threeui-missing-peer:${source}`
      }
      return null
    },
    load(id) {
      if (id.startsWith('\0threeui-empty-html:')) return 'export default "";'
      if (id.startsWith('\0threeui-missing-peer:')) {
        return `const Noop = () => null;
export const ShaderButtonStudy = Noop;
export const DotMatrixBackground = Noop;
export const EmeraldHorizonBackground = Noop;
export const OrbitalSphereBackground = Noop;
export const FluxVortex = Noop;
export const YosemiteSunsetScene = Noop;
export const PresidioSunsetScene = Noop;
export const LakeLouiseScene = Noop;
export default Noop;`
      }
      return null
    },
  }
}

export default defineConfig({
  plugins: [threeUiFallbackPlugin(), react(), tailwindcss()],
  server: {
    watch: {
      ignored: ['**/.impeccable/**'],
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@registry': fileURLToPath(new URL('./registry/original', import.meta.url)),
      three128: 'three',
      three165: 'three',
      'next/link': fileURLToPath(new URL('./src/lib/next-link-shim.tsx', import.meta.url)),
      'next/navigation': fileURLToPath(new URL('./src/lib/next-navigation-shim.ts', import.meta.url)),
    },
  },
})
