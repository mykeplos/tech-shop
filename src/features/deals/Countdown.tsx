import { useCountdown } from '../../hooks/useCountdown'
import { FlipDigit } from './FlipDigit'

type CountdownProps = {
  target: Date
}

type Unit = {
  label: string
  value: number
}

export function Countdown({ target }: CountdownProps) {
  const { days, hours, minutes, seconds, expired } = useCountdown(target)

  if (expired) {
    return <p className="text-sm font-semibold tracking-[0.2em] text-bone/60 uppercase">Oferta finalizada</p>
  }

  const units: Unit[] = [
    { label: 'Días', value: days },
    { label: 'Hrs', value: hours },
    { label: 'Min', value: minutes },
    { label: 'Seg', value: seconds },
  ]

  return (
    <div
      role="timer"
      aria-label={`La oferta termina en ${days} días, ${hours} horas y ${minutes} minutos`}
      className="flex gap-2 sm:gap-3"
    >
      {units.map((unit) => (
        <div
          key={unit.label}
          aria-hidden="true"
          className="flex min-w-16 flex-col items-center rounded-xl border border-bone/10 bg-charcoal-700/70 px-3 py-2"
        >
          <span className="flex font-display text-3xl leading-none text-bone tabular-nums sm:text-4xl">
            {String(unit.value)
              .padStart(2, '0')
              .split('')
              .map((digit, index) => (
                <FlipDigit key={index} digit={digit} />
              ))}
          </span>
          <span className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-bone/50 uppercase">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  )
}
