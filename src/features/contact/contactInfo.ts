// TODO: replace with the site's real email
export const CONTACT_EMAIL = 'hola@tech.cl'

export type SocialNetwork = 'instagram' | 'tiktok' | 'youtube'

export type SocialLink = {
  network: SocialNetwork
  label: string
  href: string
}

// TODO: replace with the site's real profiles
export const SOCIAL_LINKS: SocialLink[] = [
  { network: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/' },
  { network: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/' },
  { network: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/' },
]

/** Builds a mailto: URL with a prefilled subject and body. */
export function buildMailtoUrl(name: string, message: string): string {
  const params = new URLSearchParams({
    subject: `Consulta de ${name}`,
    body: message,
  })
  // mailto clients expect %20, not "+", for spaces
  return `mailto:${CONTACT_EMAIL}?${params.toString().replace(/\+/g, '%20')}`
}
