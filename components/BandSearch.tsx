import { useId, useState, type KeyboardEvent } from 'react'
import { createPortal } from 'react-dom'
import { Search, X } from 'lucide-react'
import { useModal } from './useModal'

export interface SearchResult {
  id: string
  name: string
  /** "Japan · Drone / Doom · 3 editions" */
  facts: string
  /** Newest first. */
  years: number[]
}

export interface BandSearchProps {
  query: string
  onQuery: (next: string) => void
  /** Already filtered by `query`. */
  results: SearchResult[]
  onPick: (id: string, year: number) => void
  onClose: () => void
}

/**
 * Use it for finding a band in any edition, from any screen.
 *
 * - It covers the whole screen at every size.
 * - Each band appears once, with one option per year it played.
 * - It searches from the second letter. With no match it says so and repeats what was typed.
 * - Keyboard: the focus stays in the field, arrows move through the years, Enter opens one (the newest, if none is marked) and Esc closes.
 */
export function BandSearch({ query, onQuery, results, onPick, onClose }: BandSearchProps) {
  const box = useModal<HTMLDivElement>(onClose)
  const id = useId()
  const [active, setActive] = useState(-1)
  const open = query.trim().length >= 2
  const options = results.flatMap((band) => band.years.map((year) => ({ id: band.id, year })))

  function type(next: string) {
    setActive(-1)
    onQuery(next)
  }

  function onKeyDown(e: KeyboardEvent) {
    if (!open || !options.length) return
    if (e.key === 'ArrowDown') setActive((i) => (i + 1) % options.length)
    else if (e.key === 'ArrowUp') setActive((i) => (i <= 0 ? options.length - 1 : i - 1))
    else if (e.key === 'Enter') onPick(options[Math.max(0, active)].id, options[Math.max(0, active)].year)
    else return
    e.preventDefault()
  }

  let index = -1
  return createPortal(
    <div ref={box} className="search" role="dialog" aria-modal="true" aria-label="Search bands" tabIndex={-1}>
      <div className="search-top">
        <div className="input-field is-search">
          <Search size={20} aria-hidden />
          <input
            data-autofocus
            type="text"
            role="combobox"
            aria-label="Search bands"
            aria-autocomplete="list"
            aria-expanded={open && options.length > 0}
            aria-controls={open && options.length > 0 ? `${id}-list` : undefined}
            aria-activedescendant={open && active >= 0 ? `${id}-${active}` : undefined}
            placeholder="Search bands…"
            value={query}
            onChange={(e) => type(e.target.value)}
            onKeyDown={onKeyDown}
          />
        </div>
        <button type="button" className="icon-button is-outlined" aria-label="Close search" onClick={onClose}><X size={20} aria-hidden /></button>
      </div>
      <p className={open && !options.length ? 'search-empty' : 'sr-only'} role="status">
        {open && (options.length ? `${results.length} ${results.length === 1 ? 'band' : 'bands'}` : `No bands match “${query.trim()}”.`)}
      </p>
      {open && options.length > 0 && (
        <div id={`${id}-list`} className="search-results" role="listbox" aria-label="Bands">
          {results.map((band) => (
            <div key={band.id} role="group" aria-labelledby={`${id}-${band.id}`}>
              <span className="search-name" id={`${id}-${band.id}`}>{band.name}</span>
              <span className="search-facts">{band.facts}</span>
              <span className="search-years">
                {band.years.map((year) => {
                  const at = ++index
                  return (
                    <span key={year} id={`${id}-${at}`} role="option" aria-selected={at === active} onMouseMove={() => setActive(at)} onClick={() => onPick(band.id, year)}>
                      {year}
                    </span>
                  )
                })}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>,
    document.body,
  )
}
