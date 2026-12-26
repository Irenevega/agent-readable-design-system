import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { useModal } from './useModal'

export interface SidePanelProps {
  /** What a screen reader hears when it opens: "Moth Parliament". */
  label: string
  /** `wide` (834px) for a band, `narrow` (511px) for the account. On a phone both take the whole width. */
  width?: 'wide' | 'narrow'
  onClose: () => void
  children: ReactNode
}

/**
 * Use it for detail that shouldn't take people away from where they are: a band's page, the account.
 *
 * - Render it only while it is open.
 * - Esc, the cross and a click on the scrim close it. Focus returns to whatever opened it.
 * - The page behind doesn't scroll.
 * - Don't open a dialog on top. Replace the content of the panel.
 */
export function SidePanel({ label, width = 'wide', onClose, children }: SidePanelProps) {
  const box = useModal<HTMLDivElement>(onClose)
  return createPortal(
    <div className="modal is-side">
      <div className="modal-scrim" onClick={onClose} />
      <div ref={box} className={`side-panel is-${width}`} role="dialog" aria-modal="true" aria-label={label} tabIndex={-1}>
        <button type="button" className="icon-button is-outlined" aria-label="Close panel" onClick={onClose}>
          <X size={20} aria-hidden />
        </button>
        {children}
      </div>
    </div>,
    document.body,
  )
}
