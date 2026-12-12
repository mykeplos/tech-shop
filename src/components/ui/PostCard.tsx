import { POST_CATEGORY_LABELS, type Post } from '../../types/post'
import { FallbackImage } from './FallbackImage'

type PostCardProps = {
  post: Post
  featured?: boolean
}

const dateFormatter = new Intl.DateTimeFormat('es-CL', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

function formatDate(isoDate: string): string {
  return dateFormatter.format(new Date(`${isoDate}T00:00:00`))
}

export function PostCard({ post, featured = false }: PostCardProps) {
  const { title, excerpt, category, readingMinutes, date, image, fallbackImage, href } = post

  return (
    <article className="group relative h-full rounded-card motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:hover:-translate-y-1.5">
      {/* Lit border + outer glow, revealed with opacity only */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] border border-red-soft/60 opacity-0 shadow-[0_0_36px_-8px_rgba(179,38,30,0.55)] transition-opacity duration-300 group-focus-within:opacity-100 group-hover:opacity-100"
      />

      <div
        className={`relative flex h-full overflow-hidden rounded-[inherit] border border-bone/10 glass ${
          featured ? 'flex-col lg:flex-row' : 'flex-col'
        }`}
      >
      <div
        className={`overflow-hidden bg-charcoal-700/60 ${
          featured
            ? 'flex h-56 items-center justify-center sm:h-64 lg:h-auto lg:w-2/5 lg:shrink-0'
            : 'aspect-[16/10]'
        }`}
      >
        <FallbackImage
          src={image}
          fallbackSrc={fallbackImage}
          loading="lazy"
          className={`object-contain motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-110 ${
            featured ? 'size-full max-h-72 p-8 lg:max-h-80' : 'size-full p-6'
          }`}
        />
      </div>

      <div
        className={`flex flex-1 flex-col gap-3 ${featured ? 'p-6 md:p-10 lg:justify-center lg:py-12' : 'p-5'}`}
      >
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs font-medium tracking-[0.12em] uppercase">
          <span className="rounded-full border border-red-soft/30 px-2.5 py-1 text-red-soft">
            {POST_CATEGORY_LABELS[category]}
          </span>
          <span className="flex items-center gap-1.5 text-bone/70">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-3.5 fill-none stroke-current stroke-[1.5]">
              <circle cx="12" cy="12" r="8.5" />
              <path d="M12 7.5V12l3 2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {readingMinutes} min de lectura
          </span>
        </div>

        <h3
          className={`leading-tight text-bone ${
            featured ? 'text-2xl font-semibold md:text-4xl' : 'text-xl font-semibold'
          }`}
        >
          {href ? (
            <a href={href} className="after:absolute after:inset-0 focus-visible:outline-none">
              {title}
            </a>
          ) : (
            title
          )}
        </h3>

        <p className={`max-w-prose leading-body text-bone/70 ${featured ? 'text-base md:text-lg' : 'text-base'}`}>
          {excerpt}
        </p>

        <div className="mt-auto pt-3">
          <span
            aria-hidden="true"
            className="mb-4 block h-px w-full origin-left scale-x-0 bg-red motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-within:scale-x-100"
          />
          <div className="flex items-center justify-between text-sm">
            <time dateTime={date} className="font-mono text-xs text-bone/70">
              {formatDate(date)}
            </time>
            {href ? (
              <span className="flex items-center gap-2 text-base font-semibold text-bone">
                Leer
                <svg
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                  className="size-4 fill-none stroke-red stroke-2 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1.5"
                >
                  <path d="M4 10h12M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            ) : (
              <span className="font-mono text-xs tracking-[0.12em] text-bone/50 uppercase">Próximamente</span>
            )}
          </div>
        </div>
      </div>
      </div>
    </article>
  )
}
