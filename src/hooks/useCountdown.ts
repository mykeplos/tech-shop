import { useEffect, useState } from 'react'

export type CountdownParts = {
  days: number
  hours: number
  minutes: number
  seconds: number
  expired: boolean
}

function getParts(target: number): CountdownParts {
  const remaining = Math.max(0, target - Date.now())
  const totalSeconds = Math.floor(remaining / 1000)
  return {
    days: Math.floor(totalSeconds / 86_400),
    hours: Math.floor((totalSeconds % 86_400) / 3_600),
    minutes: Math.floor((totalSeconds % 3_600) / 60),
    seconds: totalSeconds % 60,
    expired: remaining === 0,
  }
}

export function useCountdown(target: Date): CountdownParts {
  const time = target.getTime()
  const [parts, setParts] = useState(() => getParts(time))

  useEffect(() => {
    setParts(getParts(time))
    const id = window.setInterval(() => {
      const next = getParts(time)
      setParts(next)
      if (next.expired) window.clearInterval(id)
    }, 1000)
    return () => window.clearInterval(id)
  }, [time])

  return parts
}
