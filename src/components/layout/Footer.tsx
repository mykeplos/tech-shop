export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer id="contacto" className="border-t border-bone/10 bg-charcoal-700">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <a href="/" className="font-display text-xl tracking-wide text-bone uppercase">
          Tech <span className="text-red">Shop</span>
        </a>
        <p className="text-sm text-bone/50">
          © {year} Tech Shop. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}
