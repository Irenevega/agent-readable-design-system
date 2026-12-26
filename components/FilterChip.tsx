import type { ReactNode } from 'react'
import { X } from 'lucide-react'

export interface FilterChipProps {
  /** One or two words. */
  label: string
  /** The filter is on: solid light. */
  active?: boolean
  /** Puts the filter on. Leave it out when the chip can only be removed. */
  onClick?: () => void
  /** Shows a cross that takes the filter off. */
  onRemove?: () => void
  /** An icon before the label. */
  leading?: ReactNode
}

/**
 * Use it for adding or removing a table filter.
 *
 * - It looks like a tag and does a different job: a tag is never interactive.
 * - Each cross names its filter ("Remove Friday filter"), because several can be on at once.
 * - The focus ring goes around the whole chip, not only the part that can be pressed.
 */
export function FilterChip({ label, active = false, onClick, onRemove, leading }: FilterChipProps) {
  return (
    <span className={active ? 'chip is-active' : 'chip'}>
      {leading}
      {onClick ? <button type="button" aria-pressed={active} onClick={onClick}>{label}</button> : <span>{label}</span>}
      {onRemove && (
        <button type="button" aria-label={`Remove ${label} filter`} onClick={onRemove}>
          <X size={16} aria-hidden />
        </button>
      )}
    </span>
  )
}
