import { MODEL_TYPES, MODELS } from '../../data/models'
import { formatClp } from '../../lib/formatClp'
import {
  budgetOptions,
  NO_BUDGET,
  NON_TYPE_GUIDES,
  priorityOptions,
  useOptions,
  type Budget,
  type PartialAnswers,
  type Priority,
  type RecommenderAnswers,
} from '../../lib/recommend'
import { GUIDE_PROFILE_LABELS, type GuideProfileId } from '../../types/guide'

export type AnswerKey = keyof RecommenderAnswers

/** Question order */
export const ANSWER_KEYS: AnswerKey[] = ['type', 'use', 'budget', 'priority']

/** URL param per answer */
export const ANSWER_PARAMS: Record<AnswerKey, string> = {
  type: 'tipo',
  use: 'uso',
  budget: 'presupuesto',
  priority: 'prioridad',
}

/** Equipment types offered (guides that are a device) */
export const RECOMMENDER_TYPES = MODEL_TYPES.filter((type) => !NON_TYPE_GUIDES.includes(type.slug))

export type QuestionOption = {
  value: string
  label: string
  hint?: string
}

export type Question = {
  title: string
  intro?: string
  options: QuestionOption[]
}

const USE_HINTS: Record<GuideProfileId, string> = {
  student: 'Clases, trabajos y apuntes',
  office: 'Correo, planillas y reuniones',
  gamer: 'Juegos y rendimiento',
  creator: 'Foto, video, música o diseño',
  basic: 'Redes, videos y lo cotidiano',
}

export const PRIORITY_LABELS: Record<Priority, string> = {
  precio: 'Precio',
  bateria: 'Batería',
  potencia: 'Potencia',
  portabilidad: 'Portabilidad',
}

const PRIORITY_HINTS: Record<Priority, string> = {
  precio: 'Gastar lo menos posible',
  bateria: 'Que dure más sin cargar',
  potencia: 'Priorizar la gama más alta',
  portabilidad: 'Que pese poco',
}

export function budgetParam(budget: Budget): string {
  return budget === null ? NO_BUDGET : String(budget)
}

export function budgetLabel(budget: Budget): string {
  return budget === null ? 'Sin tope' : `Hasta ${formatClp(budget)}`
}

export function typeName(slug: string): string {
  return RECOMMENDER_TYPES.find((type) => type.slug === slug)?.name ?? slug
}

/** Number of questions actually asked for the chosen type */
export function questionCount(answers: PartialAnswers): number {
  if (answers.type && priorityOptions(answers.type, MODELS).length === 1) return ANSWER_KEYS.length - 1
  return ANSWER_KEYS.length
}

/** Question for an answer key; options depend on the chosen type */
export function buildQuestion(key: AnswerKey, type: string | undefined): Question {
  if (key === 'type' || type === undefined) {
    return {
      title: '¿Qué equipo buscas?',
      options: RECOMMENDER_TYPES.map((option) => ({ value: option.slug, label: option.name })),
    }
  }
  if (key === 'use') {
    return {
      title: '¿Para qué lo vas a usar?',
      intro: 'Elige el uso principal.',
      options: useOptions(type, MODELS).map((use) => ({
        value: use,
        label: GUIDE_PROFILE_LABELS[use],
        hint: USE_HINTS[use],
      })),
    }
  }
  if (key === 'budget') {
    return {
      title: '¿Cuánto quieres gastar?',
      intro: 'Precios referenciales en Chile.',
      options: budgetOptions(type, MODELS).map((budget) => ({ value: budgetParam(budget), label: budgetLabel(budget) })),
    }
  }
  return {
    title: '¿Qué priorizas?',
    options: priorityOptions(type, MODELS).map((priority) => ({
      value: priority,
      label: PRIORITY_LABELS[priority],
      hint: PRIORITY_HINTS[priority],
    })),
  }
}
