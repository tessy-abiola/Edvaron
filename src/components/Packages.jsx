import { Check } from 'lucide-react'
import { PACKAGES } from '../content'
import { BookButton, Container, Eyebrow, H2, Group, Reveal } from './ui'

export default function Packages() {
  return (
    <section id="packages" aria-labelledby="packages-title" className="bg-white py-20 sm:py-28">
      <Container>
        <Reveal className="mx-auto max-w-[760px] text-center">
          <div className="flex justify-center"><Eyebrow>Our Solutions</Eyebrow></div>
          <H2 id="packages-title">Choose the Right Digital Solution for Your Business.</H2>
          <p className="mt-6 text-[17px] leading-relaxed text-ed-muted">
            Different businesses have different requirements, from a first website to a custom digital product. Explore our solutions and find the approach that best aligns with your business objectives.
          </p>
        </Reveal>

        <Group className="mx-auto mt-14 grid max-w-[640px] gap-6 xl:max-w-none xl:grid-cols-3 xl:items-stretch">
          {PACKAGES.map((p, i) => {
            const dark = p.featured
            return (
              <Reveal key={p.n} i={i} className="h-full">
                <article aria-labelledby={`pkg-${p.n}`}
                  className={`relative flex h-full flex-col rounded-xl border p-8 transition-[translate,box-shadow,border-color] duration-300 hover:-translate-y-1.5 sm:p-9 ${dark ? 'border-ed-night bg-ed-night text-white shadow-[0_30px_60px_-30px_rgba(59,21,135,0.6)] hover:shadow-[0_40px_70px_-30px_rgba(59,21,135,0.85)]' : 'border-ed-line bg-white text-ed-charcoal hover:border-ed-violet/50 hover:shadow-[0_26px_50px_-30px_rgba(59,21,135,0.45)]'}`}>
                  {dark && <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 rounded-t-xl bg-ed-coral" />}
                  <p className={`font-display text-[12px] font-semibold uppercase tracking-[0.2em] ${dark ? 'text-ed-coral' : 'text-ed-violet'}`}>Package {p.n}</p>
                  <h3 id={`pkg-${p.n}`} className="mt-3 font-display text-[1.45rem] font-semibold tracking-tight sm:text-[1.6rem] xl:text-[1.4rem]">{p.name}</h3>
                  <p className={`mt-2 text-sm ${dark ? 'text-white/65' : 'text-ed-muted'}`}>{p.label}</p>

                  <div className={`my-7 h-px ${dark ? 'bg-white/15' : 'bg-ed-line'}`} />

                  <p className="font-display text-lg font-semibold leading-snug">{p.headline}</p>
                  <p className={`mt-3 leading-relaxed ${dark ? 'text-white/70' : 'text-ed-muted'}`}>{p.text}</p>

                  <p className={`mb-4 mt-8 font-display text-[12px] font-semibold uppercase tracking-[0.16em] ${dark ? 'text-white/55' : 'text-ed-muted'}`}>What's included</p>
                  <ul className="flex-1 space-y-3">
                    {p.items.map((it) => (
                      <li key={it} className="flex gap-3 text-[15px] leading-snug">
                        <Check size={18} strokeWidth={2.5} aria-hidden="true" className={`mt-px shrink-0 ${dark ? 'text-ed-coral' : 'text-ed-violet'}`} />
                        <span className={dark ? 'text-white/85' : 'text-ed-charcoal/90'}>{it}</span>
                      </li>
                    ))}
                  </ul>

                  <BookButton variant={dark ? 'primary' : 'outlineLight'} className="mt-9 w-full">{p.cta}</BookButton>
                </article>
              </Reveal>
            )
          })}
        </Group>
        <p className="mx-auto mt-8 max-w-[640px] text-center text-sm leading-relaxed text-ed-muted">
          These are flexible service offerings. Final project scope, deliverables and quotations are determined after a consultation.
        </p>
      </Container>
    </section>
  )
}
