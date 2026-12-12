import { useId, useState, type ReactNode } from 'react'
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'motion/react'

export type AccordionItem = {
  id: string
  title: ReactNode
  content: ReactNode
}

type AccordionProps = {
  items: AccordionItem[]
}

const EASE = [0.22, 1, 0.36, 1] as const

export function Accordion({ items }: AccordionProps) {
  const baseId = useId()
  const reduceMotion = useReducedMotion()
  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <LayoutGroup id={baseId}>
      <ul className="flex flex-col gap-3">
        {items.map(({ id, title, content }) => {
          const open = openId === id
          const buttonId = `${baseId}-${id}-button`
          const panelId = `${baseId}-${id}-panel`

          return (
            <motion.li
              key={id}
              layout={reduceMotion ? false : 'position'}
              transition={{ duration: 0.35, ease: EASE }}
              className={`overflow-hidden rounded-2xl border bg-charcoal-600/70 transition-[border-color,box-shadow] duration-300 ${
                open
                  ? 'border-red/50 shadow-[0_0_32px_-12px_rgba(179,38,30,0.6)]'
                  : 'border-bone/10 hover:border-bone/25'
              }`}
            >
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setOpenId(open ? null : id)}
                  className="flex w-full items-center justify-between gap-6 px-5 py-4 text-left font-semibold text-bone md:px-6 md:py-5"
                >
                  <span>{title}</span>
                  <span
                    aria-hidden="true"
                    className={`relative size-4 shrink-0 transition-transform duration-300 ease-out motion-reduce:transition-none ${
                      open ? 'rotate-45' : ''
                    }`}
                  >
                    <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-red" />
                    <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 rounded-full bg-red" />
                  </span>
                </button>
              </h3>

              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    initial={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
                    animate={{ opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE, delay: 0.05 } }}
                    exit={{ opacity: 0, transition: { duration: 0.15 } }}
                    className="px-5 pb-5 text-bone/70 md:px-6 md:pb-6"
                  >
                    {content}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.li>
          )
        })}
      </ul>
    </LayoutGroup>
  )
}
