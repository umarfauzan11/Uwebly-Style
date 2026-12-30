import type { Dispatch, SetStateAction } from 'react'
import { SunIcon, MoonIcon, EyeIcon } from '../icons'
import type { UweblyTheme } from '../types/uwebly'

interface NavbarProps {
  theme: UweblyTheme
  setTheme: Dispatch<SetStateAction<UweblyTheme>>
}

export function Navbar({ theme, setTheme }: NavbarProps) {
  const isDark = theme === 'dark' || theme === 'color-blind-dark'
  const isColorBlind = theme === 'color-blind' || theme === 'color-blind-dark'

  const toggleLightDark = () => {
    if (isColorBlind) {
      setTheme(isDark ? 'color-blind' : 'color-blind-dark')
    } else {
      setTheme(isDark ? 'light' : 'dark')
    }
  }

  const toggleColorBlind = () => {
    if (isColorBlind) {
      setTheme(isDark ? 'dark' : 'light')
    } else {
      setTheme(isDark ? 'color-blind-dark' : 'color-blind')
    }
  }

  return (
    <header className="sticky top-0 z-[1000] border-b border-border bg-canvas/95 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Logo tumpuk 3 ke kanan */}
          <div className="flex items-center -space-x-4">
            <img
              src="/favicon.svg"
              alt="Uwebly"
              className="w-8 h-8 rounded-[40%] ring-1 ring-border relative z-30"
            />
            <img
              src="https://barticle.uwebly.com/assets/barticle/favicon.svg"
              alt="Barticle"
              className="w-8 h-8 rounded-[40%] ring-1 ring-border relative z-20"
            />
            <img
              src="https://velora.uwebly.com/assets/favicon.svg"
              alt="Velora"
              className="w-8 h-8 rounded-[40%] ring-1 ring-border relative z-10"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-base text-text-main">
                .Style
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-input text-text-sec border border-border">
            v3.2.0
          </span>

          {/* Theme Switcher: Light/Dark + Color-Blind Accessibility */}
          <div className="flex items-center gap-1 p-1 rounded-xl border border-border bg-input">
            <button
              type="button"
              onClick={toggleColorBlind}
              aria-pressed={isColorBlind}
              className={`flex items-center gap-1.5 px-2.5 h-7 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                isColorBlind
                  ? 'bg-text-main text-canvas'
                  : 'text-text-sec hover:text-text-main hover:bg-hover'
              }`}
              title={isColorBlind ? 'Matikan Mode Color-Blind' : 'Aktifkan Mode Color-Blind'}
            >
              <EyeIcon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Color-Blind</span>
            </button>

            <button
              type="button"
              onClick={toggleLightDark}
              className="flex items-center justify-center w-7 h-7 rounded-lg text-text-sec hover:text-text-main hover:bg-hover cursor-pointer transition-colors"
              title={isDark ? 'Ganti ke Mode Terang' : 'Ganti ke Mode Gelap'}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? <SunIcon className="w-4 h-4" /> : <MoonIcon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
