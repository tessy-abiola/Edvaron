import logoMark from '../assets/edvaron-mark.svg'
import { TAGLINE } from '../content'
import { BookButton, Button, Container, Words } from './ui'
import { scrollToId } from '../smooth'

export default function Hero() {
  const toServices = (e) => {
    e.preventDefault()
    scrollToId('services')
  }
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-ed-night">
      {/* Brand mark: flat, anchored to the right edge and cropped by it */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-full lg:w-[54%]">
        <img src={logoMark} alt="" width="640" height="640" className="hero-mark absolute right-[-30%] top-[70%] w-[98vw] max-w-none opacity-[0.15] sm:right-[-12%] sm:top-[66%] sm:w-[470px] sm:opacity-[0.2] lg:right-[-4%] lg:top-1/2 lg:w-[min(42vw,640px)] lg:opacity-100" />
      </div>

      <Container className="flex min-h-[calc(100svh-72px)] max-h-[860px] items-center py-16 sm:py-24">
        <div className="max-w-[640px]">
          <p style={{ '--i': 0 }} className="hero-seq mb-7 flex items-center gap-3 font-display text-[12px] font-semibold uppercase tracking-[0.2em] text-ed-soft sm:text-[13px]">
            <span aria-hidden="true" className="h-px w-8 bg-ed-coral" />
            {TAGLINE}
          </p>
          <Words as="h1" hero id="hero-title" className="font-display text-[2.35rem] font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
            We Build Digital Experiences and Products That <span className="text-ed-soft">Move Businesses Forward.</span>
          </Words>
          <p style={{ '--i': 2 }} className="hero-seq mt-7 max-w-[560px] text-base leading-relaxed text-white/75 sm:text-lg">
            Edvaron helps businesses establish their digital presence, streamline processes and turn ideas and challenges into practical technology solutions. From websites and sales funnels to custom digital products and integrations, we build around what your business actually needs.
          </p>
          <div style={{ '--i': 3 }} className="hero-seq mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <BookButton>Book a Consultation</BookButton>
            <Button href="#services" onClick={toServices} variant="outlineDark" arrow={false}>Explore Our Services</Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
