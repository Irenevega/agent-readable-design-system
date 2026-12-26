import { useId, type InputHTMLAttributes, type ReactNode } from 'react'
import { FormError } from './FormError'

export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'className'> {
  /** Always visible: a placeholder disappears on typing. */
  label: string
  /** One sentence, no jargon and no blame. It turns the border red and shows the message with its icon. */
  error?: string
  /** The value has been checked and is right. */
  success?: boolean
  /** An icon before the text, as in a search. Decorative. */
  leading?: ReactNode
  /** An icon button after the text: clear, or show the password. It needs its own name. */
  trailing?: ReactNode
}

/**
 * Use it for one line of text.
 *
 * - The label is always visible and linked to the field.
 * - Set `autoComplete` to its purpose: `email`, `current-password`, `new-password`.
 * - A read-only field is data, not a control: it doesn't react to the cursor, but the keyboard reaches it.
 */
export function TextField({ label, error, success = false, leading, trailing, disabled, readOnly, ...rest }: TextFieldProps) {
  const id = useId()
  const state = error ? 'is-error' : success ? 'is-success' : disabled ? 'is-disabled' : readOnly ? 'is-readonly' : ''
  return (
    <div className="field">
      <label className="field-label" htmlFor={id}>{label}</label>
      <div className={`input-field ${state}`}>
        {leading}
        <input type="text" {...rest} id={id} disabled={disabled} readOnly={readOnly} aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-error` : undefined} />
        {trailing}
      </div>
      <FormError message={error} id={`${id}-error`} />
    </div>
  )
}
