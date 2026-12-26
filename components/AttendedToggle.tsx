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
 */
export function AttendedToggle({ attended, upcoming = false, onChange }: AttendedToggleProps) {
  return (
    <div className={upcoming ? 'attended is-upcoming' : 'attended'} role="radiogroup" aria-label="Attendance">
      <button type="button" role="radio" className="is-yes" aria-checked={attended === true} onClick={() => onChange(true)}>
        {upcoming ? 'Going' : 'Attended'}
      </button>
      <button type="button" role="radio" className="is-no" aria-checked={attended === false} onClick={() => onChange(false)}>
        {upcoming ? 'Not going' : 'Unattended'}
      </button>
    </div>
  )
}
