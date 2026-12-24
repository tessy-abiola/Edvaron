import { Container, Eyebrow, H2, Group, Reveal } from './ui'
import { PRINCIPLES } from '../content'

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-white py-20 sm:py-28">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-6">
          <Eyebrow>About Edvaron</Eyebrow>
          <H2 id="about-title">Bridging the Gap Between Business and Technology.</H2>
          <div className="mt-8 space-y-5 text-[17px] leading-[1.75] text-ed-muted">
            <p>At Edvaron, we believe technology should do more than make a business look good. It should solve problems, improve experiences and create opportunities for growth.</p>
            <p>We work with businesses to build digital experiences, products and practical technology solutions that strengthen their online presence, improve customer journeys and support more efficient operations. Sometimes that is a website. Sometimes it is a web application, a platform or a set of connected systems built around a specific business need.</p>
            <p>Our approach combines business understanding, thoughtful design and technology to deliver solutions aligned with each client's objectives.</p>
          </div>
        </Reveal>

        <Group as="ol" className="lg:col-span-5 lg:col-start-8">
          {PRINCIPLES.map((p, i) => (
            <Reveal as="li" key={p.title} i={i} className="grid grid-cols-[auto_1fr] gap-x-6 border-t border-ed-line py-8 first:border-t-2 first:border-t-ed-coral first:pt-8">
              <span className="font-display text-sm font-semibold tabular-nums text-ed-coral-hover">0{i + 1}</span>
              <div>
                <h3 className="font-display text-xl font-semibold text-ed-charcoal">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-ed-muted">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </Group>
      </Container>
    </section>
  )
}
