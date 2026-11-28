import { FLEXIBLE } from '../content'
import { BookButton, Container, Eyebrow, H2, Group, Reveal } from './ui'

export default function Flexible() {
  return (
    <section aria-labelledby="flex-title" className="bg-nx-mist py-20 sm:py-24">
      <Container>
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <Eyebrow>Flexible Solutions</Eyebrow>
            <H2 id="flex-title">Need Something More Specific?</H2>
          </div>
          <p className="text-[17px] leading-relaxed text-nx-muted lg:col-span-5">
            Not every business needs a complete package. Nexora also provides individual services, from landing pages and integrations to custom digital products, tailored to specific business requirements.
          </p>
        </Reveal>

        <Group className="mt-12 grid gap-x-10 gap-y-0 sm:grid-cols-2 lg:grid-cols-4">
          {FLEXIBLE.map((f, i) => (
            <Reveal key={f.title} i={i} className="border-t-2 border-nx-violet py-7 transition-colors duration-300 hover:border-nx-deep lg:pr-2">
              <h3 className="font-display text-lg font-semibold text-nx-charcoal">{f.title}</h3>
              <p className="mt-2.5 leading-relaxed text-nx-muted">{f.text}</p>
            </Reveal>
          ))}
        </Group>

        <Reveal className="mt-8 flex">
          <BookButton variant="dark" className="w-full sm:w-auto">Discuss Your Requirements</BookButton>
        </Reveal>
      </Container>
    </section>
  )
}
