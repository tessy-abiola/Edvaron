import { ArrowUpRight, Blocks, Cable, Filter, LayoutTemplate, LifeBuoy, Monitor } from 'lucide-react'
import { CALENDLY_URL, SERVICES } from '../content'
import { Container, Eyebrow, H2, Group, Reveal } from './ui'

const ICONS = { Monitor, LayoutTemplate, Filter, Blocks, Cable, LifeBuoy }

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-ed-mist py-20 sm:py-28">
      <Container>
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <Eyebrow>Our Services</Eyebrow>
            <H2 id="services-title">Technology Solutions for Every Stage of Business Growth.</H2>
          </div>
          <p className="text-[17px] leading-relaxed text-ed-muted lg:col-span-5">
            Whether you're establishing your online presence, improving your sales process, connecting your business systems or building something new, Edvaron provides solutions designed around your needs.
          </p>
        </Reveal>

        <Group className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[s.icon]
            return (
              <Reveal key={s.title} i={i} className="lg:col-span-2">
                <article className="group flex h-full flex-col rounded-xl border border-ed-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-ed-violet/60 hover:shadow-[0_18px_40px_-24px_rgba(59,21,135,0.35)] sm:p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-ed-lav/60 text-ed-deep transition-[background-color,color,scale] duration-300 group-hover:bg-ed-coral group-hover:text-ed-night group-hover:scale-105">
                    <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-display text-[1.2rem] font-semibold leading-snug text-ed-charcoal">{s.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-ed-muted">{s.text}</p>
                  <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer"
                    className="mt-7 inline-flex items-center gap-1.5 self-start font-display text-[13px] font-semibold uppercase tracking-[0.08em] text-ed-violet hover:text-ed-deep">
                    Enquire about this service
                    <ArrowUpRight size={16} aria-hidden="true" className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    <span className="sr-only"> (opens booking page in a new tab)</span>
                  </a>
                </article>
              </Reveal>
            )
          })}
        </Group>
      </Container>
    </section>
  )
}
