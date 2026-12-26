import type { ReactNode } from 'react'
import { Info, X } from 'lucide-react'

export interface AlertProps {
  /** Names the fact. */
  title: string
  children?: ReactNode
}

/**
 * Use it for information that stays on the page. It is not a notification that disappears.
 *
 * - The title names the fact.
 * - For something that failed, use `FormError`.
 */
export function Alert({ title, children }: AlertProps) {
  return (
    <div className="alert" role="note">
      <Info size={24} strokeWidth={1.75} aria-hidden />
      <div className="alert-body">
        <p className="alert-title">{title}</p>
        {children != null && <p>{children}</p>}
      </div>
    </div>
  )
}

export interface InlineAlertProps {
  /** One sentence. */
  children: ReactNode
  /** Leave it out if the action leads nowhere. */
  actionLabel?: string
  onAction?: () => void
  onDismiss: () => void
}

/** One sentence that can be closed, with an optional action. */
export function InlineAlert({ children, actionLabel, onAction, onDismiss }: InlineAlertProps) {
  return (
    <div className="alert is-inline" role="note">
      <Info size={24} strokeWidth={1.75} aria-hidden />
      <p className="alert-body">
        {children}
        {actionLabel && onAction && <> <button type="button" className="alert-action" onClick={onAction}>{actionLabel}</button></>}
      </p>
      <button type="button" className="alert-close" aria-label="Dismiss" onClick={onDismiss}>
        <X size={16} aria-hidden />
      </button>
    </div>
  )
}
