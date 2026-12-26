import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Tag } from './Tag'

export interface RelatedBand {
  id: string
  name: string
  year: number
  /** The genre the two bands share: the reason it is here. */
  sharedGenre: string
}

export interface RelatedBandsProps {
  bands: RelatedBand[]
  onOpen: (id: string) => void
  /** The band they came from, when they got here through another one. */
  previous?: string
  onBack?: () => void
}

/**
 * Use it for discovery inside a band's panel.
 *
 * - Each row shows the genre the two bands share, so people see why they are related.
 * - Going from band to band leaves a "Back to…" link. Closing the panel clears the trail.
 * - Three at most. With none, the whole block disappears: there is no empty state.
 */
export function RelatedBands({ bands, onOpen, previous, onBack }: RelatedBandsProps) {
  if (!bands.length) return null
  return (
    <section className="related">
      {previous && <button type="button" className="back" onClick={onBack}><ChevronLeft size={16} aria-hidden />Back to {previous}</button>}
      <h2>Related bands</h2>
      <ul>
        {bands.slice(0, 3).map((band) => (
          <li key={band.id}>
            <button type="button" onClick={() => onOpen(band.id)}>
              <span className="related-name">{band.name} <span>({band.year})</span></span>
              <Tag>{band.sharedGenre}</Tag>
              <span className="related-more">More info<ChevronRight size={16} aria-hidden /></span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
