import { useEffect, useRef, useState } from 'react'
import { CalendarCheck } from 'lucide-react'
import { CALENDLY_URL } from '../content'
import { useInView } from '../hooks'
import { BookButton, Container, H2, Reveal } from './ui'

const WIDGET_SRC = 'https://assets.calendly.com/assets/external/widget.js'
const EMBED_URL = `${CALENDLY_URL}?hide_gdpr_banner=1&primary_color=7c3aed&text_color=1c1726&background_color=ffffff`

// Loads Calendly's official widget.js once, on demand.
let widgetPromise
function loadCalendlyWidget() {
  if (window.Calendly) return Promise.resolve(window.Calendly)
  if (!widgetPromise) {
    widgetPromise = new Promise((resolve, reject) => {
      const s = document.createElement('script')
      s.src = WIDGET_SRC
      s.async = true
      s.onload = () => (window.Calendly ? resolve(window.Calendly) : reject(new Error('Calendly missing')))
      s.onerror = () => { widgetPromise = undefined; reject(new Error('Calendly script failed')) }
      document.head.appendChild(s)
    })
  }
  return widgetPromise
}

function CalendlyEmbed() {
  // The calendar is initialised only when the section nears the viewport, so it never slows the initial page load.
  const [wrapRef, near] = useInView({ rootMargin: '600px 0px' })
  const mountRef = useRef(null)
  const [state, setState] = useState('idle') // idle | loading | ready | failed

  useEffect(() => {
    if (!near) return
    let cancelled = false
    let timer
    setState('loading')
    loadCalendlyWidget()
      .then((Calendly) => {
        if (cancelled || !mountRef.current) return
        mountRef.current.innerHTML = '' // guards against double init (React StrictMode)
        Calendly.initInlineWidget({ url: EMBED_URL, parentElement: mountRef.current })
        const iframe = mountRef.current.querySelector('iframe')
        const done = () => !cancelled && setState('ready')
        if (iframe) iframe.addEventListener('load', done, { once: true })
        else done()
        timer = setTimeout(() => !cancelled && setState((s) => (s === 'ready' ? s : 'failed')), 12000)
      })
      .catch(() => !cancelled && setState('failed'))
    return () => { cancelled = true; clearTimeout(timer) }
  }, [near])

  return (
    <div ref={wrapRef}>
      <div className="relative overflow-hidden rounded-xl bg-white">
        <div className="relative h-[780px] w-full min-w-[320px] sm:h-[700px]">
          <div ref={mountRef} className="calendly-inline-widget absolute inset-0 [&>iframe]:h-full [&>iframe]:w-full" />
          {state !== 'ready' && (
            <div role="status" className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white px-6 text-center text-nx-muted">
              <CalendarCheck size={30} aria-hidden="true" className="text-nx-violet" />
              <p className="text-sm">
                {state === 'failed'
                  ? "The booking calendar couldn't load here. Please use the Book on Calendly button below."
                  : 'Loading the booking calendar…'}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Permanent fallback: always visible, whether or not the calendar loads */}
      <div className="mt-4 flex flex-col items-stretch gap-3 rounded-xl border border-white/15 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <p className="text-sm text-white/70">Can't see the calendar, or prefer a full-page view?</p>
        <BookButton className="w-full sm:w-auto">Book on Calendly</BookButton>
      </div>
    </div>
  )
}

export default function Consultation() {
  return (
    <section id="consultation" aria-labelledby="consult-title" className="relative overflow-hidden bg-nx-night py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
        <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
          <p className="mb-5 flex items-center gap-3 font-display text-[12px] font-semibold uppercase tracking-[0.22em] text-nx-soft">
            <span aria-hidden="true" className="h-px w-8 bg-nx-soft" />Book a Consultation
          </p>
          <H2 id="consult-title" dark>Let's Discuss What Your Business Needs.</H2>
          <p className="mt-6 text-[17px] leading-relaxed text-white/75">
            Whether you're looking to build a website, develop a digital product, improve your digital presence, generate more enquiries or connect your business systems, let's explore the right solution for you.
          </p>
          <div className="mt-9"><BookButton className="w-full sm:w-auto">Book a Consultation</BookButton></div>
          <p className="mt-5 text-sm text-white/55">Prefer to pick a time here? Use the calendar{' '}<span className="hidden lg:inline">on the right</span><span className="lg:hidden">below</span>.</p>
        </Reveal>
        <Reveal delay={100} className="lg:col-span-7"><CalendlyEmbed /></Reveal>
      </Container>
    </section>
  )
}
