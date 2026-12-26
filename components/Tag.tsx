import type { ReactNode } from 'react'

export interface TagProps {
  /** `data`: genre, day, country. `solid`: something current or still to come. `positive`: a yes about the past. */
  tone?: 'data' | 'solid' | 'positive'
  /** One or two words. */
  children: ReactNode
}

/**
 * Use it for a small fact: genre, day, country, or whether you were there.
 *
 * - It is never interactive. A table filter is a `FilterChip`.
 * - There is no tag for a "no": with 27 editions, marking every one would weigh too much.
 * - At most one solid tag per item.
 */
export function Tag({ tone = 'data', children }: TagProps) {
  return <span className={tone === 'data' ? 'tag' : `tag is-${tone}`}>{children}</span>
}
