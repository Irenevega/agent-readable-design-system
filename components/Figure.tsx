import type { ReactNode } from 'react'

/* Solid red shapes with their mesh engraved in the colour of the page. */

type Point = [number, number, number]
type Quad = [Point, Point, Point, Point]

/** A surface (u and v from 0 to 1) cut into squares, turned by `rz`, tipped by `rx` and leaned by `tilt`. */
function mesh(surface: (u: number, v: number) => Point, cols: number, rows: number, rz: number, rx: number, tilt: number): Quad[] {
  const turn = ([x, y, z]: Point): Point => {
    const a = x * Math.cos(rz) - y * Math.sin(rz)
    const b = x * Math.sin(rz) + y * Math.cos(rz)
    const c = b * Math.cos(rx) - z * Math.sin(rx)
    return [a * Math.cos(tilt) - c * Math.sin(tilt), a * Math.sin(tilt) + c * Math.cos(tilt), b * Math.sin(rx) + z * Math.cos(rx)]
  }
  const at = (i: number, j: number) => turn(surface(i / cols, j / rows))
  return Array.from({ length: cols * rows }, (_, n) => {
    const i = n % cols
    const j = Math.floor(n / cols)
    return [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)]
  })
}

/** One path per square, from back to front, fitted into 62 of the 64px. */
function project(quads: Quad[]): string[] {
  const xs = quads.flatMap((q) => q.map((p) => p[0]))
  const ys = quads.flatMap((q) => q.map((p) => p[1]))
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
  const k = 62 / Math.max(x1 - x0, y1 - y0)
  const depth = (q: Quad) => q.reduce((sum, p) => sum + p[2], 0)
  return [...quads]
    .sort((a, b) => depth(a) - depth(b))
    .map((q) => `M${q.map(([x, y]) => `${((x - (x0 + x1) / 2) * k + 32).toFixed(2)} ${((y - (y0 + y1) / 2) * k + 32).toFixed(2)}`).join('L')}Z`)
}

const TURN = Math.PI * 2

const RING = project(
  mesh((u, v) => {
    const r = 2 + 0.95 * Math.cos(v * TURN)
    return [r * Math.cos(u * TURN), r * Math.sin(u * TURN), 0.95 * Math.sin(v * TURN)]
  }, 22, 12, 0, -0.95, -0.4),
)

// The cloth never covers itself, so one path is enough.
const WAVE = project(mesh((u, v) => [u * 4 - 2, v * 4 - 2, 0.42 * Math.sin(u * TURN * 0.95 + v * 2)], 12, 10, 0.6, -0.9, 0)).join('')

/** One step of the ziggurat: `half` wide, with `n` squares on each side. */
function block(half: number, y: number, n: number): string {
  const HEIGHT = 11
  const p = (u: number, v: number, z: number) => `${(32 + ((u - v) * half) / 2).toFixed(2)} ${(y + ((u + v) * half) / 4 + z).toFixed(2)}`
  const at = (i: number) => -1 + (2 * i) / n
  const out: string[] = []
  for (let i = 0; i < n; i++) {
    const [a, b] = [at(i), at(i + 1)]
    for (let j = 0; j < n; j++) out.push(`M${p(a, at(j), -HEIGHT)}L${p(b, at(j), -HEIGHT)}L${p(b, at(j + 1), -HEIGHT)}L${p(a, at(j + 1), -HEIGHT)}Z`)
    for (const [z, w] of [[-HEIGHT, -HEIGHT / 2], [-HEIGHT / 2, 0]]) {
      out.push(`M${p(1, a, z)}L${p(1, b, z)}L${p(1, b, w)}L${p(1, a, w)}Z`, `M${p(a, 1, z)}L${p(b, 1, z)}L${p(b, 1, w)}L${p(a, 1, w)}Z`)
    }
  }
  return out.join('')
}

const DRAWINGS = {
  globe: (
    <>
      <circle cx="32" cy="32" r="31" stroke="none" />
      <g fill="none" transform="rotate(-24 32 32)">
        {[7, 15, 22, 28].map((rx) => <ellipse key={rx} cx="32" cy="32" rx={rx} ry="31" />)}
        <path d="M32 1v62" />
        {[-24, -16, -8, 0, 8, 16, 24].map((y) => {
          const half = Math.sqrt(31 * 31 - y * y)
          return <path key={y} d={`M${32 - half} ${32 + y}Q32 ${32 + y + 9} ${32 + half} ${32 + y}`} />
        })}
      </g>
    </>
  ),
  ziggurat: [block(30, 46, 6), block(21, 31, 4), block(12, 16, 2)].map((d) => <path key={d} d={d} />),
  wave: <path d={WAVE} strokeWidth="0.9" />,
  ring: RING.map((d) => <path key={d} d={d} />),
} satisfies Record<string, ReactNode>

export type FigureName = keyof typeof DRAWINGS
export const FIGURES = Object.keys(DRAWINGS) as FigureName[]

export interface FigureProps {
  name: FigureName
  size?: number
}

/**
 * Use it for the corner of a screen header.
 *
 * - One per screen, and a different one on each: the globe on all of them was a mistake.
 * - Always red, always solid, always decorative.
 */
export function Figure({ name, size = 84 }: FigureProps) {
  return <svg className="figure" viewBox="0 0 64 64" width={size} height={size} strokeLinejoin="round" aria-hidden>{DRAWINGS[name]}</svg>
}
