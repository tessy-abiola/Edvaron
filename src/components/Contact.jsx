import { useState } from 'react'
import { ArrowRight, CalendarCheck, Loader2, Mail, MessageCircle } from 'lucide-react'
import { CALENDLY_URL, EMAIL, SERVICES, WHATSAPP_DISPLAY, WHATSAPP_URL } from '../content'
import { Container, Eyebrow, H2, Reveal } from './ui'

const ROWS = [
  { icon: Mail, label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
  { icon: MessageCircle, label: 'WhatsApp', value: WHATSAPP_DISPLAY, href: WHATSAPP_URL, external: true },
  { icon: CalendarCheck, label: 'Book a consultation', value: 'Choose a time on our calendar', href: CALENDLY_URL, external: true },
]

const EMPTY = { name: '', email: '', phone: '', service: '', message: '', 'bot-field': '' }

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Please enter your name.'
  if (!v.email.trim()) e.email = 'Please enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (v.phone.trim() && !/^[+\d][\d\s()-]{6,}$/.test(v.phone.trim())) e.phone = 'Please enter a valid phone or WhatsApp number.'
  if (v.message.trim().length < 10) e.message = 'Please tell us a little about your project (at least 10 characters).'
  return e
}

function Field({ id, label, optional, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between text-sm font-semibold text-ed-charcoal">
        {label}{optional && <span className="text-xs font-normal text-ed-muted">Optional</span>}
      </label>
      {children}
      {error && <p id={`${id}-err`} className="mt-1.5 text-sm text-red-700">{error}</p>}
    </div>
  )
}

const input = 'block w-full rounded-md transition-[border-color,box-shadow] border border-ed-line bg-white px-4 py-3 text-[15px] text-ed-charcoal placeholder:text-ed-muted/60 focus:border-ed-violet focus:outline-none focus:ring-2 focus:ring-ed-violet/25 aria-[invalid=true]:border-red-600'

export default function Contact() {
  const [v, setV] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }))
  const a11y = (k) => ({ 'aria-invalid': errors[k] ? 'true' : undefined, 'aria-describedby': errors[k] ? `${k}-err` : undefined })

  const submit = async (e) => {
    e.preventDefault()
    const errs = validate(v)
    setErrors(errs)
    if (Object.keys(errs).length) { document.getElementById(Object.keys(errs)[0])?.focus(); return }
    setStatus('sending')
    try {
      // Delivered by Netlify Forms (see the static form in index.html).
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ 'form-name': 'contact', ...v }).toString(),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('success'); setV(EMPTY)
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-ed-mist py-20 sm:py-28">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-5">
          <Eyebrow>Contact</Eyebrow>
          <H2 id="contact-title">Let's Start a Conversation.</H2>
          <p className="mt-6 text-[17px] leading-relaxed text-ed-muted">
            Have a project or product idea in mind, or need help identifying the right digital solution? Get in touch with Edvaron.
          </p>
          <ul className="mt-10 divide-y divide-ed-line border-y border-ed-line">
            {ROWS.map(({ icon: Icon, label, value, href, external }) => (
              <li key={label}>
                <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="group flex items-center gap-5 py-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-ed-deep ring-1 ring-ed-line transition-colors group-hover:bg-ed-coral group-hover:text-ed-night group-hover:ring-ed-coral">
                    <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-ed-muted">{label}</span>
                    <span className="block break-words font-display text-[1.02rem] font-semibold text-ed-charcoal">{value}</span>
                  </span>
                  <ArrowRight size={18} aria-hidden="true" className="shrink-0 text-ed-coral-hover transition-transform group-hover:translate-x-1" />
                  {external && <span className="sr-only">(opens in a new tab)</span>}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-7">
          <form onSubmit={submit} noValidate aria-labelledby="form-title" className="rounded-xl border border-ed-line bg-white p-6 sm:p-9">
            <h3 id="form-title" className="font-display text-xl font-semibold">Send us a message</h3>
            <p className="mt-1.5 text-sm text-ed-muted">Tell us about your project and we'll get back to you.</p>

            {/* honeypot */}
            <p className="sr-only" aria-hidden="true"><label>Leave this field empty<input name="bot-field" tabIndex={-1} autoComplete="off" value={v['bot-field']} onChange={set('bot-field')} /></label></p>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <Field id="name" label="Full name" error={errors.name}>
                <input id="name" name="name" autoComplete="name" value={v.name} onChange={set('name')} className={input} {...a11y('name')} />
              </Field>
              <Field id="email" label="Email address" error={errors.email}>
                <input id="email" name="email" type="email" autoComplete="email" value={v.email} onChange={set('email')} className={input} {...a11y('email')} />
              </Field>
              <Field id="phone" label="Phone / WhatsApp" optional error={errors.phone}>
                <input id="phone" name="phone" type="tel" autoComplete="tel" value={v.phone} onChange={set('phone')} className={input} {...a11y('phone')} />
              </Field>
              <Field id="service" label="Service of interest" optional>
                <select id="service" name="service" value={v.service} onChange={set('service')} className={input}>
                  <option value="">Select a service</option>
                  {SERVICES.map((s) => <option key={s.title} value={s.title}>{s.title}</option>)}
                  <option value="Not sure yet">Not sure yet</option>
                </select>
              </Field>
              <div className="sm:col-span-2">
                <Field id="message" label="Your message" error={errors.message}>
                  <textarea id="message" name="message" rows={5} value={v.message} onChange={set('message')} className={`${input} resize-y`} {...a11y('message')} />
                </Field>
              </div>
            </div>

            <button type="submit" disabled={status === 'sending'}
              className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-md bg-ed-violet px-7 py-3 font-display text-[13px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-ed-violet-hover disabled:opacity-70 sm:w-auto">
              {status === 'sending' ? <><Loader2 size={16} className="animate-spin" aria-hidden="true" /> Sending…</> : <>Send message <ArrowRight size={16} aria-hidden="true" /></>}
            </button>

            <div role="status" aria-live="polite" className="mt-5 empty:hidden">
              {status === 'success' && <p className="rounded-md bg-emerald-50 px-4 py-3 text-sm text-emerald-900">Thank you. Your message has been sent and we'll be in touch soon.</p>}
              {status === 'error' && (
                <p className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-900">
                  We couldn't send your message. Please email <a className="font-semibold underline" href={`mailto:${EMAIL}`}>{EMAIL}</a> or message us on <a className="font-semibold underline" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">WhatsApp</a>.
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </Container>
    </section>
  )
}
