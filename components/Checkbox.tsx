import type { ReactNode } from 'react'

export interface CheckboxProps {
  checked: boolean
  onChange: (next: boolean) => void
  disabled?: boolean
  /** Says what happens when it is on: "Hide Nopes". */
  children: ReactNode
}

/**
 * Use it for turning an option on or off.
 *
 * - Never ticked by default.
 * - The whole label can be clicked, not only the square.
 * - To choose one of several, use radio buttons or a dropdown.
 */
export function Checkbox({ checked, onChange, disabled, children }: CheckboxProps) {
  return (
    <button type="button" role="checkbox" className="checkbox" aria-checked={checked} disabled={disabled} onClick={() => onChange(!checked)}>
      <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" aria-hidden>
        <rect x="2" y="2" width="16" height="16" strokeWidth="1.25" />
        {checked && <path d="M5.5 5.5l9 9M14.5 5.5l-9 9" strokeWidth="2" />}
      </svg>
      {children}
    </button>
  )
}
