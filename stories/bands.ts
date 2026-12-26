import type { Band } from '../components/DataTable'

/** Invented bands. The real lineup belongs to its festival. */
export const BANDS: Band[] = [
  { id: 'moth-parliament', name: 'Moth Parliament', country: 'NL', genres: ['Doom metal', 'Drone'], day: 'Thursday, 15', category: 'sacred' },
  { id: 'salt-cellar-oracle', name: 'Salt Cellar Oracle', country: 'GB', genres: ['Psych rock'], day: 'Thursday, 15', category: 'worth-it' },
  { id: 'kiln-daughters', name: 'Kiln Daughters', country: 'NL/BE', genres: ['Dark folk'], day: 'Friday, 16', category: 'maybe' },
  { id: 'pale-abacus', name: 'Pale Abacus', country: 'JP', genres: ['Noise rock', 'Post-metal'], day: 'Friday, 16', category: 'nope' },
  { id: 'the-ninth-gravel', name: 'The Ninth Gravel', country: null, genres: [], day: null, category: null },
]

/** What the definition of done asks for: three lines, and a word that never ends. */
export const DIFFICULT: Band[] = [
  { ...BANDS[0], id: 'long', name: 'The Slow and Unbearable Procession of Everybody Who Ever Left Before the Encore', genres: ['Atmospheric black metal', 'Post-metal', 'Drone', 'Dark ambient'] },
  { ...BANDS[1], id: 'word', name: 'Unterwasserkathedralenglockengeläutverein' },
]
