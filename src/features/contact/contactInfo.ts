export const CONTACT_EMAIL = 'hola@techshop.cl'

export const BUSINESS_HOURS = ['Lunes a viernes · 9:00 a 19:00', 'Sábado · 10:00 a 14:00']

export type SocialNetwork = 'instagram' | 'tiktok' | 'youtube'

export type SocialLink = {
  network: SocialNetwork
  label: string
  href: string
}

// TODO: replace with the shop's real profiles
export const SOCIAL_LINKS: SocialLink[] = [
  { network: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/' },
  { network: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/' },
  { network: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/' },
]

/** Formats a digits-only phone (e.g. 56912345678) for display: +56 9 1234 5678 */
export function formatPhone(digits: string): string {
  const match = /^56(9)(\d{4})(\d{4})$/.exec(digits)
  return match ? `+56 ${match[1]} ${match[2]} ${match[3]}` : `+${digits}`
}

export function buildContactMessage(name: string, message: string): string {
  return [`¡Hola! Soy ${name}.`, '', message].join('\n')
}
