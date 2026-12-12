import type { ReactNode } from 'react'

/** Value of the `data-cursor` attribute, plus `default` for any other interactive element */
export type CursorIconName = 'guide' | 'link' | 'button' | 'default'

export const CURSOR_ICON_NAMES: readonly CursorIconName[] = ['guide', 'link', 'button', 'default']

export function isCursorIconName(value: string | undefined): value is CursorIconName {
  return CURSOR_ICON_NAMES.includes(value as CursorIconName)
}

// Paths drawn on a 24×24 grid
const PATHS: Record<CursorIconName, ReactNode> = {
  // Notebook
  guide: (
    <>
      <rect x="4" y="5" width="16" height="11" rx="1.5" />
      <path d="M2 19h20M9.5 19l.5-1.5h4l.5 1.5" />
    </>
  ),
  // Plug with cable
  link: (
    <>
      <path d="M9 3v4M15 3v4" />
      <path d="M6.5 7h11v3.5a5.5 5.5 0 0 1-11 0z" />
      <path d="M12 16v2.5a2.5 2.5 0 0 0 2.5 2.5H21" />
    </>
  ),
  // Phone
  button: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="M10.5 5.5h3M11.5 18.5h1" />
    </>
  ),
  // Monitor
  default: (
    <>
      <rect x="2.5" y="4" width="19" height="12.5" rx="1.5" />
      <path d="M12 16.5V20M8 20.5h8" />
    </>
  ),
}

type CursorIconProps = {
  name: CursorIconName
  size?: number
  className?: string
}

export function CursorIcon({ name, size = 28, className }: CursorIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {PATHS[name]}
    </svg>
  )
}
