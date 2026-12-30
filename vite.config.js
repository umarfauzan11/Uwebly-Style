import { build, defineConfig, transformWithOxc } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const CSS_BANNER = '/*! Uwebly Style v3.2.0 | (c) 2026 Bmdu Studio | https://style.uwebly.com */\n'

function buildLibraryBundlePlugin() {
  return {
    name: 'build-uwebly-library-bundle',
    async closeBundle() {
      const distDir = path.resolve(__dirname, 'dist')

      // Compile pure Design System CSS (tokens + base + components, zero Tailwind)
      await build({
        configFile: false,
        logLevel: 'silent',
        build: {
          outDir: distDir,
          emptyOutDir: false,
          cssMinify: 'lightningcss',
          rollupOptions: {
            input: path.resolve(__dirname, 'src/uwebly.css'),
            output: {
              assetFileNames: 'uwebly.min.css',
            },
          },
        },
      })

      const mainCss = path.join(distDir, 'uwebly.min.css')
      if (fs.existsSync(mainCss)) {
        const content = fs.readFileSync(mainCss, 'utf8')
        if (!content.startsWith('/*! Uwebly Style')) {
          fs.writeFileSync(mainCss, CSS_BANNER + content)
        }
        fs.copyFileSync(mainCss, path.join(distDir, 'uwebly3.min.css'))
        fs.copyFileSync(mainCss, path.join(distDir, 'uwebly2.min.css'))
      }

      // Minify vanilla companion JS and copy .d.ts declarations
      const publicJs = path.resolve(__dirname, 'public/uwebly.min.js')
      if (fs.existsSync(publicJs)) {
        const rawJs = fs.readFileSync(publicJs, 'utf8')
        const minified = await transformWithOxc(rawJs, 'uwebly.min.js', {
          minify: true,
        })
        const outJs = path.join(distDir, 'uwebly.min.js')
        fs.writeFileSync(outJs, `/*! Uwebly Style Companion v3.2.0 | (c) 2026 Bmdu Studio */\n${minified.code}`)
        fs.copyFileSync(outJs, path.join(distDir, 'uwebly3.min.js'))
      }

      const dtsSrc = path.resolve(__dirname, 'src/types/uwebly.d.ts')
      if (fs.existsSync(dtsSrc)) {
        fs.copyFileSync(dtsSrc, path.join(distDir, 'uwebly.d.ts'))
      }

      console.log('[build] Emitted pure uwebly.min.css, uwebly3.min.css, uwebly2.min.css, minified uwebly.min.js, uwebly3.min.js, and uwebly.d.ts')
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), buildLibraryBundlePlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  server: {
    port: 1121,
    host: true,
    cors: true,
  },
  preview: {
    port: 4173,
    host: true,
    cors: true,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    cssCodeSplit: false,
    target: 'es2022',
    assetsDir: 'assets',
    rollupOptions: {
      input: path.resolve(__dirname, 'index.html'),
      output: {
        entryFileNames: 'assets/[name]-[hash].js',
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: (assetInfo) => {
          const name = assetInfo.name || ''
          if (name.endsWith('.css')) {
            return 'assets/showcase-[hash].css'
          }
          return 'assets/[name][extname]'
        },
      },
    },
    sourcemap: false,
  },
})
