import { useId, type InputHTMLAttributes } from 'react'
import { TriangleAlert } from 'lucide-react'

export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'className'> {
  /** Always visible: a placeholder disappears on typing. */
  label: string
  /** One sentence, no jargon and no blame. It turns the border red and shows the message with its icon. */
  error?: string
  /** The value has been checked and is right. */
  success?: boolean
}

/** One line of text, with its label above and its error below. Set `autoComplete` to its purpose. */
export function TextField({ label, error, success = false, disabled, readOnly, ...rest }: TextFieldProps) {
  const id = useId()
  const state = error ? 'is-error' : success ? 'is-success' : disabled ? 'is-disabled' : readOnly ? 'is-readonly' : ''
  return (
    <div className="field">
      <label className="field-label" htmlFor={id}>{label}</label>
      <div className={`input-field ${state}`}>
        <input type="text" {...rest} id={id} disabled={disabled} readOnly={readOnly} aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-error` : undefined} />
      </div>
      {error && (
        <p className="form-message is-error" id={`${id}-error`} role="alert">
          <TriangleAlert size={20} strokeWidth={1.75} aria-hidden />
          {error}
        </p>
      )}
    </div>
  )
}
