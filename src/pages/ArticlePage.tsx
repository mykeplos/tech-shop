import { Link, useParams } from 'react-router'
import { motion, useReducedMotion, type Variants } from 'motion/react'
import { ParallaxWord } from '../components/ui/ParallaxWord'
import { PostCard } from '../components/ui/PostCard'
import { Reveal } from '../components/ui/Reveal'
import { findArticle } from '../data/articles'
import { findPost, POSTS } from '../data/posts'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { usePreloader } from '../hooks/usePreloader'
import { formatDate } from '../lib/formatDate'
import type { Article } from '../types/article'
import { POST_CATEGORY_LABELS, type Post } from '../types/post'
import { NotFoundPage } from './NotFoundPage'

const EASE = [0.22, 1, 0.36, 1] as const

const heroContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

const heroItem: Variants = {
  hidden: { opacity: 0, y: 32, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: EASE } },
}

export function ArticlePage() {
  const { slug } = useParams()
  const post = findPost(slug)
  const article = findArticle(slug)
  if (!post || !article) return <NotFoundPage />
  return <ArticleContent key={post.id} post={post} article={article} />
}

type ArticleContentProps = {
  post: Post
  article: Article
}

function ArticleContent({ post, article }: ArticleContentProps) {
  const { done } = usePreloader()
  const reduceMotion = useReducedMotion()
  const morePosts = POSTS.filter((other) => other.id !== post.id && other.href).slice(0, 3)
  useDocumentTitle(post.title)

  return (
    <>
      <section className="relative isolate overflow-hidden pt-16 pb-12 md:pt-24 md:pb-16">
        <div
          aria-hidden="true"
          className="absolute top-0 left-1/2 -z-10 size-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red/20 blur-3xl"
        />
        <ParallaxWord
          distance={-20}
          className="absolute top-1/2 left-0 -z-10 -translate-y-1/2 font-display text-[32vw] leading-none whitespace-nowrap text-bone/[0.04] uppercase md:text-[22vw]"
        >
          {POST_CATEGORY_LABELS[post.category]}
        </ParallaxWord>

        <motion.div
          variants={heroContainer}
          initial={reduceMotion ? false : 'hidden'}
          animate={done ? 'visible' : 'hidden'}
          className="mx-auto max-w-3xl px-6"
        >
          <motion.nav variants={heroItem} aria-label="Ruta" className="mb-6 text-xs font-semibold tracking-[0.3em] uppercase">
            <Link to="/#consejos" className="text-bone/60 transition-colors duration-300 hover:text-red">
              Consejos
            </Link>
            <span className="mx-3 text-bone/30">/</span>
            <span className="text-red-soft">{POST_CATEGORY_LABELS[post.category]}</span>
          </motion.nav>

          <motion.h1
            variants={heroItem}
            className="font-display text-5xl leading-[0.95] tracking-wide text-bone uppercase sm:text-6xl md:text-7xl"
          >
            {post.title}
          </motion.h1>

          <motion.p variants={heroItem} className="mt-6 text-base text-bone/70 md:text-xl">
            {post.excerpt}
          </motion.p>

          <motion.ul variants={heroItem} className="mt-8 flex flex-wrap gap-3 text-sm text-bone/60">
            <li className="rounded-full border border-bone/15 px-4 py-1.5">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </li>
            <li className="rounded-full border border-bone/15 px-4 py-1.5">{post.readingMinutes} min de lectura</li>
          </motion.ul>
        </motion.div>
      </section>

      <article className="mx-auto flex max-w-3xl flex-col gap-12 px-6 pb-20 md:gap-16">
        <Reveal>
          <p className="border-l-2 border-red pl-5 text-lg leading-body text-bone md:text-xl">{article.intro}</p>
        </Reveal>

        {article.sections.map((section) => (
          <section key={section.heading}>
            <Reveal className="mb-5">
              <h2 className="font-display text-3xl leading-none text-bone uppercase md:text-5xl">{section.heading}</h2>
            </Reveal>
            <Reveal amount={0.2} className="flex flex-col gap-4 text-base leading-body text-bone/75 md:text-lg">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.bullets && (
                <ul className="flex flex-col gap-3">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-red" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>
          </section>
        ))}

        <Reveal className="rounded-card border border-bone/10 glass p-6 md:p-8">
          <p className="mb-2 text-xs font-semibold font-mono tracking-[0.2em] text-red-soft uppercase">En resumen</p>
          <p className="text-base text-bone md:text-lg">{article.takeaway}</p>
          {article.related && (
            <Link
              to={article.related.href}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-bone/15 px-5 py-2 text-sm font-semibold text-bone transition-[border-color,box-shadow] duration-300 hover:border-red hover:shadow-[0_0_16px_-4px_rgba(179,38,30,0.7)]"
            >
              {article.related.label}
              <span aria-hidden="true" className="text-red-soft">
                →
              </span>
            </Link>
          )}
        </Reveal>
      </article>

      {morePosts.length > 0 && (
        <section aria-labelledby="mas-consejos-title" className="mx-auto max-w-7xl border-t border-bone/10 px-6 pt-12 pb-24">
          <h2 id="mas-consejos-title" className="mb-8 text-xs font-semibold font-mono tracking-[0.2em] text-bone/60 uppercase">
            Más consejos
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {morePosts.map((other) => (
              <PostCard key={other.id} post={other} />
            ))}
          </div>
        </section>
      )}
    </>
  )
}
