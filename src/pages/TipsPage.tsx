import { FallbackImage } from '../components/ui/FallbackImage'
import { PageHero } from '../components/ui/PageHero'
import { Reveal } from '../components/ui/Reveal'
import { POSTS } from '../data/posts'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { POST_CATEGORY_LABELS } from '../types/post'

const dateFormatter = new Intl.DateTimeFormat('es-CL', { day: 'numeric', month: 'short', year: 'numeric' })

export function TipsPage() {
  useDocumentTitle('Consejos')

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Inicio', href: '/' }, { label: 'Consejos' }]}
        title="Consejos"
        intro="Tips cortos para elegir mejor y sacarle más provecho a lo que ya tienes."
      />

      <ul className="mx-auto flex max-w-4xl flex-col gap-6 px-6 pb-24">
        {POSTS.map((post) => (
          <li key={post.id}>
            <Reveal amount={0.3}>
              <article
                id={post.id}
                className="flex scroll-mt-24 flex-col gap-6 rounded-card border border-bone/10 glass p-6 sm:flex-row sm:items-center"
              >
                <div className="aspect-[16/9] shrink-0 overflow-hidden rounded-lg bg-charcoal-700/60 sm:aspect-square sm:w-32">
                  <FallbackImage
                    src={post.image}
                    fallbackSrc={post.fallbackImage}
                    alt=""
                    loading="lazy"
                    className="size-full object-contain p-4"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-sm text-bone/50">
                    {POST_CATEGORY_LABELS[post.category]} · {post.readingMinutes} min ·{' '}
                    <time dateTime={post.date}>{dateFormatter.format(new Date(`${post.date}T00:00:00`))}</time>
                  </p>
                  <h2 className="text-2xl leading-tight font-semibold text-bone">{post.title}</h2>
                  <p className="text-base leading-body text-bone/70">{post.excerpt}</p>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </>
  )
}
