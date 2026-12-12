import { Reveal } from '../../../components/ui/Reveal'
import { ParallaxWord } from '../../../components/ui/ParallaxWord'
import { motion, useReducedMotion, type Variants } from 'motion/react'
import { PostCard } from '../../../components/ui/PostCard'
import { POSTS } from '../../../data/posts'

const EASE = [0.22, 1, 0.36, 1] as const

const item: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
}

const grid: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const featuredPost = POSTS.find((post) => post.featured) ?? POSTS[0]
const latestPosts = POSTS.filter((post) => post.id !== featuredPost.id).slice(0, 3)

export function Tips() {
  const reduceMotion = useReducedMotion()
  const initial = reduceMotion ? false : 'hidden'

  return (
    <section id="consejos" className="relative isolate overflow-hidden py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative mb-10 text-center md:text-left">
          <ParallaxWord
            distance={15}
            className="absolute -top-6 left-1/2 -z-10 -translate-x-1/2 font-display text-[22vw] leading-none whitespace-nowrap text-bone/3 uppercase md:left-0 md:translate-x-0 md:text-[14vw]"
          >
            Consejos
          </ParallaxWord>
          <Reveal>
            <p className="mb-3 text-xs font-semibold font-mono tracking-[0.2em] text-red-soft uppercase">
              Aprende antes de comprar
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-5xl leading-none text-bone uppercase md:text-7xl">
              Consejos
            </h2>
          </Reveal>
        </div>

        <motion.div
          variants={item}
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="mb-6"
        >
          <PostCard post={featuredPost} featured />
        </motion.div>

        <motion.div
          variants={grid}
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {latestPosts.map((post) => (
            <motion.div key={post.id} variants={item}>
              <PostCard post={post} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
