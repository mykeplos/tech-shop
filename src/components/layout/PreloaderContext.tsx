import { createContext, useCallback, useMemo, useState, type ReactNode } from 'react'
import { useReducedMotion } from 'motion/react'

export type PreloaderContextValue = {
  /** True once the preloader has fully exited (or immediately when it is skipped) */
  done: boolean
  /** Whether the preloader should be shown at all */
  enabled: boolean
  markDone: () => void
}

export const PreloaderContext = createContext<PreloaderContextValue | null>(null)

type PreloaderProviderProps = {
  children: ReactNode
}

export function PreloaderProvider({ children }: PreloaderProviderProps) {
  const reduceMotion = useReducedMotion()
  const enabled = !reduceMotion
  const [exited, setExited] = useState(false)

  const markDone = useCallback(() => setExited(true), [])

  const value = useMemo(
    () => ({ done: !enabled || exited, enabled, markDone }),
    [enabled, exited, markDone],
  )

  return <PreloaderContext.Provider value={value}>{children}</PreloaderContext.Provider>
}
