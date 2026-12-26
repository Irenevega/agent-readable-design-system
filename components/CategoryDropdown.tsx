import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import { createPortal } from 'react-dom'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { CATEGORIES, type Category } from './categories'
import { CategoryGlyph } from './icons'

export interface CategoryDropdownProps {
  /** `null` while the band is unclassified. */
  value: Category | null
  onChange: (next: Category | null) => void
  /** The button names its band: "Category for Moth Parliament: Select". */
  bandName: string
}

/**
 * Use it for sorting a band from a table row into Sacred, Worth it, Maybe or Nope.
 *
 * - Empty, it is an outline that says "Select". Once chosen, it takes the category's ink, its symbol and its name.
 * - Choosing the current option again only closes the menu. "Unclassified" is what clears it.
 * - The menu opens above everything, so the table never cuts it off, and goes up when there is no room below.
 * - Keyboard: arrows move and wrap around, Home and End go to the ends, Esc and Tab close, and focus returns to the button.
 */
export function CategoryDropdown({ value, onChange, bandName }: CategoryDropdownProps) {
  const [open, setOpen] = useState(false)
  const [place, setPlace] = useState<{ top: number; left: number } | null>(null)
  const button = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLDivElement>(null)
  const current = CATEGORIES.find((c) => c.value === value)

  // Measured before painting: below the button, or above it if it doesn't fit.
  useLayoutEffect(() => {
    if (!open || !button.current || !menu.current) return
    const box = button.current.getBoundingClientRect()
    const height = menu.current.offsetHeight
    const below = box.bottom + 4
    setPlace({ left: box.left, top: below + height <= window.innerHeight - 8 ? below : Math.max(8, box.top - 4 - height) })
  }, [open])

  useEffect(() => {
    if (!open || !place) return
    const selected = menu.current?.querySelector<HTMLElement>('[aria-selected="true"]')
    selected?.focus()
  }, [open, place])

  useEffect(() => {
    if (!open) return
    const outside = (e: MouseEvent) => {
      const target = e.target as Node
      if (!button.current?.contains(target) && !menu.current?.contains(target)) close(false)
    }
    const scrolled = () => close(false)
    document.addEventListener('mousedown', outside)
    window.addEventListener('scroll', scrolled, true)
    return () => {
      document.removeEventListener('mousedown', outside)
      window.removeEventListener('scroll', scrolled, true)
    }
  }, [open])

  function close(refocus = true) {
    setOpen(false)
    setPlace(null)
    if (refocus) button.current?.focus()
  }

  function pick(next: Category | null) {
    if (next !== value) onChange(next)
    close()
  }

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape' || e.key === 'Tab') {
      e.preventDefault()
      e.stopPropagation()
      return close()
    }
    const items = [...menu.current!.querySelectorAll<HTMLElement>('[role="option"]')]
    const at = items.indexOf(document.activeElement as HTMLElement)
    const next = { Home: 0, End: items.length - 1, ArrowDown: (at + 1) % items.length, ArrowUp: (at - 1 + items.length) % items.length }[e.key]
    if (next === undefined) return
    e.preventDefault()
    items[next].focus()
  }

  return (
    <>
      <button
        ref={button}
        type="button"
        className={`category ${value ? `is-${value}` : ''}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Category for ${bandName}: ${current?.label ?? 'Select'}`}
        onClick={() => (open ? close() : setOpen(true))}
      >
        {value && <CategoryGlyph category={value} />}
        <span className="category-label">{current?.label ?? 'Select'}</span>
        {open ? <ChevronUp size={20} aria-hidden /> : <ChevronDown size={20} aria-hidden />}
      </button>
      {open &&
        createPortal(
          <div ref={menu} className="menu" role="listbox" aria-label="Category" style={place ?? { visibility: 'hidden' }} onKeyDown={onKeyDown}>
            {CATEGORIES.map((option) => (
              <button key={option.value} type="button" role="option" aria-selected={option.value === value} onClick={() => pick(option.value)}>
                <CategoryGlyph category={option.value} />
                {option.label}
              </button>
            ))}
            <button type="button" role="option" className="menu-clear" aria-selected={value === null} onClick={() => pick(null)}>
              Unclassified
            </button>
          </div>,
          document.body,
        )}
    </>
  )
}
