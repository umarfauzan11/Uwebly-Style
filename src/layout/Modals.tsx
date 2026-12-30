import { useCallback, useEffect, useRef, useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import type { ActiveModalType, CopyToClipboardFn } from '../App'
import { CloseIcon } from '../icons'

interface ModalsProps {
  activeModal: ActiveModalType
  setActiveModal: Dispatch<SetStateAction<ActiveModalType>>
  copyToClipboard: CopyToClipboardFn
}

export function Modals({ activeModal, setActiveModal, copyToClipboard }: ModalsProps) {
  const [isClosing, setIsClosing] = useState<boolean>(false)
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const isClosingRef = useRef<boolean>(false)

  const handleClose = useCallback((callback?: () => void) => {
    if (isClosingRef.current) return
    isClosingRef.current = true
    setIsClosing(true)
    closeTimerRef.current = setTimeout(() => {
      closeTimerRef.current = null
      isClosingRef.current = false
      setIsClosing(false)
      setActiveModal(null)
      if (typeof callback === 'function') callback()
    }, 200)
  }, [setActiveModal])

  useEffect(() => {
    if (!activeModal) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [activeModal, handleClose])

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    }
  }, [])

  if (!activeModal) return null

  return (
    <>
      {/* Standard Bmdu Modal Demo */}
      {activeModal === 'modalDemo' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-demo-title"
          className={`uwebly-modal-overlay active ${isClosing ? 'closing' : ''}`}
          onClick={() => handleClose()}
        >
          <div className="uwebly-modal" onClick={e => e.stopPropagation()}>
            <div className="uwebly-modal-header">
              <h3 id="modal-demo-title" className="uwebly-modal-title">Standard Bmdu Dialog</h3>
              <button
                type="button"
                aria-label="Close modal"
                className="uwebly-modal-close"
                onClick={() => handleClose()}
              >
                <CloseIcon />
              </button>
            </div>
            <div className="uwebly-modal-body space-y-2">
              <p className="font-semibold text-text-main">Konfirmasi Tindakan Penting</p>
              <p className="text-xs text-text-sec">
                Komponen modal flat border zero-shadow dengan animasi scale-in dan scale-out halus. Mendukung ukuran <code>modal-sm</code>, <code>modal-lg</code>, dan <code>modal-xl</code>.
              </p>
              <div className="p-3 border border-border rounded-xl bg-canvas-sub/40 text-xs text-text-sec">
                Tip: Kamu bisa menutup modal ini dengan menekan tombol <strong>ESC</strong> atau mengklik area backdrop luar.
              </div>
            </div>
            <div className="uwebly-modal-footer">
              <button type="button" className="uwebly-modal-btn btn-cancel" onClick={() => handleClose()}>
                Batal
              </button>
              <button
                type="button"
                className="uwebly-modal-btn btn-primary"
                onClick={() => {
                  handleClose(() => copyToClipboard('Confirmed', 'Action'))
                }}
              >
                Lanjutkan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile BottomSheet Demo */}
      {activeModal === 'bottomsheetDemo' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="bottomsheet-demo-title"
          className={`uwebly-bottomsheet-overlay active ${isClosing ? 'closing' : ''}`}
          onClick={() => handleClose()}
        >
          <div className="uwebly-bottomsheet" onClick={e => e.stopPropagation()}>
            <div className="uwebly-bottomsheet-handle"></div>
            <div className="uwebly-bottomsheet-header">
              <h3 id="bottomsheet-demo-title" className="uwebly-bottomsheet-title">Mobile BottomSheet Drawer</h3>
              <button
                type="button"
                aria-label="Close bottom sheet"
                className="uwebly-bottomsheet-close"
                onClick={() => handleClose()}
              >
                <CloseIcon />
              </button>
            </div>
            <div className="uwebly-bottomsheet-body space-y-3">
              <p className="text-xs text-text-sec">
                BottomSheet ramah sentuhan untuk perangkat mobile dan desktop dengan transisi scale dan fade halus tanpa pergeseran vertikal.
              </p>
              <div className="border border-border rounded-xl p-3 bg-canvas-sub/40 space-y-2">
                <span className="font-semibold text-xs text-text-main">Pilihan Tindakan Cepat:</span>
                <div className="flex flex-col gap-1 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      handleClose(() => copyToClipboard('Bagikan Tautan', 'Aksi'))
                    }}
                    className="w-full text-left py-2 px-3 rounded-lg hover:bg-hover text-text-main flex items-center justify-between cursor-pointer"
                  >
                    <span>Bagikan ke Sosial Media</span>
                    <span className="text-[11px] text-accent font-mono">Share</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      handleClose(() => copyToClipboard('Salin URL Halaman', 'Aksi'))
                    }}
                    className="w-full text-left py-2 px-3 rounded-lg hover:bg-hover text-text-main flex items-center justify-between cursor-pointer"
                  >
                    <span>Salin URL Halaman</span>
                    <span className="text-[11px] text-accent font-mono">Copy</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="uwebly-bottomsheet-footer">
              <button type="button" className="uwebly-modal-btn btn-cancel" onClick={() => handleClose()}>
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Report Modal */}
      {activeModal === 'report' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="report-demo-title"
          className={`report-modal-overlay active ${isClosing ? 'closing' : ''}`}
          onClick={() => handleClose()}
        >
          <div className="report-modal-container" onClick={e => e.stopPropagation()}>
            <div className="report-modal-header">
              <div className="report-modal-title">
                <h3 id="report-demo-title">Laporkan Konten</h3>
              </div>
              <button
                type="button"
                aria-label="Close report modal"
                className="report-modal-close"
                onClick={() => handleClose()}
              >
                <CloseIcon />
              </button>
            </div>
            <div className="report-modal-body">
              <p className="report-modal-subtitle">Pilih alasan pelaporan:</p>
              <div className="report-reasons-list">
                <label className="report-reason-item">
                  <input type="radio" name="reason" defaultChecked />
                  <span className="report-reason-label">Spam atau iklan tidak diinginkan</span>
                </label>
                <label className="report-reason-item">
                  <input type="radio" name="reason" />
                  <span className="report-reason-label">Pelecehan atau ujaran kebencian</span>
                </label>
              </div>
            </div>
            <div className="report-modal-footer">
              <button type="button" className="report-btn-cancel" onClick={() => handleClose()}>
                Batal
              </button>
              <button
                type="button"
                className="report-btn-submit"
                onClick={() => handleClose(() => copyToClipboard('Report submitted', 'Status'))}
              >
                Kirim Laporan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Drawer Modal */}
      {activeModal === 'drawer' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-demo-title"
          className={`message-drawer-overlay active ${isClosing ? 'closing' : ''}`}
          onClick={() => handleClose()}
        >
          <div className="message-drawer" onClick={e => e.stopPropagation()}>
            <div className="p-4 border-b border-border flex items-center justify-between">
              <h3 id="drawer-demo-title" className="font-bold text-sm text-text-main">Message Drawer Preview</h3>
              <button
                type="button"
                aria-label="Close drawer"
                onClick={() => handleClose()}
                className="p-1 rounded-lg hover:bg-hover cursor-pointer text-text-main"
              >
                <CloseIcon />
              </button>
            </div>
            <div className="p-6 text-xs text-text-sec space-y-3">
              <p>
                Ini adalah tampilan drawer geser kanan (slide-in) yang menggunakan flat border kiri{' '}
                <code>1px solid var(--border)</code> tanpa shadow sama sekali.
              </p>
              <p>Mendukung responsivitas penuh di desktop (500px) maupun layar ponsel (100% full width).</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
