import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '..')
const DIST_DIR = path.join(ROOT_DIR, 'dist')

function sha384Sri(filePath) {
  const buf = fs.readFileSync(filePath)
  const hash = crypto.createHash('sha384').update(buf).digest('base64')
  return `sha384-${hash}`
}

function main() {
  const required = [
    'uwebly.min.css',
    'uwebly2.min.css',
    'uwebly3.min.css',
    'uwebly.min.js',
    'uwebly3.min.js',
    'uwebly.d.ts',
    'llms.txt',
    'robots.txt',
    'sitemap.xml',
    '_headers',
    'rules/index.html',
    'rules/robots.txt',
    'rules/sitemap.xml',
  ]

  let errors = 0
  for (const rel of required) {
    const full = path.join(DIST_DIR, rel)
    if (!fs.existsSync(full)) {
      console.error(`[verify:dist] Missing required build artifact: dist/${rel}`)
      errors += 1
    }
  }

  for (const htmlRel of ['index.html', 'rules/index.html']) {
    const htmlPath = path.join(DIST_DIR, htmlRel)
    if (fs.existsSync(htmlPath)) {
      const html = fs.readFileSync(htmlPath, 'utf8')
      const matches = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)]
      if (matches.length === 0) {
        console.error(`[verify:dist] Missing JSON-LD block in dist/${htmlRel}`)
        errors += 1
      }
      for (const match of matches) {
        try {
          JSON.parse(match[1])
        } catch (err) {
          console.error(`[verify:dist] Invalid JSON-LD syntax in dist/${htmlRel}: ${err.message}`)
          errors += 1
        }
      }
    }
  }

  const pureCssPath = path.join(DIST_DIR, 'uwebly3.min.css')
  let cssSri = ''
  if (fs.existsSync(pureCssPath)) {
    const css = fs.readFileSync(pureCssPath, 'utf8')
    if (css.includes('--tw-') || css.includes('tailwindcss')) {
      console.error('[verify:dist] Pure CDN CSS contains unexpected Tailwind internal markers (--tw- / tailwindcss)')
      errors += 1
    }
    cssSri = sha384Sri(pureCssPath)
    const sizeKb = (Buffer.byteLength(css, 'utf8') / 1024).toFixed(2)
    console.log(`[verify:dist] dist/uwebly3.min.css size: ${sizeKb} KB | SRI: ${cssSri}`)
  }

  const pureJsPath = path.join(DIST_DIR, 'uwebly3.min.js')
  let jsSri = ''
  if (fs.existsSync(pureJsPath)) {
    const js = fs.readFileSync(pureJsPath, 'utf8')
    jsSri = sha384Sri(pureJsPath)
    const sizeKb = (Buffer.byteLength(js, 'utf8') / 1024).toFixed(2)
    console.log(`[verify:dist] dist/uwebly3.min.js  size: ${sizeKb} KB | SRI: ${jsSri}`)
  }

  const sriTargets = ['src/layout/Hero.tsx', 'README.md', 'llms.txt', 'public/llms.txt']
  for (const rel of sriTargets) {
    const content = fs.readFileSync(path.join(ROOT_DIR, rel), 'utf8')
    if (cssSri && !content.includes(cssSri)) {
      console.error(`[verify:dist] CSS SRI hash mismatch in ${rel}. Expected ${cssSri}`)
      errors += 1
    }
    if (jsSri && !content.includes(jsSri)) {
      console.error(`[verify:dist] JS SRI hash mismatch in ${rel}. Expected ${jsSri}`)
      errors += 1
    }
  }

  const rootLlms = path.join(ROOT_DIR, 'llms.txt')
  const pubLlms = path.join(ROOT_DIR, 'public/llms.txt')
  if (fs.existsSync(rootLlms) && fs.existsSync(pubLlms)) {
    const a = fs.readFileSync(rootLlms, 'utf8')
    const b = fs.readFileSync(pubLlms, 'utf8')
    if (a !== b) {
      console.error('[verify:dist] llms.txt and public/llms.txt are out of sync!')
      errors += 1
    }
  }

  if (errors > 0) {
    process.exit(1)
  }
  console.log('[verify:dist] All distribution checks passed.')
}

main()
