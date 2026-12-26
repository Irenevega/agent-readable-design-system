import { useEffect, useRef } from 'react'

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * What the side panel, the dialog and the search share: focus goes in, stays
 * inside and returns; Esc closes; the page behind doesn't scroll.
 */
export function useModal<T extends HTMLElement>(onClose: () => void) {
  const box = useRef<T>(null)
  // In a ref, so a new `onClose` on every render doesn't steal the focus back.
  const close = useRef(onClose)
  close.current = onClose

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null
    const element = box.current!
    ;(element.querySelector<HTMLElement>('[data-autofocus]') ?? element).focus()

    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') return close.current()
      if (e.key !== 'Tab') return
      const items = [...element.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((item) => item.offsetParent !== null)
      const [first, last] = [items[0], items.at(-1)]
      const at = document.activeElement
      if (!first || (e.shiftKey && (at === first || at === element))) {
        e.preventDefault()
        last?.focus()
      } else if (!e.shiftKey && at === last) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKey)
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
      before?.focus?.()
    }
  }, [])

  return box
}
