
import { useEffect, useRef, useState } from 'react'
import { CALENDLY_URL } from '../content'
import { BookButton, Container, H2, Reveal } from './ui'

const EMBED_URL = `${CALENDLY_URL}?embed_domain=${window.location.hostname}&embed_type=Inline&hide_gdpr_banner=1&primary_color=14286b`

function CalendlyEmbed() {
  // Start loading the calendar well before it scrolls into view, so it is
  // ready by the time a visitor reaches it, without slowing the first paint.
  const box = useRef(null)
  const [load, setLoad] = useState(false)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    if (load) return
    // Load in the background shortly after the homepage paints, so the
    // calendar is already ready whenever a visitor scrolls to it.
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(() => setLoad(true), { timeout: 1800 })
      : setTimeout(() => setLoad(true), 1200)
    return () => {
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle)
      clearTimeout(idle)
    }
  }, [load])
  return (
    <div ref={box}>
      <div className="relative overflow-hidden rounded-xl bg-white">
        {!ready && (
          <div aria-hidden="true" className="absolute inset-0 grid min-h-[700px] place-items-center bg-ed-mist">
            <div className="text-center">
              <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-[3px] border-ed-line border-t-ed-deep" />
              <p className="font-display text-sm font-semibold text-ed-deep">Loading calendar…</p>
            </div>
          </div>
        )}
        {load && (
          <iframe
            src={EMBED_URL}
            title="Book a consultation with Edvaron"
            width="100%"
            height="750"
            frameBorder="0"
            loading="eager"
            onLoad={() => setReady(true)}
            className="relative min-h-[700px] w-full"
          />
        )}
        {!load && <div className="min-h-[700px] w-full" />}
      </div>

      <div className="mt-4 flex flex-col items-stretch gap-3 rounded-xl border border-white/15 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <p className="text-sm text-white/70">
          Can't see the calendar, or prefer a full-page view?
        </p>

        <BookButton className="w-full sm:w-auto">
          Book on Calendly
        </BookButton>
      </div>
    </div>
  )
}

export default function Consultation() {
  return (
    <section
      id="consultation"
      aria-labelledby="consult-title"
      className="relative overflow-hidden bg-ed-night py-20 sm:py-28"
    >
      <Container className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
        <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
          <p className="mb-5 flex items-center gap-3 font-display text-[12px] font-semibold uppercase tracking-[0.22em] text-ed-soft">
            <span aria-hidden="true" className="h-px w-8 bg-ed-coral" />
            Book a Consultation
          </p>

          <H2 id="consult-title" dark>
            Let's Discuss What Your Business Needs.
          </H2>

          <p className="mt-6 text-[17px] leading-relaxed text-white/75">
            Whether you're looking to build a website, develop a digital
            product, improve your digital presence, generate more enquiries
            or connect your business systems, let's explore the right
            solution for you.
          </p>

          <div className="mt-9">
            <BookButton className="w-full sm:w-auto">
              Book a Consultation
            </BookButton>
          </div>

          <p className="mt-5 text-sm text-white/55">
            Prefer to pick a time here? Use the calendar{' '}
            <span className="hidden lg:inline">on the right</span>
            <span className="lg:hidden">below</span>.
          </p>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-7">
          <CalendlyEmbed />
        </Reveal>
      </Container>
    </section>
  )
}
