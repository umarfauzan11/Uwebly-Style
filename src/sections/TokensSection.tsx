import type { CopyToClipboardFn } from '../App'
import { CopyIcon } from '../icons'
import { COLOR_GROUPS, RADII_TOKENS, MOTION_AND_Z_TOKENS, type ColorToken } from '../data/tokensData'
import type { UweblyTheme } from '../types/uwebly'

interface TokensSectionProps {
  theme: UweblyTheme
  copyToClipboard: CopyToClipboardFn
}

function resolveTokenValue(token: ColorToken, theme: UweblyTheme): string {
  if (theme === 'color-blind-dark') return token.colorBlindDark || token.dark
  if (theme === 'color-blind') return token.colorBlind || token.light
  if (theme === 'dark') return token.dark
  return token.light
}

export function TokensSection({ theme, copyToClipboard }: TokensSectionProps) {
  return (
    <div className="space-y-12">
      <div>
        <h2 className="text-xl font-bold text-text-main mb-1">Color Palette Tokens</h2>
        <p className="text-xs text-text-sec">
          Klik pada swatch kartu mana saja untuk meng-copy nama token CSS (misal: <code>var(--accent)</code>).
        </p>
      </div>

      {COLOR_GROUPS.map(group => (
        <section key={group.category} className="space-y-4">
          <h3 className="text-sm font-semibold text-text-sec tracking-wider">{group.category}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {group.tokens.map(token => {
              const activeVal = resolveTokenValue(token, theme)
              return (
                <button
                  type="button"
                  key={token.varName}
                  onClick={() => copyToClipboard(`var(${token.varName})`, token.varName)}
                  className="group w-full text-left border border-border bg-card hover:bg-hover p-3.5 rounded-xl cursor-pointer flex flex-col justify-between h-36 transition-colors"
                >
                  <div className="flex items-center justify-between w-full">
                    <div
                      className="w-10 h-10 rounded-lg border border-border shrink-0 transition-transform group-hover:scale-105"
                      style={{ backgroundColor: activeVal }}
                    />
                    <span className="text-xs font-mono text-text-sec uppercase self-start leading-none">
                      {activeVal}
                    </span>
                  </div>

                  <div className="w-full">
                    <div className="font-semibold text-xs text-text-main leading-snug truncate">{token.name}</div>
                    <div className="font-mono text-[11px] text-accent font-medium">{token.varName}</div>
                    <div className="flex items-center justify-between text-[10px] text-text-mute mt-1">
                      <span className="truncate">{token.desc}</span>
                      <span className="opacity-0 group-hover:opacity-100 text-[10px] font-mono text-text-main font-semibold flex items-center gap-1 transition-opacity">
                        <CopyIcon className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </section>
      ))}

      {/* Radius Tokens Matrix */}
      <section className="space-y-4 pt-6 border-t border-border">
        <div>
          <h2 className="text-xl font-bold text-text-main mb-1">Corner Radii Tokens</h2>
          <p className="text-xs text-text-sec">
            Karakter sudut melengkung modular yang diterapkan secara konsisten di seluruh aplikasi Bmdu.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {RADII_TOKENS.map(r => (
            <button
              type="button"
              key={r.varName}
              onClick={() => copyToClipboard(`var(${r.varName})`, r.varName)}
              className="w-full border border-border bg-card p-4 rounded-xl flex flex-col items-center text-center cursor-pointer hover:bg-hover group transition-colors"
            >
              <div
                className="w-16 h-16 border-2 border-text-main bg-[var(--text-color)] mb-3 transition-transform group-hover:scale-105 flex items-center justify-center font-mono text-[11px] font-bold text-[var(--bg-color)]"
                style={{ borderRadius: r.value }}
              >
                {r.value}
              </div>
              <div className="font-bold text-xs text-text-main">{r.name}</div>
              <div className="font-mono text-[11px] text-text-main">{r.varName}</div>
              <div className="text-[10px] text-text-mute mt-1">{r.desc}</div>
            </button>
          ))}
        </div>
      </section>

      {/* Motion, Blur & Z-Index Stack */}
      <section className="space-y-4 pt-6 border-t border-border">
        <div>
          <h2 className="text-xl font-bold text-text-main mb-1">Motion, Glass & Elevation Stack</h2>
          <p className="text-xs text-text-sec">
            Kurva spring standar Bmdu, level backdrop blur, dan hierarki z-index resmi.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {MOTION_AND_Z_TOKENS.map(item => (
            <button
              type="button"
              key={item.varName}
              onClick={() => copyToClipboard(`var(${item.varName})`, item.varName)}
              className="w-full text-left border border-border bg-card hover:bg-hover p-4 rounded-xl cursor-pointer flex items-center justify-between gap-4 transition-colors"
            >
              <div className="min-w-0">
                <div className="font-bold text-xs text-text-main">{item.name}</div>
                <div className="font-mono text-[11px] text-accent mt-0.5 truncate">{item.varName}</div>
                <div className="text-[11px] text-text-sec mt-1">{item.desc}</div>
              </div>
              <code className="text-[11px] font-mono text-text-main bg-canvas px-2.5 py-1 rounded-lg border border-border shrink-0">
                {item.value}
              </code>
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}
