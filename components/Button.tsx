import type { ButtonHTMLAttributes } from 'react'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** `primary` is the main action, one per view. `secondary` supports it. `tertiary` is for actions that shouldn't compete. */
  variant?: 'primary' | 'secondary' | 'tertiary'
  /** `large` (56px) in forms and panels, `small` (40px) in table toolbars. */
  size?: 'large' | 'small'
  /** Takes the whole width of its container, as in forms. */
  fullWidth?: boolean
  /** Replaces the label while the action runs ("Saving…") and disables the button. Clear it also when the request fails. */
  busyLabel?: string
}

/** A direct action. The label is a verb and an object, with no full stop: "Save changes". */
export function Button({ variant = 'primary', size = 'large', fullWidth = false, busyLabel, disabled, className = '', children, ...rest }: ButtonProps) {
  const classes = ['btn', `btn-${variant}`, size === 'small' && 'is-small', fullWidth && 'is-full', className]
  return (
    <button type="button" {...rest} disabled={disabled || Boolean(busyLabel)} className={classes.filter(Boolean).join(' ')}>
      {busyLabel ?? children}
    </button>
  )
}
