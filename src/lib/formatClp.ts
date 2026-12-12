const CLP = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 })

/** Formats a CLP amount, e.g. 399990 → "$399.990" */
export function formatClp(amount: number): string {
  return CLP.format(amount)
}

/** Formats an ISO date (YYYY-MM-DD) in Chilean Spanish, e.g. "12 de diciembre de 2026" */
export function formatDateEsCl(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric' })
}
