import type { Category } from './categories'

const FACE = 'M2 8a6 6 0 1 0 12 0A6 6 0 1 0 2 8ZM6 6.67h.01M10 6.67h.01'
const GLYPHS: Record<Category, string> = {
  sacred: 'M4 6.67h8M8 2.67V14',
  'worth-it': `${FACE}M6.11 9.89a2.67 2.67 0 0 0 3.78 0`,
  maybe: `${FACE}M5.83 10.17h4.34`,
  nope: 'M9.3 2.17c-.36-.3-1-.4-1.62-.4H5.15c-.8 0-1.65.53-1.87 1.4l-1.6 4.86c-.33.92.24 1.74 1.27 1.74h2.66c.4 0 .73.33.67.8l-.33 2.13c-.13.6.27 1.27.86 1.47.54.2 1.2-.07 1.47-.47l2.73-4.07M11.08 10.3V3.77c0-.94.4-1.27 1.33-1.27h.67c.93 0 1.33.33 1.33 1.27v6.53c0 .93-.4 1.27-1.33 1.27h-.67c-.93 0-1.33-.34-1.33-1.27Z',
}

/** The symbol of a category. Always next to its name: colour and shape are not enough on their own. */
export function CategoryGlyph({ category, size = 20 }: { category: Category; size?: number }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={GLYPHS[category]} />
    </svg>
  )
}

export function SortArrows({ direction }: { direction: 'asc' | 'desc' | null }) {
  const opacity = (mine: 'asc' | 'desc') => (direction === null ? 0.9 : direction === mine ? 1 : 0.35)
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 13V3M2.5 5.5 5 3l2.5 2.5" opacity={opacity('asc')} />
      <path d="M11 3v10M8.5 10.5 11 13l2.5-2.5" opacity={opacity('desc')} />
    </svg>
  )
}
