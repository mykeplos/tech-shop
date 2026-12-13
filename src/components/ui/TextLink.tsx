import type { ReactNode } from 'react'

type TextLinkProps = {
  href: string
  children: ReactNode
  className?: string
}

/** Secondary action: plain text + arrow, 44px tall tap target */
export function TextLink({ href, children, className = '' }: TextLinkProps) {
  return (
    <a
      href={href}
      className={`group inline-flex min-h-11 items-center gap-2 font-semibold text-bone/80 transition-colors duration-300 hover:text-bone ${className}`}
    >
      {children}
      <Arrow />
    </a>
  )
}

/** Arrow that nudges right on group hover */
export function Arrow() {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className="size-4 shrink-0 fill-none stroke-red-soft stroke-2 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1"
    >
      <path d="M4 10h12M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
