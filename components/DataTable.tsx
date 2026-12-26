import type { ReactNode } from 'react'
import { Button } from './Button'
import { CATEGORIES, type Category } from './categories'
import { CategoryDropdown } from './CategoryDropdown'
import { Flag } from './Flag'
import { FormError } from './FormError'
import { CategoryGlyph, SortArrows } from './icons'
import { RotatingLoader } from './RotatingLoader'
import { Tag } from './Tag'

export interface Band {
  id: string
  name: string
  /** ISO code, or several with a slash. `null` if nobody has checked it. */
  country: string | null
  genres: string[]
  day: string | null
  category: Category | null
}

export type SortKey = 'name' | 'country' | 'day' | 'category'
export type Sort = { key: SortKey; direction: 'asc' | 'desc' } | null

/** Ascending, descending, unsorted. */
export function nextSort(sort: Sort, key: SortKey): Sort {
  if (sort?.key !== key) return { key, direction: 'asc' }
  return sort.direction === 'asc' ? { key, direction: 'desc' } : null
}

export interface DataTableProps {
  /** Names the table for a screen reader: "Lineup". */
  label: string
  bands: Band[]
  /** All of them are required in a real screen: a table that only knows how to be full is not finished. */
  status?: 'ready' | 'loading' | 'error'
  /** With `status="error"`. */
  onRetry?: () => void
  sort: Sort
  onSort: (next: Sort) => void
  onClassify: (id: string, category: Category | null) => void
  /** Opens the side panel. */
  onOpen: (id: string) => void
}

const Missing = () => <span className="missing">—</span>
const Genres = ({ genres }: { genres: string[] }) =>
  genres.length ? <span className="tags">{genres.map((genre) => <Tag key={genre}>{genre}</Tag>)}</span> : <Missing />

/**
 * Use it for the list of bands in an edition.
 *
 * - Headers sort in a cycle: ascending, descending, unsorted.
 * - Only the band's name opens its panel, so the row doesn't look like one big button.
 * - Missing data shows a dash. Never fill it with a guess.
 * - Below 768px each band is a card, with its four categories always in sight. Nothing scrolls sideways.
 */
export function DataTable({ label, bands, status = 'ready', onRetry, sort, onSort, onClassify, onOpen }: DataTableProps) {
  if (status === 'loading') return <RotatingLoader label="Loading the bands…" />
  if (status === 'error') {
    return (
      <div className="table-message">
        <FormError message="We couldn’t load the bands." />
        <Button variant="secondary" size="small" onClick={onRetry}>Try again</Button>
      </div>
    )
  }
  if (!bands.length) return <p className="table-message">No bands match these filters.</p>

  const header = (text: ReactNode, key?: SortKey) => {
    const direction = key && sort?.key === key ? sort.direction : null
    return (
      <th scope="col" aria-sort={key && (direction === 'asc' ? 'ascending' : direction === 'desc' ? 'descending' : 'none')}>
        {key ? <button type="button" onClick={() => onSort(nextSort(sort, key))}>{text}<SortArrows direction={direction} /></button> : text}
      </th>
    )
  }

  return (
    <>
      <table className="table" aria-label={label}>
        <thead>
          <tr>{header('Band', 'name')}{header('Country', 'country')}{header('Genre')}{header('Day', 'day')}{header('Category', 'category')}</tr>
        </thead>
        <tbody>
          {bands.map((band) => (
            <tr key={band.id}>
              <td><button type="button" className="band-name" onClick={() => onOpen(band.id)}>{band.name}</button></td>
              <td><Flag country={band.country} /></td>
              <td><Genres genres={band.genres} /></td>
              <td>{band.day ?? <Missing />}</td>
              <td><CategoryDropdown bandName={band.name} value={band.category} onChange={(next) => onClassify(band.id, next)} /></td>
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="band-cards" aria-label={label}>
        {bands.map((band) => (
          <li key={band.id}>
            <div className="band-card-top">
              <button type="button" className="band-name" onClick={() => onOpen(band.id)}>{band.name}</button>
              <Flag country={band.country} compact />
            </div>
            <span className="tags">{band.day && <Tag>{band.day}</Tag>}{band.genres.map((genre) => <Tag key={genre}>{genre}</Tag>)}</span>
            <div className="category-row" role="group" aria-label={`Classify ${band.name}`}>
              {CATEGORIES.map(({ value, label: name }) => (
                <button key={value} type="button" className={band.category === value ? `is-${value}` : undefined} aria-pressed={band.category === value} onClick={() => onClassify(band.id, band.category === value ? null : value)}>
                  <CategoryGlyph category={value} size={18} />
                  {name}
                </button>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
