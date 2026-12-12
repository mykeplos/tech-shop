import { useCallback, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { useScrolled } from '../../hooks/useScrolled'
import { CartButton } from '../cart/CartButton'
import { MenuToggle } from './MenuToggle'
import { MobileMenu } from './MobileMenu'

type NavLink = {
  label: string
  href: string
}

const NAV_LINKS: NavLink[] = [
  { label: 'Productos', href: '/#productos' },
  { label: 'Consejos', href: '/#consejos' },
  { label: 'Ofertas', href: '/#ofertas' },
  { label: 'Contacto', href: '/#contacto' },
]

export function Navbar() {
  const scrolled = useScrolled()
  const reduceMotion = useReducedMotion()
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  return (
    <>
      <motion.header
        initial={reduceMotion ? false : { opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="sticky top-0 z-50"
      >
        {/* Backdrop layer: fades in on scroll (opacity only) */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 border-b border-bone/10 bg-charcoal/70 backdrop-blur-md transition-opacity duration-300 ease-out ${
            scrolled && !menuOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <nav className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <a href="/" onClick={closeMenu} className="font-display text-2xl tracking-wide text-bone uppercase">
            Tech <span className="text-red">Shop</span>
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-bone/70 transition-colors hover:text-bone"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href="/#productos"
              className="hidden rounded-full bg-red px-5 py-2 text-sm font-semibold text-bone shadow-[0_0_24px_-6px] shadow-red/60 transition-colors hover:bg-red-600 md:inline-block"
            >
              Ver tienda
            </a>

            <CartButton />

            <MenuToggle
              open={menuOpen}
              onToggle={() => setMenuOpen((open) => !open)}
              controls="mobile-menu"
            />
          </div>
        </nav>
      </motion.header>

      <MobileMenu id="mobile-menu" open={menuOpen} links={NAV_LINKS} onClose={closeMenu} />
    </>
  )
}
