import { useSyncExternalStore } from 'react'

const KEY = 'motion-paused'
const listeners = new Set<() => void>()
let paused = false
try {
  paused = localStorage.getItem(KEY) === '1'
} catch {
  // Private mode: it isn't remembered, and that's all.
}

export function setMotionPaused(next: boolean) {
  paused = next
  try {
    localStorage.setItem(KEY, next ? '1' : '0')
  } catch {
    // Same as above.
  }
  listeners.forEach((listener) => listener())
}

/** Whatever moves on its own reads this and stops. */
export function useMotionPaused() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => paused,
  )
}

export interface PauseButtonProps {
  /** Only the icon, to go on top of the image it stops. It keeps its name for screen readers. */
  compact?: boolean
}

/**
 * Use it for anything that moves on its own for more than five seconds.
 *
 * - It sits on the image it stops.
 * - The choice applies to the whole product and is remembered.
 * - With "reduce motion" on nothing moves, so the button is hidden.
 */
export function PauseButton({ compact = false }: PauseButtonProps) {
  const isPaused = useMotionPaused()
  const label = isPaused ? 'Play motion' : 'Pause motion'
  return (
    <button type="button" className={compact ? 'pause is-compact' : 'pause'} aria-label={compact ? label : undefined} title={compact ? label : undefined} onClick={() => setMotionPaused(!isPaused)}>
      <svg viewBox="0 0 12 12" width="12" height="12" fill="currentColor" aria-hidden>
        <path d={isPaused ? 'M2 .5 11 6 2 11.5Z' : 'M1.5 1h3v10h-3zM7.5 1h3v10h-3z'} />
      </svg>
      {!compact && label}
    </button>
  )
}
