import { WHY } from '../content'
import { Container, Eyebrow, H2, Group, Reveal } from './ui'

export default function Why() {
  return (
    <section aria-labelledby="why-title" className="bg-ed-royal py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <Eyebrow dark>Why Choose Edvaron?</Eyebrow>
          <H2 id="why-title" dark>Technology Should Work for Your Business.</H2>
        </Reveal>
        <Group className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:col-span-7">
          {WHY.map((w, i) => (
            <Reveal key={w.title} i={i} className="border-t border-white/20 pt-6">
              <span className="font-display text-sm font-semibold tabular-nums text-ed-soft">0{i + 1}</span>
              <h3 className="mt-3 font-display text-xl font-semibold text-white">{w.title}</h3>
              <p className="mt-2.5 leading-relaxed text-white/70">{w.text}</p>
            </Reveal>
          ))}
        </Group>
      </Container>
    </section>
  )
}
