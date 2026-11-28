import { Children, cloneElement, createContext, isValidElement, useContext } from 'react'
import { ArrowRight } from 'lucide-react'
import { useInView } from '../hooks'
import { CALENDLY_URL } from '../content'

export function Container({ className = '', children }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-8 ${className}`}>{children}</div>
}

// A Group observes once and reveals its children as one staggered wave (i = position in the wave).
const GroupContext = createContext(null)

export function Group({ children, className = '', as: Tag = 'div' }) {
  const [ref, inView] = useInView()
  return (
    <GroupContext.Provider value={inView}>
      <Tag ref={ref} className={className}>{children}</Tag>
    </GroupContext.Provider>
  )
}

export function Reveal({ children, delay = 0, i = 0, className = '', as: Tag = 'div' }) {
  const group = useContext(GroupContext)
  const [ref, selfIn] = useInView({ skip: group !== null })
  const inView = group !== null ? group : selfIn
  const ms = Math.min(i * 90, 360) + delay
  return (
    <Tag ref={group !== null ? undefined : ref} className={`reveal ${inView ? 'is-in' : ''} ${className}`} style={ms ? { transitionDelay: `${ms}ms` } : undefined}>
      {children}
    </Tag>
  )
}

export function Eyebrow({ children, dark = false }) {
  return (
    <p className={`mb-5 flex items-center gap-3 font-display text-[12px] font-semibold uppercase tracking-[0.22em] ${dark ? 'text-nx-soft' : 'text-nx-violet'}`}>
      <span aria-hidden="true" className={`eb-line h-px w-8 ${dark ? 'bg-nx-soft' : 'bg-nx-violet'}`} />
      {children}
    </p>
  )
}

// Splits text into words so they can rise in one after another. Real text nodes stay in place, so copy/paste,
// screen readers and line-wrapping behave exactly as for ordinary text.
function splitWords(node, c) {
  if (typeof node === 'string') {
    return node.split(/(\s+)/).map((t) => (t === '' || /^\s+$/.test(t) ? t : <span key={`w${c.n}`} className="w" style={{ '--w': c.n++ }}>{t}</span>))
  }
  if (Array.isArray(node)) return Children.toArray(node).map((ch) => splitWords(ch, c))
  if (isValidElement(node) && node.props.children != null) return cloneElement(node, undefined, splitWords(node.props.children, c))
  return node
}

export function Words({ as: Tag = 'span', hero = false, className = '', children, ...rest }) {
  const [ref, inView] = useInView({ skip: hero })
  const c = { n: 0 }
  return (
    <Tag ref={ref} {...rest} className={`words ${hero ? 'words-hero' : inView ? 'is-in' : ''} ${className}`}>
      {splitWords(children, c)}
    </Tag>
  )
}

export function H2({ children, dark = false, className = '', id }) {
  return (
    <Words as="h2" id={id} className={`font-display text-[1.85rem] font-semibold leading-[1.15] tracking-tight sm:text-4xl lg:text-[2.6rem] ${dark ? 'text-white' : 'text-nx-charcoal'} ${className}`}>
      {children}
    </Words>
  )
}

const VARIANTS = {
  primary: 'bg-nx-violet text-white hover:bg-nx-violet-hover hover:shadow-[0_12px_24px_-14px_rgba(59,21,135,0.95)] border-transparent',
  outlineDark: 'bg-transparent text-white border-white/30 hover:border-white hover:bg-white/5',
  dark: 'bg-nx-night text-white hover:bg-nx-deep hover:shadow-[0_12px_24px_-14px_rgba(14,7,32,0.9)] border-transparent',
  light: 'bg-white text-nx-royal hover:bg-nx-lav border-transparent',
  outlineLight: 'bg-transparent text-nx-charcoal border-nx-charcoal/25 hover:border-nx-violet hover:text-nx-violet',
}

export function Button({ href, variant = 'primary', external = false, arrow = true, className = '', children, ...rest }) {
  const ext = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  return (
    <a
      href={href}
      {...ext}
      {...rest}
      className={`group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md border px-6 py-3 font-display text-[13px] font-semibold uppercase tracking-[0.08em] transition-[background-color,border-color,color,translate,scale,box-shadow] duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985] ${VARIANTS[variant]} ${className}`}
    >
      <span>{children}</span>
      {external && <span className="sr-only"> (opens in a new tab)</span>}
      {arrow && <ArrowRight aria-hidden="true" size={16} strokeWidth={2.25} className="transition-transform duration-200 group-hover:translate-x-1" />}
    </a>
  )
}

export function BookButton({ children = 'Book a Consultation', ...props }) {
  return <Button href={CALENDLY_URL} external {...props}>{children}</Button>
}
