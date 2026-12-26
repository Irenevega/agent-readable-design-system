import { useState } from 'react'
import { Symbol } from './Symbol'
import { Tag } from './Tag'

export interface EditionCardProps {
  year: number
  /** `null` when the count isn't known: it shows a dash. */
  bands: number | null
  /** Shown as its artist made it: never tinted or cropped to a shape. */
  poster?: string
  /** The tag only appears if the answer is yes. */
  attended?: boolean
  /** Still to come: the tag says "Going". */
  upcoming?: boolean
  href: string
}

/**
 * Use it for one past edition in the archive grid.
 *
 * - It is a link, so it can open in another tab.
 * - The poster is the only thing with colour on the screen. Its hairline turns red under the cursor.
 * - If the poster fails to load, or there never was one, a symbol takes its place.
 */
export function EditionCard({ year, bands, poster, attended = false, upcoming = false, href }: EditionCardProps) {
  const [failed, setFailed] = useState(false)
  return (
    <a className="edition-card" href={href}>
      <span className="edition-poster">
        {poster && !failed ? <img src={poster} alt={`${year} poster`} loading="lazy" onError={() => setFailed(true)} /> : <Symbol name="crosses" size={120} />}
      </span>
      <span className="edition-data">
        <span className="edition-year">{year}</span>
        {attended && <Tag tone={upcoming ? 'solid' : 'positive'}>{upcoming ? 'Going' : 'Attended'}</Tag>}
        <span className="edition-count">{bands === null ? '—' : `${bands} bands`}</span>
      </span>
    </a>
  )
}
