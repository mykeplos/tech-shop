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
  const { id, title, excerpt, category, readingMinutes, date, image, fallbackImage } = post

  return (
    <article
      className={`group relative flex h-full overflow-hidden rounded-2xl border border-bone/10 bg-charcoal-600/70 transition-[border-color,box-shadow] duration-300 hover:border-red/50 hover:shadow-[0_0_32px_-8px_rgba(179,38,30,0.5)] ${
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
        <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] uppercase">
          <span className="text-red">{POST_CATEGORY_LABELS[category]}</span>
          <span className="text-bone/40">·</span>
          <span className="text-bone/50">{readingMinutes} min de lectura</span>
        </div>

        <h3
          className={`leading-tight text-bone ${
            featured ? 'font-display text-3xl uppercase md:text-5xl lg:text-6xl' : 'text-lg font-semibold'
          }`}
        >
          <a href={`#${id}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {title}
          </a>
        </h3>

        <p className={`text-bone/60 ${featured ? 'max-w-xl text-base md:text-lg' : 'text-sm'}`}>{excerpt}</p>

        <div className="mt-auto pt-3">
          <span
            aria-hidden="true"
            className="mb-4 block h-px w-full origin-left scale-x-0 bg-red motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-within:scale-x-100"
          />
          <div className="flex items-center justify-between text-sm">
            <time dateTime={date} className="text-bone/50">
              {formatDate(date)}
            </time>
            <span className="flex items-center gap-2 font-semibold tracking-wide text-bone uppercase">
              Leer
              <svg
                viewBox="0 0 20 20"
                aria-hidden="true"
                className="size-4 fill-none stroke-red stroke-2 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1.5"
              >
                <path d="M4 10h12M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </article>
  )
}
