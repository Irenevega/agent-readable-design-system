import type { ReactNode } from 'react'

export interface TagProps {
  /** `data`: genre, day, country. `solid`: something current or still to come. `positive`: a yes about the past. */
  tone?: 'data' | 'solid' | 'positive'
  /** One or two words. */
  children: ReactNode
}

/** A small fact. It is never interactive: a table filter is a chip, not a tag. */
export function Tag({ tone = 'data', children }: TagProps) {
  return <span className={tone === 'data' ? 'tag' : `tag is-${tone}`}>{children}</span>
}
