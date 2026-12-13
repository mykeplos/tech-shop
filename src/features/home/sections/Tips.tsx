import { motion, useReducedMotion, type Variants } from 'motion/react'
import { PostCard } from '../../../components/ui/PostCard'
import { SectionHeader } from '../../../components/ui/SectionHeader'
import { TextLink } from '../../../components/ui/TextLink'
import { POSTS } from '../../../data/posts'

const EASE = [0.22, 1, 0.36, 1] as const
const STRIP_SIZE = 3

const item: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
}

const grid: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const stripPosts = POSTS.slice(0, STRIP_SIZE)

/** Small strip with the latest tips; the full list lives at /consejos */
export function Tips() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="consejos" aria-labelledby="consejos-title" className="py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          id="consejos-title"
          size="md"
          title="Consejos"
          action={<TextLink href="/consejos">Ver todos</TextLink>}
        />

        <motion.ul
          variants={grid}
          initial={reduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {stripPosts.map((post) => (
            <motion.li key={post.id} variants={item} className="h-full">
              <PostCard post={post} href={`/consejos#${post.id}`} />
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
