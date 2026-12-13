import type { ReactNode } from 'react'
import { Arrow } from './TextLink'

type CardShellProps = {
  /** Optional image area on top */
  media?: ReactNode
  /** Title content; put the card's link here with `after:absolute after:inset-0` so the whole card is clickable */
  title: ReactNode
  /** One short line; clamped to 2 lines */
  line: ReactNode
  /** Action label shown at the bottom, e.g. "Ver guía" */
  action: string
}

/** Shared card: media + title + one line + action, full height so rows align */
export function CardShell({ media, title, line, action }: CardShellProps) {
  return (
    <article className="group relative h-full rounded-card motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:hover:-translate-y-1.5">
      {/* Lit border + glow, revealed with opacity only */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-40 rounded-[inherit] border border-red-soft/60 opacity-0 shadow-[0_0_36px_-8px_rgba(179,38,30,0.6)] transition-opacity duration-300 group-focus-within:opacity-100 group-hover:opacity-100"
      />
      <div className="flex h-full flex-col overflow-hidden rounded-[inherit] border border-bone/10 glass">
        {media}
        <div className="flex flex-1 flex-col gap-3 p-6">
          <h3 className="text-2xl leading-tight font-semibold text-bone">{title}</h3>
          <p className="line-clamp-2 text-base leading-body text-bone/70">{line}</p>
          <span className="mt-auto flex min-h-11 items-center gap-2 pt-2 font-semibold text-bone">
            {action}
            <Arrow />
          </span>
        </div>
      </div>
    </article>
  )
}
