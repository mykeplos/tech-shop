import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { PageHero } from '../components/ui/PageHero'
import { MODELS } from '../data/models'
import {
  ANSWER_KEYS,
  ANSWER_PARAMS,
  budgetLabel,
  budgetParam,
  buildQuestion,
  PRIORITY_LABELS,
  questionCount,
  RECOMMENDER_TYPES,
  typeName,
} from '../features/recommender/questions'
import { QuestionStep } from '../features/recommender/QuestionStep'
import { RecommendationList } from '../features/recommender/RecommendationList'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { KEEP_SCROLL_STATE } from '../lib/keepScroll'
import { isComplete, recommend, validAnswers, type PartialAnswers } from '../lib/recommend'
import { GUIDE_PROFILE_LABELS } from '../types/guide'

const EASE = [0.22, 1, 0.36, 1] as const
const TYPE_SLUGS = RECOMMENDER_TYPES.map((type) => type.slug)

/** URL params for the first `count` answers */
function toParams(answers: PartialAnswers, count = ANSWER_KEYS.length): Record<string, string> {
  const params: Record<string, string> = {}
  for (const key of ANSWER_KEYS.slice(0, count)) {
    const value = answers[key]
    if (value === undefined) continue
    params[ANSWER_PARAMS[key]] = key === 'budget' ? budgetParam(value as number | null) : String(value)
  }
  return params
}

export function RecommenderPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const reduceMotion = useReducedMotion()
  // Focus only moves after the user acts, not on first load
  const [interacted, setInteracted] = useState(false)
  useDocumentTitle('Encuentra tu equipo')

  const answers = validAnswers(
    {
      type: searchParams.get(ANSWER_PARAMS.type),
      use: searchParams.get(ANSWER_PARAMS.use),
      budget: searchParams.get(ANSWER_PARAMS.budget),
      priority: searchParams.get(ANSWER_PARAMS.priority),
    },
    TYPE_SLUGS,
    MODELS,
  )
  const total = questionCount(answers)
  const complete = isComplete(answers)
  const answered = complete ? total : ANSWER_KEYS.filter((key) => answers[key] !== undefined).length
  const step = complete ? total : answered

  // Drop invalid or extra params so the URL matches what is shown
  const cleanQuery = new URLSearchParams(toParams(answers)).toString()
  const currentQuery = searchParams.toString()
  useEffect(() => {
    if (currentQuery !== cleanQuery) setSearchParams(cleanQuery, { replace: true, state: KEEP_SCROLL_STATE })
  }, [currentQuery, cleanQuery, setSearchParams])

  const answer = (value: string) => {
    setInteracted(true)
    const key = ANSWER_KEYS[step]
    setSearchParams({ ...toParams(answers, step), [ANSWER_PARAMS[key]]: value }, { state: KEEP_SCROLL_STATE })
  }

  const back = () => {
    setInteracted(true)
    setSearchParams(toParams(answers, step - 1), { state: KEEP_SCROLL_STATE })
  }

  const offset = reduceMotion ? 0 : 24

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Inicio', href: '/' }, { label: 'Encuentra tu equipo' }]}
        title={
          <>
            Encuentra tu <span className="text-red-soft">equipo</span>
          </>
        }
        intro={`Responde ${total} preguntas cortas y te sugerimos modelos según tu uso, presupuesto y lo que más te importa.`}
      />

      <div className="mx-auto max-w-5xl px-6 pb-24">
        <div className="mb-10">
          <div className="mb-3 flex min-h-11 items-center justify-between gap-4">
            <p className="font-mono text-sm text-bone/60" aria-live="polite">
              {complete ? 'Resultado' : `Pregunta ${step + 1} de ${total}`}
            </p>
            {step > 0 && (
              <button
                type="button"
                onClick={back}
                className="min-h-11 px-2 text-sm font-semibold text-bone/70 transition-colors duration-300 hover:text-bone"
              >
                ← Atrás
              </button>
            )}
          </div>
          <div
            role="progressbar"
            aria-label="Progreso"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={answered}
            className="h-1 overflow-hidden rounded-full bg-bone/10"
          >
            <motion.div
              className="h-full origin-left bg-red"
              initial={false}
              animate={{ scaleX: answered / total }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.5, ease: EASE }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step}
            initial={{ opacity: 0, x: offset }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -offset }}
            transition={{ duration: reduceMotion ? 0 : 0.3, ease: EASE }}
          >
            {complete ? (
              <RecommendationList
                result={recommend(answers, MODELS)}
                summary={[
                  typeName(answers.type),
                  GUIDE_PROFILE_LABELS[answers.use],
                  budgetLabel(answers.budget),
                  PRIORITY_LABELS[answers.priority],
                ].join(' · ')}
                autoFocus={interacted}
              />
            ) : (
              <QuestionStep
                question={buildQuestion(ANSWER_KEYS[step], answers.type)}
                onSelect={answer}
                autoFocus={interacted}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  )
}
