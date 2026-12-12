import { SITE_NAME, SITE_NAME_ACCENT, SITE_NAME_BASE } from '../../config/site'
import { CONTACT_EMAIL, SOCIAL_LINKS } from '../../features/contact/contactInfo'
import { SocialIcon } from '../ui/SocialIcon'

type FooterLink = {
  label: string
  href: string
}

const SITE_LINKS: FooterLink[] = [
  { label: 'Consejos', href: '/#consejos' },
  { label: 'Guías', href: '/#guias' },
  { label: 'Contacto', href: '/#contacto' },
]

const LINK_CLASS = 'text-bone/60 transition-colors duration-300 hover:text-red'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-bone/10 bg-charcoal-700">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
        <div className="flex flex-col gap-4">
          <a href="/" data-cursor="link" className="font-display text-3xl tracking-wide text-bone uppercase">
            {SITE_NAME_BASE}
            <span className="text-red">{SITE_NAME_ACCENT}</span>
          </a>
          <p className="max-w-xs text-sm text-bone/50">
            Guías, comparativas y consejos claros para elegir y aprovechar mejor tu tecnología.
          </p>
          <ul className="flex gap-3">
            {SOCIAL_LINKS.map(({ network, label, href }) => (
              <li key={network}>
                <a
                  href={href}
                  data-cursor="link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-full border border-bone/15 text-bone/70 transition-[border-color,color,box-shadow] duration-300 hover:border-red hover:text-bone hover:shadow-[0_0_16px_-4px_rgba(179,38,30,0.7)]"
                >
                  <SocialIcon network={network} className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Secciones">
          <p className="mb-4 text-xs font-semibold tracking-[0.3em] text-bone/40 uppercase">Explorar</p>
          <ul className="flex flex-col gap-2 text-sm">
            {SITE_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a href={href} data-cursor="link" className={LINK_CLASS}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="mb-4 text-xs font-semibold tracking-[0.3em] text-bone/40 uppercase">Contacto</p>
          <ul className="flex flex-col gap-2 text-sm">
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} data-cursor="link" className={LINK_CLASS}>
                {CONTACT_EMAIL}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-bone/10">
        <div className="mx-auto max-w-7xl px-6 py-6 text-xs text-bone/40">
          <p>
            © {year} {SITE_NAME}. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
