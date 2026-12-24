import photoJpg from '../assets/founder.jpg'
import photoWebp from '../assets/founder.webp'
import { Container, Eyebrow, H2, Reveal } from './ui'

export default function Founder() {
  return (
    <section id="founder" aria-labelledby="founder-title" className="bg-white py-20 sm:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <figure className="relative mx-auto max-w-[460px] lg:mx-0">
            <span aria-hidden="true" className="settle-block absolute -bottom-4 -right-4 h-full w-full rounded-sm bg-ed-deep sm:-bottom-5 sm:-right-5" />
            <span aria-hidden="true" className="absolute -left-3 -top-3 h-20 w-20 border-l-2 border-t-2 border-ed-coral sm:-left-4 sm:-top-4" />
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm">
            <picture>
              <source srcSet={photoWebp} type="image/webp" />
              <img src={photoJpg} width="960" height="1280" loading="lazy" decoding="async"
                alt="Portrait of the founder of Edvaron, smiling with arms folded, wearing a light blue shirt"
                className="settle-img h-full w-full object-cover object-[50%_22%]" />
            </picture>
            </div>
            <figcaption className="absolute inset-x-0 bottom-0 flex items-center gap-3 rounded-b-sm bg-gradient-to-t from-ed-night/90 to-transparent px-6 pb-5 pt-14 font-display text-[12px] font-semibold uppercase tracking-[0.2em] text-white">
              <span aria-hidden="true" className="h-px w-6 bg-ed-coral" />
              Founder, Edvaron
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-7">
          <Eyebrow>The Person Behind Edvaron</Eyebrow>
          <H2 id="founder-title">Technology Meets Business Understanding.</H2>
          <div className="mt-8 space-y-5 text-[17px] leading-[1.75] text-ed-muted">
            <p>Edvaron is built on the understanding that successful digital solutions require more than technical implementation. They require an understanding of the businesses, people and objectives behind them.</p>
            <p>With experience across business development, digital projects and web technologies, the founder brings a business-oriented perspective to the development of practical digital solutions.</p>
          </div>
          <p className="mt-8 border-l-2 border-ed-coral pl-6 font-display text-xl font-medium leading-snug text-ed-charcoal">
            The focus is simple: understand the problem, identify the right approach and implement technology that serves a meaningful purpose.
          </p>
        </Reveal>
      </Container>
    </section>
  )
}
