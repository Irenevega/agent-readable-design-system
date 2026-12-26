import type { ReactNode } from 'react'

/*
 * Dark symbols, drawn from scratch with the same stroke: blades that end in a
 * point. Before adding one, check that it can't be read as a sign used by the
 * far right: no runes, no black suns, no closed sun cross. In this genre they
 * are easy to mistake.
 */

/** A blade: short arms, a long shaft, each point a little swollen before it closes. */
const blade = (x: number, y: number, up: number, down: number, arm: number, w = 1.75) =>
  [
    `M${x} ${y - up}Q${x + w * 0.85} ${y - up * 0.45} ${x + w} ${y - w}`,
    `Q${x + arm * 0.5} ${y - w * 0.8} ${x + arm} ${y}Q${x + arm * 0.5} ${y + w * 0.8} ${x + w} ${y + w}`,
    `Q${x + w * 0.9} ${y + down * 0.55} ${x} ${y + down}Q${x - w * 0.9} ${y + down * 0.55} ${x - w} ${y + w}`,
    `Q${x - arm * 0.5} ${y + w * 0.8} ${x - arm} ${y}Q${x - arm * 0.5} ${y - w * 0.8} ${x - w} ${y - w}`,
    `Q${x - w * 0.85} ${y - up * 0.45} ${x} ${y - up}Z`,
  ].join('')

/** Equal spikes around a centre. */
const spikes = (n: number, from: number, to: (i: number) => number, half: number, turn = 0) =>
  Array.from({ length: n }, (_, i) => {
    const a = ((i + turn) / n) * Math.PI * 2, at = (r: number, d: number) => `${(40 + r * Math.sin(a + d)).toFixed(2)} ${(40 - r * Math.cos(a + d)).toFixed(2)}`
    return `M${at(from, -half)}L${at(to(i), 0)}L${at(from, half)}Z`
  }).join('')

/** A thorn of the ring: wide where it starts, then a curve to its point. */
const thorn = (degrees: number, length: number, base: number) => {
  const a = (degrees * Math.PI) / 180, r = 20.6
  const at = (radius: number, side: number) =>
    `${(40 + radius * Math.sin(a) + side * Math.cos(a)).toFixed(2)} ${(36 - radius * Math.cos(a) + side * Math.sin(a)).toFixed(2)}`
  const middle = r + length * 0.22
  return `M${at(r, -base)}Q${at(middle, -base * 0.22)} ${at(r + length, 0)}Q${at(middle, base * 0.22)} ${at(r, base)}Z`
}

const DRAWINGS = {
  // Three equal crosses, the middle one higher.
  crosses: <path d={blade(39.7, 14.9, 12.8, 46.6, 12.7) + blade(31.2, 31.3, 12.8, 46.6, 12.7) + blade(48.9, 31.3, 12.8, 46.6, 12.7)} />,
  // A moon with a needle through it. No arms on purpose: a cross over a crescent reads as an anti-Muslim sign.
  moon: (
    <>
      <path d="M12 26A30 30 0 1 0 68 26A29 25 0 1 1 12 26Z" />
      <path d={blade(40, 34, 32, 45, 2.2, 1.9)} />
    </>
  ),
  // What comes back.
  crown: (
    <>
      <g fill="none" stroke="currentColor" strokeWidth="1.6">
        <ellipse cx="40" cy="40" rx="25" ry="21" transform="rotate(20 40 40)" />
        <ellipse cx="40" cy="40" rx="25" ry="21" transform="rotate(80 40 40)" />
        <ellipse cx="40" cy="40" rx="25" ry="21" transform="rotate(140 40 40)" />
      </g>
      <path d={spikes(12, 23.5, (i) => (i % 2 ? 33 : 39), 0.055) + spikes(9, 21.5, () => 13, 0.06, 0.4)} />
    </>
  ),
  // What never sleeps. For errors and empty screens.
  eye: (
    <>
      <path fillRule="evenodd" d="M4 42Q40 12 76 42Q40 72 4 42ZM12 42Q40 65 68 42Q40 19 12 42Z" />
      <path d={blade(40, 42, 17, 17, 9, 2)} />
      <path d="M38.6 24 40 2 41.4 24ZM25 28.5 17 9 27.5 27.2ZM55 28.5 63 9 52.5 27.2ZM38.6 60 40 79 41.4 60Z" />
    </>
  ),
  // A ring with a needle through it. The horizontal line stops at the ring on purpose: closed, it would be a sun cross.
  needle: (
    <>
      <circle cx="40" cy="36" r="19.5" fill="none" stroke="currentColor" strokeWidth="3.4" />
      <path d="M39.2 16H40.8Q41.5 43 41.8 50Q42.5 55 45 57H35Q37.5 55 38.2 50Q38.5 43 39.2 16Z" />
      <path d={thorn(0, 14.5, 2.6) + thorn(180, 22, 3.8) + thorn(90, 14, 2.4) + thorn(-90, 14, 2.4) + thorn(142, 7, 1.8) + thorn(-142, 7, 1.8)} />
    </>
  ),
  // The door of a church, with a blade inside.
  arch: (
    <>
      <path fill="none" stroke="currentColor" strokeWidth="1.6" d="M14 77V36Q16 14 40 3Q64 14 66 36V77M22 77V38Q24 22 40 13Q56 22 58 38V77" />
      <path d={blade(40, 34, 14, 42, 12)} />
      <path d="M8 77.8 40 75.6 72 77.8 40 80Z" />
    </>
  ),
} satisfies Record<string, ReactNode>

export type SymbolName = keyof typeof DRAWINGS
export const SYMBOLS = Object.keys(DRAWINGS) as SymbolName[]

export interface SymbolProps {
  name: SymbolName
  size?: number
}

/**
 * Use it for giving a screen its own sign, next to the headline.
 *
 * - One per screen, large. Never in a row, never as a bullet or an icon.
 * - It takes the colour of the text. It is never red: red is for figures and marks.
 * - It is hidden from screen readers. It never carries meaning on its own.
 */
export function Symbol({ name, size = 72 }: SymbolProps) {
  return <svg className={`symbol is-${name}`} viewBox="0 0 80 80" width={size} height={size} fill="currentColor" aria-hidden>{DRAWINGS[name]}</svg>
}
