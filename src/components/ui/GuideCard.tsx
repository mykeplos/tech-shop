import { Link } from 'react-router'
import { placeholderImage } from '../../lib/placeholderImage'
import type { GuideCardData } from '../../types/guide'
import { CardShell } from './CardShell'
import { FallbackImage } from './FallbackImage'

type GuideCardProps = {
  guide: GuideCardData
}

const IMAGE_HOVER = 'motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-105'

export function GuideCard({ guide }: GuideCardProps) {
  const { slug, name, summary, icon } = guide

  return (
    <CardShell
      media={
        <div className="aspect-[300/200] overflow-hidden bg-charcoal-700/60">
          <FallbackImage
            src={`/guides/${slug}.webp`}
            fallbackSrc={placeholderImage(icon)}
            alt=""
            loading="lazy"
            className={`size-full object-cover ${IMAGE_HOVER}`}
            fallbackClassName={`size-full object-contain p-6 ${IMAGE_HOVER}`}
          />
        </div>
      }
      title={
        <Link to={`/guias/${slug}`} className="after:absolute after:inset-0 after:z-30 focus-visible:outline-none">
          {name}
        </Link>
      }
      line={summary}
      action="Ver guía"
    />
  )
}
