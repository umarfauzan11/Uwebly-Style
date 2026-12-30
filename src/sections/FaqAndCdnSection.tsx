import { useState } from 'react'

interface FaqItem {
  question: string
  answer: string
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Bagaimana cara memasang Uwebly Style CSS dan JS via CDN?',
    answer:
      'Sematkan tag <link rel="stylesheet"> ke https://style.uwebly.com/uwebly3.min.css (50.26 KB CSS murni bebas Tailwind) dan tag <script defer> ke https://style.uwebly.com/uwebly.min.js (15.63 KB) lengkap dengan hash SRI SHA-384 pada dokumen HTML Anda.',
  },
  {
    question: 'Mengapa Bmdu Studio memakai avatar squircle 40% dan arsitektur zero-shadow?',
    answer:
      'Standar border-radius 40% (--radius-avatar) menjaga sudut wajah atau ikon tidak terpotong seperti lingkaran penuh 50%, sementara arsitektur tanpa box-shadow memakai garis tegas 1px solid var(--border) sehingga rendering tetap konsisten dan ringan.',
  },
  {
    question: 'Apa perbedaan domain style.uwebly.com dan bmdu-rules.uwebly.com?',
    answer:
      'Kedua domain dipublikasikan dari repositori Uwebly-Style yang sama: style.uwebly.com melayani aset desain, CSS/JS CDN, uwebly.d.ts, dan llms.txt, sedangkan bmdu-rules.uwebly.com menjadi subdomain kanonis untuk 10 dokumen legal Markdown resmi.',
  },
  {
    question: 'Tema warna apa saja yang didukung oleh Uwebly Style v3.2.0?',
    answer:
      'Uwebly Style mendukung empat tema bawaan melalui atribut data-theme pada root HTML: light, dark, color-blind, dan color-blind-dark yang masing-masing menyediakan palet kontras tinggi serta dukungan tombol toggle otomatis.',
  },
]

const CDN_ARTIFACTS = [
  {
    artifact: 'uwebly3.min.css',
    domain: 'style.uwebly.com',
    size: '50.26 KB',
    purpose: 'Design tokens + seluruh komponen UI murni (tanpa Tailwind Preflight)',
    href: 'https://style.uwebly.com/uwebly3.min.css',
  },
  {
    artifact: 'uwebly.min.js',
    domain: 'style.uwebly.com',
    size: '15.63 KB',
    purpose: 'Engine JS vanilla interaktif untuk Modal, Confirm, BottomSheet, Dropdown, Tabs & Theme',
    href: 'https://style.uwebly.com/uwebly.min.js',
  },
  {
    artifact: 'uwebly.d.ts',
    domain: 'style.uwebly.com',
    size: 'TypeScript',
    purpose: 'Deklarasi tipe global window.Uwebly & tema resmi untuk IDE/TypeScript',
    href: 'https://style.uwebly.com/uwebly.d.ts',
  },
  {
    artifact: 'llms.txt',
    domain: 'style.uwebly.com',
    size: 'Markdown',
    purpose: 'Panduan arsitektur terstruktur untuk AI Coding Assistant & LLM crawler',
    href: '/llms.txt',
  },
  {
    artifact: 'Legal & Rules Hub',
    domain: 'bmdu-rules.uwebly.com',
    size: '10 Dokumen .md',
    purpose: 'Single Source of Truth Terms of Service & Privacy Policy seluruh produk Bmdu',
    href: 'https://bmdu-rules.uwebly.com/',
  },
]

export function FaqAndCdnSection() {
  const [openIndices, setOpenIndices] = useState<number[]>([0])

  const toggleFaq = (idx: number) => {
    setOpenIndices((prev) => (prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]))
  }

  return (
    <section aria-labelledby="ecosystem-cdn-overview" className="mt-16 pt-12 border-t border-border space-y-12">
      {/* Structured CDN & Dual-Domain Matrix (GEO + AEO Table) */}
      <div className="space-y-4">
        <div>
          <h2 id="ecosystem-cdn-overview" className="text-xl font-bold text-text-main mb-1">
            Distribusi Aset CDN
          </h2>
          <p className="text-xs text-text-sec">
            <strong>Uwebly-Style v3.2.0</strong> melayani portal design system{' '}
            <code>style.uwebly.com</code> dan subdomain dokumen legal resmi{' '}
            <a
              href="https://bmdu-rules.uwebly.com/"
              target="_blank"
              rel="noreferrer"
              className="underline text-text-main"
            >
              bmdu-rules.uwebly.com
            </a>
            .
          </p>
        </div>

        <div className="uwebly-table-wrap">
          <table className="uwebly-table">
            <thead>
              <tr>
                <th>Endpoint</th>
                <th>Domain Resmi</th>
                <th>Ukuran / Format</th>
                <th>Fungsi Utama</th>
              </tr>
            </thead>
            <tbody>
              {CDN_ARTIFACTS.map((row) => (
                <tr key={row.artifact}>
                  <td className="font-mono text-xs font-semibold">
                    <a href={row.href} target="_blank" rel="noreferrer" className="hover:underline">
                      {row.artifact}
                    </a>
                  </td>
                  <td className="font-mono text-xs">{row.domain}</td>
                  <td className="text-xs">{row.size}</td>
                  <td className="text-xs text-text-sec">{row.purpose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Answer-First FAQ Section */}
      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-text-main mb-1">Pertanyaan Umum Seputar Uwebly Style</h2>
          <p className="text-xs text-text-sec">
            Jawaban ringkas berbasis arsitektur resmi Bmdu Studio untuk developer maupun AI assistant.
          </p>
        </div>

        <div className="uwebly-accordion">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndices.includes(idx)
            return (
              <article key={item.question} className={`uwebly-accordion-item ${isOpen ? 'open' : ''}`}>
                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(idx)}
                    className="uwebly-accordion-header"
                  >
                    <span className="uwebly-accordion-title">{item.question}</span>
                    <svg
                      className="uwebly-accordion-chevron"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                </h3>
                <div className="uwebly-accordion-collapse">
                  <div className="uwebly-accordion-body">{item.answer}</div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
