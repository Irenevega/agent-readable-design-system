/** Two initials at most. A guest, or nobody, is "XX". */
export function initials(name?: string | null) {
  const [first, second] = name?.trim().split(/\s+/) ?? []
  return first ? (first[0] + (second?.[0] ?? '')).toUpperCase() : 'XX'
}

export interface AvatarProps {
  /** The user's name. Leave it out for a guest. */
  name?: string
  /** It is cropped to the centre, so it doesn't have to be square. */
  photo?: string
  /** `large` (96px) in the account panel, `small` (64px) in the header. */
  size?: 'large' | 'small'
  /** Makes it a button, as in the header. */
  onClick?: () => void
}

/**
 * Use it for the user, in the header and the account panel.
 *
 * - Two initials at most. Guests get "XX".
 * - Only registered users can have a photo.
 * - As a button, its accessible name includes what is seen: "Ada Vale, AV, my account".
 */
export function Avatar({ name, photo, size = 'large', onClick }: AvatarProps) {
  const className = `avatar is-${size}`
  const content = photo ? <img src={photo} alt="" /> : <span aria-hidden>{initials(name)}</span>
  if (!onClick) return <span className={className} role="img" aria-label={name ?? 'Guest'}>{content}</span>
  return (
    <button type="button" className={className} aria-haspopup="dialog" aria-label={`${name ?? 'Guest'}${photo ? '' : `, ${initials(name)}`}, my account`} onClick={onClick}>
      {content}
    </button>
  )
}
