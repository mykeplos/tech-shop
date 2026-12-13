export type NavLink = {
  label: string
  href: string
}

/** Main destinations, shared by the navbar, mobile menu and footer */
export const NAV_LINKS: NavLink[] = [
  { label: 'Guías', href: '/#guias' },
  { label: 'Comparar por uso', href: '/comparar' },
  { label: 'Consejos', href: '/consejos' },
  { label: 'Contacto', href: '/#contacto' },
]

/** Main call to action, shown apart from the links */
export const NAV_CTA: NavLink = { label: 'Comparar modelos', href: '/comparar-modelos' }
