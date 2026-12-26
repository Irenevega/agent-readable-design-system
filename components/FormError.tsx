import { TriangleAlert } from 'lucide-react'

export interface FormErrorProps {
  /** One sentence, no jargon, no blame: "The passwords don't match." Nothing is drawn without it. */
  message: string | null | undefined
  /** To link it to its field with `aria-describedby`. */
  id?: string
}

/**
 * Use it for something that failed, below a form or after an action.
 *
 * - The text always has the alert icon on its left. Colour is never the only signal.
 * - It is announced as it appears (`role="alert"`). Success messages use `role="status"`.
 */
export function FormError({ message, id }: FormErrorProps) {
  if (!message) return null
  return (
    <p className="form-message is-error" id={id} role="alert">
      <TriangleAlert size={20} strokeWidth={1.75} aria-hidden />
      {message}
    </p>
  )
}
