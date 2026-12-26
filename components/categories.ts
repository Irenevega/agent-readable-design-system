/** The four answers to "is this band for me?". One vocabulary for the whole product. */
export type Category = 'sacred' | 'worth-it' | 'maybe' | 'nope'

export const CATEGORIES: { value: Category; label: string }[] = [
  { value: 'sacred', label: 'Sacred' },
  { value: 'worth-it', label: 'Worth it' },
  { value: 'maybe', label: 'Maybe' },
  { value: 'nope', label: 'Nope' },
]
