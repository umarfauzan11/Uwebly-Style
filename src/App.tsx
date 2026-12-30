import { useState, useEffect } from 'react'
import { showNotification } from './services/notification'
import { PaletteIcon, TypeIcon, ComponentsIcon, ShapesIcon } from './icons'
import { Navbar } from './layout/Navbar'
import { Hero } from './layout/Hero'
import { Footer } from './layout/Footer'
import { Modals } from './layout/Modals'
import { TokensSection } from './sections/TokensSection'
import { TypographySection } from './sections/TypographySection'
import { ComponentsSection } from './sections/ComponentsSection'
import { SquircleSection } from './sections/SquircleSection'
import { FaqAndCdnSection } from './sections/FaqAndCdnSection'
import type { UweblyTheme } from './types/uwebly'

export type ActiveTab = 'tokens' | 'typography' | 'components' | 'shapes'
export type ActiveModalType = 'modalDemo' | 'bottomsheetDemo' | 'report' | 'drawer' | null
export type CopyToClipboardFn = (text: string, label?: string) => Promise<void> | void

export default function App() {
  const [theme, setTheme] = useState<UweblyTheme>('light')
  const [activeTab, setActiveTab] = useState<ActiveTab>('tokens')

  // Interactive Type Tester State
  const [typeText, setTypeText] = useState<string>('Bmdu Studio builds ultra-fast, lightweight web applications.')
  const [typeSize, setTypeSize] = useState<number>(28)
  const [typeWeight, setTypeWeight] = useState<number>(600)

  // Interactive Squircle Sandbox
  const [squircleRadius, setSquircleRadius] = useState<number>(40)

  // Interactive UI Test States
  const [isFollowing, setIsFollowing] = useState<boolean>(false)
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [activeModal, setActiveModal] = useState<ActiveModalType>(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const copyToClipboard: CopyToClipboardFn = async (text, label) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
      } else {
        const ta = document.createElement('textarea')
        ta.value = text
        ta.setAttribute('readonly', '')
        ta.style.position = 'fixed'
        ta.style.opacity = '0'
        document.body.appendChild(ta)
        ta.select()
        document.execCommand('copy')
        document.body.removeChild(ta)
      }
      showNotification(`Copied ${label || text} to clipboard!`)
    } catch {
      showNotification('Clipboard unavailable on this browser', 'error')
    }
  }

  return (
    <div className="min-h-screen bg-canvas text-text-main duration-200">
      {/* Header / Navbar */}
      <Navbar theme={theme} setTheme={setTheme} />

      {/* Hero Section */}
      <Hero copyToClipboard={copyToClipboard} />

      {/* Main Tab Navigation */}
      <div className="border-b border-border sticky top-16 z-[950] bg-bg-blur backdrop-blur-md">
        <div
          role="tablist"
          aria-label="Design System Sections"
          className="max-w-6xl mx-auto px-4 justify-center sm:px-6 flex gap-1 sm:gap-2 overflow-x-auto scrollbar-none py-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'tokens'}
            onClick={() => setActiveTab('tokens')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer shrink-0 ${
              activeTab === 'tokens'
                ? 'bg-text-main text-canvas'
                : 'text-text-sec hover:text-text-main hover:bg-hover'
            }`}
          >
            <PaletteIcon className="w-4 h-4" />
            <span className="hidden md:inline">Design Tokens</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'typography'}
            onClick={() => setActiveTab('typography')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer shrink-0 ${
              activeTab === 'typography'
                ? 'bg-text-main text-canvas'
                : 'text-text-sec hover:text-text-main hover:bg-hover'
            }`}
          >
            <TypeIcon className="w-4 h-4" />
            <span className="hidden md:inline">Typography Tester</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'components'}
            onClick={() => setActiveTab('components')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer shrink-0 ${
              activeTab === 'components'
                ? 'bg-text-main text-canvas'
                : 'text-text-sec hover:text-text-main hover:bg-hover'
            }`}
          >
            <ComponentsIcon className="w-4 h-4" />
            <span className="hidden md:inline">Components & Code</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'shapes'}
            onClick={() => setActiveTab('shapes')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer shrink-0 ${
              activeTab === 'shapes'
                ? 'bg-text-main text-canvas'
                : 'text-text-sec hover:text-text-main hover:bg-hover'
            }`}
          >
            <ShapesIcon className="w-4 h-4" />
            <span className="hidden md:inline">Squircle 40% Architecture</span>
          </button>
        </div>
      </div>

      {/* Content Body */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        {activeTab === 'tokens' && (
          <TokensSection theme={theme} copyToClipboard={copyToClipboard} />
        )}

        {activeTab === 'typography' && (
          <TypographySection
            typeText={typeText}
            setTypeText={setTypeText}
            typeSize={typeSize}
            setTypeSize={setTypeSize}
            typeWeight={typeWeight}
            setTypeWeight={setTypeWeight}
            copyToClipboard={copyToClipboard}
          />
        )}

        {activeTab === 'components' && (
          <ComponentsSection
            isFollowing={isFollowing}
            setIsFollowing={setIsFollowing}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            setActiveModal={setActiveModal}
            copyToClipboard={copyToClipboard}
          />
        )}

        {activeTab === 'shapes' && (
          <SquircleSection
            squircleRadius={squircleRadius}
            setSquircleRadius={setSquircleRadius}
          />
        )}

        <FaqAndCdnSection />
      </main>

      {/* Modals & Drawers */}
      <Modals
        activeModal={activeModal}
        setActiveModal={setActiveModal}
        copyToClipboard={copyToClipboard}
      />

      {/* Footer */}
      <Footer />
    </div>
  )
}
