import { useId, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { useModal } from './useModal'

export interface DialogProps {
  /** Names the task or asks the question. */
  title: string
  onClose: () => void
  /** Put `data-autofocus` on the most useful element and it gets the focus first. */
  children: ReactNode
}

/**
 * Use it for a short task or decision in the centre of the screen.
 *
 * - Render it only while it is open.
 * - Never open one on top of another panel.
 * - If it needs to scroll, it isn't short: use a `SidePanel`.
 */
export function Dialog({ title, onClose, children }: DialogProps) {
  const box = useModal<HTMLDivElement>(onClose)
  const id = useId()
  return createPortal(
    <div className="modal">
      <div className="modal-scrim" onClick={onClose} />
      <div ref={box} className="dialog" role="dialog" aria-modal="true" aria-labelledby={id} tabIndex={-1}>
        <h2 id={id}>{title}</h2>
        {children}
        <button type="button" className="icon-button" aria-label="Close" onClick={onClose}>
          <X size={20} aria-hidden />
        </button>
      </div>
    </div>,
    document.body,
  )
}
