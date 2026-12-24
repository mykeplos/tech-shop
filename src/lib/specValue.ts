import type { ModelSpecKey, ModelSpecs } from '../types/guide'

type Unit = { suffix: string; pattern: RegExp; factor: number }

/** Comparable dimensions: units are tried in order, the first one every value has wins */
type Rule = { better: 'higher' | 'lower'; dimensions: Unit[][] }

const NUMBER = String.raw`(\d+(?:\.\d{3})*(?:,\d+)?)`

function unit(suffix: string, factor = 1): Unit {
  return { suffix, pattern: new RegExp(`${NUMBER}\\s*${suffix}(?![a-zA-Z])`, 'i'), factor }
}

const RULES: Partial<Record<ModelSpecKey, Rule>> = {
  ram: { better: 'higher', dimensions: [[unit('GB'), unit('TB', 1024)]] },
  storage: { better: 'higher', dimensions: [[unit('GB'), unit('TB', 1024)]] },
  // Battery: capacity first (mAh, then Wh), then rated hours
  battery: { better: 'higher', dimensions: [[unit('mAh')], [unit('Wh')], [unit('h')]] },
  weight: { better: 'lower', dimensions: [[unit('kg', 1000), unit('g')]] },
  refreshRate: { better: 'higher', dimensions: [[unit('Hz')]] },
}

/** Parses a Spanish-formatted number: "5.500" → 5500, "1,24" → 1.24 */
function parseNumber(raw: string): number {
  return Number(raw.replace(/\./g, '').replace(',', '.'))
}

function extract(value: string, units: Unit[]): number | null {
  for (const { pattern, factor } of units) {
    const match = pattern.exec(value)
    if (match) return parseNumber(match[1]) * factor
  }
  return null
}

/**
 * Indexes of the best value in a row, or [] when the row isn't comparable:
 * needs at least 2 values in the same unit and not all equal.
 */
export function bestIndexes(key: ModelSpecKey, values: (string | undefined)[]): number[] {
  const rule = RULES[key]
  if (!rule) return []
  return pickBest(values, rule)
}

/** Best (lowest) price among [min, max] ranges, by midpoint */
export function cheapestIndexes(ranges: [number, number][]): number[] {
  return bestOf(
    ranges.map(([min, max]) => (min + max) / 2),
    'lower',
  )
}

function pickBest(values: (string | undefined)[], rule: Rule): number[] {
  const present = values.filter((value): value is string => value !== undefined)
  if (present.length < 2 || present.length !== values.length) return []
  for (const units of rule.dimensions) {
    const numbers = present.map((value) => extract(value, units))
    if (numbers.every((number): number is number => number !== null)) return bestOf(numbers, rule.better)
  }
  return []
}

function bestOf(numbers: number[], better: 'higher' | 'lower'): number[] {
  const target = better === 'higher' ? Math.max(...numbers) : Math.min(...numbers)
  if (numbers.every((number) => number === target)) return []
  return numbers.flatMap((number, index) => (number === target ? [index] : []))
}

/** Rule label for a comparable row, e.g. "más es mejor" */
export function betterHint(key: ModelSpecKey): string | null {
  const rule = RULES[key]
  if (!rule) return null
  return rule.better === 'higher' ? 'Más es mejor' : 'Menos es mejor'
}

/** Spec keys present in any of the given specs, in group order */
export function presentKeys(keys: ModelSpecKey[], specs: ModelSpecs[]): ModelSpecKey[] {
  return keys.filter((key) => specs.some((spec) => spec[key] !== undefined))
}

/** A spec number in a common unit, plus the matched text (e.g. "5.500 mAh") */
export type Measure = { value: number; text: string }

export type Measures = {
  /** First unit of the shared dimension, e.g. "mAh", "Wh", "h", "kg" */
  unit: string
  better: 'higher' | 'lower'
  /** One per input value; null where the value is missing or in another unit */
  measures: (Measure | null)[]
}

/**
 * Measures in the first dimension that at least `min` values share.
 * Values without data stay null: they are never guessed.
 */
export function comparableMeasures(key: ModelSpecKey, values: (string | undefined)[], min = 2): Measures | null {
  const rule = RULES[key]
  if (!rule) return null
  for (const units of rule.dimensions) {
    const measures = values.map((value) => (value === undefined ? null : measure(value, units)))
    if (measures.filter((item) => item !== null).length >= min) {
      return { unit: units[0].suffix, better: rule.better, measures }
    }
  }
  return null
}

function measure(value: string, units: Unit[]): Measure | null {
  for (const { pattern, factor } of units) {
    const match = pattern.exec(value)
    if (match) return { value: parseNumber(match[1]) * factor, text: match[0] }
  }
  return null
}
