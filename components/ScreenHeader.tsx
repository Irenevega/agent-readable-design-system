import type { CSSProperties, ReactNode } from 'react'
import { Figure, type FigureName } from './Figure'
import { Braille, Crosshair } from './Marks'
import { PauseButton } from './PauseButton'
import { Symbol, type SymbolName } from './Symbol'

const longestWord = (text: string) => Math.max(1, ...text.split(/[\s\-–/]+/).map((word) => [...word].length))

export interface ScreenHeaderProps {
  /** The headline. It shrinks to fit its longest word. */
  title: string
  /** Small label above the headline. */
  kicker?: ReactNode
  /** One per screen, next to the headline. */
  symbol: SymbolName
  /** The red figure in the corner, from 1024px. A different one on each screen. */
  figure?: FigureName
  /** Goes behind everything, from edge to edge. If it moves on its own it has to read `useMotionPaused`. */
  image: ReactNode
  /** The column of data: the main fact or control of the screen. */
  aside?: ReactNode
  /** The screen has nothing below the header, so the image can be stronger. */
  alone?: boolean
}

/**
 * Use it for the top of every screen.
 *
 * - One symbol per screen. A row of small ones was tried as decoration and removed.
 * - Don't repeat a figure on two neighbouring screens.
 * - The image is as tall as the window and carries on behind whatever comes next, so put the header first inside a `.screen`.
 * - Whatever is read on top of the image uses `text.default`, never `text.soft`.
 * - Symbols, figures and marks are hidden from screen readers: what they mean is always written next to them.
 */
export function ScreenHeader({ title, kicker, symbol, figure = 'globe', image, aside, alone = false }: ScreenHeaderProps) {
  return (
    <>
    <div className={alone ? 'backdrop is-alone' : 'backdrop'} aria-hidden>{image}</div>
    <header className="screen-header">
      <div className="screen-header-main">
        {kicker && <p className="label">{kicker}</p>}
        <div className="screen-header-title">
          <h1 style={{ '--longest': longestWord(title) } as CSSProperties}>{title}</h1>
          <Symbol name={symbol} size={128} />
        </div>
        <div className="screen-header-marks">
          <Crosshair size={18} />
          <Symbol name={symbol} size={34} />
          <span className="rule" aria-hidden />
          <Braille text={title} />
          <PauseButton compact />
        </div>
      </div>
      <div className="screen-header-aside">
        {aside}
        <div className="screen-header-corner" aria-hidden>
          <span className="checker" />
          <Figure name={figure} />
        </div>
      </div>
    </header>
    </>
  )
}
