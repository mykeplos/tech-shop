import { Compare } from '../features/home/sections/Compare'
import { Contact } from '../features/home/sections/Contact'
import { Guides } from '../features/home/sections/Guides'
import { Hero } from '../features/home/sections/Hero'
import { HowItWorks } from '../features/home/sections/HowItWorks'
import { Marquee } from '../features/home/sections/Marquee'
import { Tips } from '../features/home/sections/Tips'

export function HomePage() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <Marquee />
      <Tips />
      <Guides />
      <Compare />
      <Contact />
    </>
  )
}
