const WHATSAPP_NUMBER_PATTERN = /^\d{8,15}$/

function readWhatsAppNumber(): string | null {
  const raw = import.meta.env.VITE_WHATSAPP_NUMBER?.trim() ?? ''
  const digits = raw.replace(/[\s+-]/g, '')
  if (!WHATSAPP_NUMBER_PATTERN.test(digits)) {
    if (import.meta.env.DEV) {
      console.warn('VITE_WHATSAPP_NUMBER is missing or invalid; WhatsApp checkout disabled.')
    }
    return null
  }
  return digits
}

export const env = {
  whatsappNumber: readWhatsAppNumber(),
} as const
