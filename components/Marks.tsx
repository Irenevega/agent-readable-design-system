import type { ReactNode } from 'react'

/* Printer's marks. Decorative: what they mean is always written next to them. */

/** A registration mark. */
export function Crosshair({ size = 16 }: { size?: number }) {
  return (
    <svg className="mark" viewBox="0 0 20 20" width={size} height={size} fill="none" stroke="currentColor" aria-hidden>
      <circle cx="10" cy="10" r="6" />
      <path d="M10 0v20M0 10h20" />
      <circle cx="10" cy="10" r="2.5" fill="currentColor" stroke="none" />
    </svg>
  )
}

/** Use it for a fact at the end of its line: a mark, a red thread and the text. */
export function Leader({ children }: { children: ReactNode }) {
  return <span className="leader"><Crosshair size={14} /><span className="rule" aria-hidden /><span>{children}</span></span>
}

const DOTS: Record<string, string> = {
  a: '1', b: '12', c: '14', d: '145', e: '15', f: '124', g: '1245', h: '125', i: '24', j: '245', k: '13', l: '123', m: '134',
  n: '1345', o: '135', p: '1234', q: '12345', r: '1235', s: '234', t: '2345', u: '136', v: '1236', w: '2456', x: '1346', y: '13456', z: '1356',
}

/** Use it for the headline, written again in real braille. */
export function Braille({ text }: { text: string }) {
  const cells = text.toLowerCase().split(/(\d+)/).flatMap((part) =>
    // Numbers carry their sign in front and use the letters from a to j.
    /^\d+$/.test(part) ? ['3456', ...[...part].map((n) => DOTS['jabcdefghi'[Number(n)]])] : [...part].map((c) => DOTS[c] ?? ''),
  )
  return (
    <svg className="braille" viewBox={`0 0 ${cells.length * 14} 16`} width={cells.length * 14} height="16" preserveAspectRatio="xMinYMid meet" fill="currentColor" aria-hidden>
      {cells.flatMap((cell, i) => [...cell].map((dot) => {
        const n = Number(dot) - 1
        return <circle key={`${i}-${dot}`} cx={i * 14 + 2.5 + Math.floor(n / 3) * 5.5} cy={2.5 + (n % 3) * 5.5} r="2.1" />
      }))}
    </svg>
  )
}

/** Use it for the one big number of a screen: each copy sinks a little more, like an echo. */
export function EchoFigure({ value, label, plain = false }: { value: ReactNode; label: string; plain?: boolean }) {
  return (
    <p className={plain ? 'echo is-plain' : 'echo'}>
      <span className="echo-value"><span>{value}</span><span aria-hidden>{value}</span><span aria-hidden>{value}</span></span>
      <span className="label">{label}</span>
    </p>
  )
}
