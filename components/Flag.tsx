const NAMES = new Intl.DisplayNames(['en'], { type: 'region' })
const SHORT: Record<string, string> = { GB: 'UK', US: 'USA' }
const nameOf = (code: string) => SHORT[code] ?? NAMES.of(code) ?? code

export interface FlagProps {
  /** ISO code of the country, or several joined with a slash: "NL/BE". `null` when nobody has checked it. */
  country: string | null
  /** Hides the name where there is no room. Screen readers still get it. */
  compact?: boolean
}

/**
 * Use it for a band's country.
 *
 * - The country name goes next to it.
 * - A project from several countries shows its flags without a name, because no single name would be right.
 * - Without a verified country it shows a dash. Never guess one.
 */
export function Flag({ country, compact = false }: FlagProps) {
  if (!country) return <span className="missing" aria-label="Unknown country" role="img">—</span>
  const codes = country.split('/')
  const names = codes.map(nameOf).join(' / ')
  const hidden = compact || codes.length > 1
  return (
    <span className="flag">
      {codes.map((code) => <span key={code} className="flag-image" aria-hidden><span className={`fi fi-${code.toLowerCase()}`} /></span>)}
      <span className={hidden ? 'sr-only' : undefined}>{names}</span>
    </span>
  )
}
