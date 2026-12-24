import { useEffect, useId, useRef } from 'react'
import { Arrow } from '../../components/ui/TextLink'
import type { Question } from './questions'

type QuestionStepProps = {
  question: Question
  onSelect: (value: string) => void
  /** Move focus to the title on mount (after the user answers or goes back) */
  autoFocus: boolean
}

/** One question with its options as large buttons */
export function QuestionStep({ question, onSelect, autoFocus }: QuestionStepProps) {
  const titleId = useId()
  const titleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (autoFocus) titleRef.current?.focus()
  }, [autoFocus])

  return (
    <section aria-labelledby={titleId}>
      <h2
        id={titleId}
        ref={titleRef}
        tabIndex={-1}
        className="font-display text-4xl leading-none text-bone uppercase outline-none md:text-6xl"
      >
        {question.title}
      </h2>
      {question.intro && <p className="mt-4 text-base leading-body text-bone/70 md:text-lg">{question.intro}</p>}

      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {question.options.map((option) => (
          <li key={option.value} className="flex">
            <button
              type="button"
              onClick={() => onSelect(option.value)}
              className="group flex min-h-14 w-full items-center justify-between gap-4 rounded-card border border-bone/15 glass px-5 py-4 text-left transition-[border-color,box-shadow] duration-300 hover:border-red/60 hover:shadow-[0_0_16px_-4px_rgba(179,38,30,0.5)] focus-visible:border-red focus-visible:outline-none"
            >
              <span className="flex flex-col gap-1">
                <span className="text-lg font-semibold text-bone">{option.label}</span>
                {option.hint && <span className="text-sm text-bone/60">{option.hint}</span>}
              </span>
              <Arrow />
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
