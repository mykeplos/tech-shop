import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type SectionHeaderProps = {
  /** id for the heading, to label its section */
  id?: string
  title: ReactNode
  intro?: ReactNode
  /** Optional secondary action shown at the side (e.g. a TextLink) */
  action?: ReactNode
  /** Smaller title for inner page blocks */
  size?: 'lg' | 'md'
}

const TITLE_SIZE = {
  lg: 'text-5xl md:text-7xl',
  md: 'text-4xl md:text-6xl',
}

export function SectionHeader({ id, title, intro, action, size = 'lg' }: SectionHeaderProps) {
  return (
    <Reveal className="mb-10 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
      <div>
        <h2 id={id} className={`font-display leading-none text-bone uppercase ${TITLE_SIZE[size]}`}>
          {title}
        </h2>
        {intro && <p className="mt-4 max-w-prose text-base leading-body text-bone/70 md:text-lg">{intro}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  )
}
