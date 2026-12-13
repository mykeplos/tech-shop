import type { Post } from '../../types/post'
import { CardShell } from './CardShell'
import { FallbackImage } from './FallbackImage'

type PostCardProps = {
  post: Post
  /** Where the card links to, e.g. "/consejos#id" */
  href: string
}

export function PostCard({ post, href }: PostCardProps) {
  const { title, excerpt, image, fallbackImage } = post

  return (
    <CardShell
      media={
        <div className="aspect-[16/9] overflow-hidden bg-charcoal-700/60">
          <FallbackImage
            src={image}
            fallbackSrc={fallbackImage}
            alt=""
            loading="lazy"
            className="size-full object-contain p-6 motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-105"
          />
        </div>
      }
      title={
        <a href={href} className="after:absolute after:inset-0 after:z-30 focus-visible:outline-none">
          {title}
        </a>
      }
      line={excerpt}
      action="Leer"
    />
  )
}
