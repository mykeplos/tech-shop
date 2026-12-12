/** Wraps `value` into the [min, max) range, e.g. for infinite marquees. */
export function wrap(min: number, max: number, value: number): number {
  const range = max - min
  return ((((value - min) % range) + range) % range) + min
}
