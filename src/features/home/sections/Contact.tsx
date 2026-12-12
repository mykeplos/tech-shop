import { useState, type FormEvent, type ReactNode } from 'react'
import { ParallaxWord } from '../../../components/ui/ParallaxWord'
import { Reveal } from '../../../components/ui/Reveal'
import { CONTACT_EMAIL, SOCIAL_LINKS, buildMailtoUrl } from '../../contact/contactInfo'

type ContactItemProps = {
  label: string
  children: ReactNode
}

function ContactItem({ label, children }: ContactItemProps) {
  return (
    <div className="rounded-card border border-bone/10 glass p-5 transition-colors duration-300 hover:border-red/50">
      <p className="mb-2 text-xs font-semibold font-mono tracking-[0.2em] text-red-soft uppercase">{label}</p>
      <div className="text-lg text-bone">{children}</div>
    </div>
  )
}

const FIELD_CLASS =
  'w-full rounded-xl border border-bone/15 bg-charcoal-700/60 px-4 py-3 text-bone placeholder:text-bone/30 transition-colors duration-300 focus:border-red focus:outline-none'

export function Contact() {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    window.location.href = buildMailtoUrl(name.trim(), message.trim())
  }

  return (
    <section id="contacto" className="relative isolate overflow-hidden py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative mb-10 text-center md:text-left">
          <ParallaxWord
            distance={-15}
            className="absolute -top-6 left-1/2 -z-10 -translate-x-1/2 font-display text-[22vw] leading-none whitespace-nowrap text-bone/3 uppercase md:left-0 md:translate-x-0 md:text-[14vw]"
          >
            Contacto
          </ParallaxWord>
          <Reveal>
            <p className="mb-3 text-xs font-semibold font-mono tracking-[0.2em] text-red-soft uppercase">
              ¿Tienes una duda? Escríbenos
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-5xl leading-none text-bone uppercase md:text-7xl">
              Contacto
            </h2>
          </Reveal>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          <Reveal className="flex flex-col gap-4">
            <ContactItem label="Email">
              <a href={`mailto:${CONTACT_EMAIL}`} className="transition-colors duration-300 hover:text-red">
                {CONTACT_EMAIL}
              </a>
            </ContactItem>
            <ContactItem label="Redes">
              <ul className="flex flex-wrap gap-x-5 gap-y-1">
                {SOCIAL_LINKS.map(({ network, label, href }) => (
                  <li key={network}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors duration-300 hover:text-red"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </ContactItem>
          </Reveal>

          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="relative isolate flex h-full flex-col gap-4 overflow-hidden rounded-3xl border border-bone/10 bg-charcoal-600 p-6 shadow-[0_0_48px_-16px_rgba(179,38,30,0.5)] md:p-8"
            >
              <div
                aria-hidden="true"
                className="absolute -right-1/4 -bottom-1/3 -z-10 size-96 rounded-full bg-red/15 blur-3xl"
              />
              <label className="flex flex-col gap-2 text-sm font-semibold text-bone/70">
                Nombre
                <input
                  type="text"
                  name="name"
                  required
                  maxLength={80}
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="¿Cómo te llamas?"
                  className={FIELD_CLASS}
                />
              </label>
              <label className="flex flex-1 flex-col gap-2 text-sm font-semibold text-bone/70">
                Mensaje
                <textarea
                  name="message"
                  required
                  rows={5}
                  maxLength={1000}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Cuéntanos tu duda o qué te gustaría que analicemos"
                  className={`${FIELD_CLASS} flex-1 resize-none`}
                />
              </label>

              <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
                <p className="text-sm text-bone/60">Se abrirá tu app de correo con tu mensaje.</p>
                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-red px-8 py-3.5 text-sm font-semibold tracking-wide text-bone uppercase shadow-[0_0_24px_-4px_rgba(179,38,30,0.6)] transition-[background-color,transform] duration-300 hover:bg-red-600 active:scale-95"
                >
                  Enviar por email
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
