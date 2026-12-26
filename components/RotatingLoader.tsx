import { useEffect, useState } from 'react'

export const PHRASES = [
  'Calling the booking agent…',
  'Waking up the drummer…',
  'Consulting the riffs…',
  'Summoning the lineup…',
  'Ironing your black t-shirt…',
  'Arguing doom vs sludge…',
  'Reading the omens…',
  'Checking the archives…',
  'Lighting the incense…',
  'Almost there…',
]

function shuffled(list: string[]) {
  const copy = [...list]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export interface RotatingLoaderProps {
  /** What a screen reader hears, once. */
  label?: string
  phrases?: string[]
}

/**
 * Use it for loading a whole page. It is the only page-loading state.
 *
 * - The phrase changes every 1.5 seconds, in random order, because most loads end before the second one.
 * - Don't use it in buttons. A button says what it is doing.
 * - One fixed message is announced. The phrases are hidden from screen readers: twelve in a row is noise.
 */
export function RotatingLoader({ label = 'Loading…', phrases = PHRASES }: RotatingLoaderProps) {
  const [order] = useState(() => shuffled(phrases))
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % order.length), 1500)
    return () => clearInterval(id)
  }, [order])
  return (
    <div className="loader" role="status">
      <span className="sr-only">{label}</span>
      <p aria-hidden>{order[index]}</p>
    </div>
  )
}
