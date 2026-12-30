export function Footer() {
  return (
    <footer className="border-t border-border py-8 mt-16 bg-canvas-sub/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-sec">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-bold text-text-main">Bmdu Studio</span>
          <span>•</span>
          <span>Uwebly Style v3.2.0</span>
          <span>•</span>
          <span>Maintained by UFauzan</span>
        </div>
        <nav aria-label="Ecosystem & Documentation Links" className="flex items-center gap-4 flex-wrap">
          <a href="/llms.txt" target="_blank" rel="noreferrer" className="hover:text-text-main">Panduan untuk AI</a>
          <a href="https://bmdu-rules.uwebly.com/" target="_blank" rel="noreferrer" className="hover:text-text-main">Legal &amp; Rules CDN</a>
          <a href="https://uwebly.com" target="_blank" rel="noreferrer" className="hover:text-text-main">Uwebly.com</a>
          <a href="https://umessage.uwebly.com" target="_blank" rel="noreferrer" className="hover:text-text-main">UMessage</a>
          <a href="https://velora.uwebly.com" target="_blank" rel="noreferrer" className="hover:text-text-main">Velora</a>
        </nav>
      </div>
    </footer>
  )
}
