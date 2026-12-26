import type { ButtonHTMLAttributes } from 'react'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** `primary` is the main action, one per view. `secondary` supports it. `tertiary` is for actions that shouldn't compete. `destructive` deletes an account, and nothing else. */
  variant?: 'primary' | 'secondary' | 'tertiary' | 'destructive'
  /** `large` (56px) in forms and panels, `small` (40px) in table toolbars. */
  size?: 'large' | 'small'
  /** Takes the whole width of its container, as in forms. */
  fullWidth?: boolean
  /** Replaces the label while the action runs ("Saving…") and disables the button. Clear it also when the request fails. */
  busyLabel?: string
}

/**
 * Use it for a direct action. One primary per view.
 *
 * - The label is a verb and an object, with no full stop: "Save changes", not "Save".
 * - While it works it says what it is doing (`busyLabel`). Don't put a loader inside.
 * - If it goes to another page it is a link, not a button.
 */
export function Button({ variant = 'primary', size = 'large', fullWidth = false, busyLabel, disabled, className = '', children, ...rest }: ButtonProps) {
  const classes = ['btn', `btn-${variant}`, size === 'small' && 'is-small', fullWidth && 'is-full', className]
  return (
    <button type="button" {...rest} disabled={disabled || Boolean(busyLabel)} className={classes.filter(Boolean).join(' ')}>
      {busyLabel ?? children}
    </button>
  )
}
