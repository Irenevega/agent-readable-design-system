import { useRef, type KeyboardEvent } from 'react'

export interface AttendedToggleProps {
  /** `undefined` while the answer loads: neither is marked, so it never shows a "no" that isn't true. */
  attended: boolean | undefined
  /** The edition hasn't happened yet: it changes the words and drops the colour. */
  upcoming?: boolean
  onChange: (next: boolean) => void
}

/**
 * Use it for marking whether you went to an edition.
 *
 * - Set `upcoming` for an edition still to come. "Attended" makes no sense there: it is an intention, not a memory.
 * - Past answers are in colour, future ones are not.
 * - Keyboard: one tab stop, and the arrows move between the two.
 */
export function AttendedToggle({ attended, upcoming = false, onChange }: AttendedToggleProps) {
  const box = useRef<HTMLDivElement>(null)

  // With only two options, every arrow leads to the other one.
  function onKeyDown(e: KeyboardEvent) {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return
    e.preventDefault()
    const [first, second] = box.current!.querySelectorAll('button')
    const toFirst = document.activeElement === second
    ;(toFirst ? first : second).focus()
    onChange(toFirst)
  }

  return (
    <div ref={box} onKeyDown={onKeyDown} className={upcoming ? 'attended is-upcoming' : 'attended'} role="radiogroup" aria-label="Attendance">
      <button type="button" role="radio" className="is-yes" aria-checked={attended === true} tabIndex={attended === false ? -1 : 0} onClick={() => onChange(true)}>
        {upcoming ? 'Going' : 'Attended'}
      </button>
      <button type="button" role="radio" className="is-no" aria-checked={attended === false} tabIndex={attended === false ? 0 : -1} onClick={() => onChange(false)}>
        {upcoming ? 'Not going' : 'Unattended'}
      </button>
    </div>
  )
}
