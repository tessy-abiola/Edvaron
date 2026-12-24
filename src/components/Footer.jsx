import logo from '../assets/edvaron-logo.svg'
import { CALENDLY_URL, EMAIL, FOOTER_SERVICES, NAV, TAGLINE, WHATSAPP_DISPLAY, WHATSAPP_URL } from '../content'
import { Container } from './ui'

const link = 'bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_1px] bg-[position:0_100%] bg-no-repeat pb-0.5 text-white/70 transition-[background-size,color] duration-300 hover:bg-[length:100%_1px] hover:text-white'
const head = 'mb-5 font-display text-[12px] font-semibold uppercase tracking-[0.2em] text-ed-soft'

export default function Footer() {
  return (
    <footer className="bg-ed-night text-sm text-white">
      <Container className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <img src={logo} alt="Edvaron" width="933" height="228" loading="lazy" className="h-10 w-auto" />
          <p className="mt-6 max-w-[290px] leading-relaxed text-white/70">{TAGLINE}</p>
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 border-b border-ed-coral pb-1 font-display text-[13px] font-semibold uppercase tracking-[0.08em] text-white hover:text-ed-coral">
            Book a Consultation<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <nav aria-label="Footer" className="lg:col-span-2">
          <h2 className={head}>Navigate</h2>
          <ul className="space-y-3">{NAV.map((n) => <li key={n.id}><a className={link} href={`#${n.id}`}>{n.label}</a></li>)}</ul>
        </nav>
        <div className="lg:col-span-3">
          <h2 className={head}>Services</h2>
          <ul className="space-y-3">{FOOTER_SERVICES.map((s) => <li key={s}><a className={link} href="#services">{s}</a></li>)}</ul>
        </div>
        <div className="lg:col-span-3">
          <h2 className={head}>Get in touch</h2>
          <ul className="space-y-3">
            <li><a className={`${link} break-all`} href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li><a className={link} href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">WhatsApp: {WHATSAPP_DISPLAY}<span className="sr-only"> (opens in a new tab)</span></a></li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="py-6 text-xs text-white/50">© {new Date().getFullYear()} Edvaron. All rights reserved.</Container>
      </div>
    </footer>
  )
}
