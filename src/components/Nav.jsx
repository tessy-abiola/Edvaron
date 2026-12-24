import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import logo from '../assets/edvaron-logo.svg'
import { NAV } from '../content'
import { useActiveSection } from '../hooks'
import { BookButton, Container } from './ui'
import { pauseScroll, resumeScroll, scrollToId } from '../smooth'

const IDS = NAV.map((n) => n.id)
const ALIASES = { founder: 'about', consultation: 'contact' }

export default function Nav() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(IDS, ALIASES)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const bar = useRef(null)
  const openRef = useRef(false)
  openRef.current = open

  // One scroll handler, at most once per frame: reading-progress line, shadow, and the hide/reveal logic.
  // The header stays `sticky` (it keeps its place in the page flow) and only slides with a transform,
  // so hiding and showing it can never move the content.
  useEffect(() => {
    let raf = 0
    let lastY = Math.max(0, window.scrollY)
    let run = 0 // distance travelled in the current direction (px)
    const tick = () => {
      raf = 0
      const el = document.documentElement
      const y = Math.max(0, el.scrollTop) // ignore iOS rubber-banding above the top
      const max = el.scrollHeight - el.clientHeight
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`
      setScrolled(y > 8)

      const dy = y - lastY
      lastY = y
      if (dy === 0) return
      run = Math.sign(dy) === Math.sign(run) ? run + dy : dy // a change of direction restarts the count
      if (y <= 8 || openRef.current) setHidden(false)        // top of the page, or the mobile menu is open
      else if (run > 10 && y > 120) setHidden(true)          // scrolling down, past the header: slide away
      else if (run < -6) setHidden(false)                    // any deliberate scroll up: slide back
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick) }
    tick()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf) }
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (open) pauseScroll(); else resumeScroll()
    if (open) setHidden(false)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    const onResize = () => window.innerWidth >= 1024 && setOpen(false)
    window.addEventListener('resize', onResize)
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('resize', onResize); document.body.style.overflow = ''; resumeScroll() }
  }, [open])

  const go = (id) => (e) => {
    e.preventDefault()
    setOpen(false)
    setTimeout(() => scrollToId(id), 0) // after the menu closes and scrolling is re-enabled
    history.replaceState(null, '', id === 'top' ? '#' : `#${id}`)
  }

  const glass = scrolled && !open // floating frosted bar once the page has moved; flat strip at the top and while the menu is open

  return (
    <header
      onFocusCapture={() => setHidden(false)} // keyboard users tabbing into a hidden header bring it back
      className={`sticky top-0 z-50 h-[72px] will-change-[translate] transition-[translate] duration-[420ms] ease-[cubic-bezier(.22,.7,.2,1)] ${hidden ? '-translate-y-[calc(100%+40px)]' : 'translate-y-0'}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-ed-charcoal">Skip to content</a>
      {/* The header keeps a fixed 72px slot in the page; the visible bar inside it changes from a flat strip at the
          top of the page into a floating frosted-glass bar once the page has scrolled. Nothing around it moves. */}
      <div className={`absolute overflow-hidden transition-[inset,height,border-radius,background-color,box-shadow,border-color,backdrop-filter] duration-500 ease-[cubic-bezier(.22,.7,.2,1)] ${glass
        ? 'inset-x-2 top-2 rounded-2xl border border-white/15 bg-ed-night/65 shadow-[0_18px_40px_-18px_rgba(14,7,32,0.85)] backdrop-blur-xl backdrop-saturate-150 sm:inset-x-5'
        : 'inset-x-0 top-0 rounded-none border border-transparent border-b-white/10 bg-ed-night backdrop-blur-0'} ${glass ? 'h-14 sm:h-[60px]' : 'h-[72px]'}`}>
      <Container className="flex h-full items-center justify-between">
        <a href="#top" onClick={go('top')} aria-label="Edvaron, home" className="shrink-0 transition-opacity duration-200 hover:opacity-85 active:opacity-70">
          <img src={logo} alt="Edvaron" width="933" height="228" className="h-9 w-auto sm:h-10" />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={go(n.id)} aria-current={active === n.id ? 'true' : undefined}
              className={`relative py-2 text-sm font-medium transition-colors after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-left after:bg-ed-coral after:transition-transform ${active === n.id ? 'text-white after:scale-x-100' : 'text-white/70 after:scale-x-0 hover:text-white hover:after:scale-x-100'}`}>
              {n.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block"><BookButton arrow={false} className="!min-h-11 !px-5">Book a Consultation</BookButton></div>

        <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}
          className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-md text-white hover:bg-white/10 lg:hidden">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </Container>

      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2px]">
          <div ref={bar} className="h-full origin-left bg-ed-coral" style={{ transform: 'scaleX(0)' }} />
        </div>
      </div>

      {open && (
        <div id="mobile-menu" data-lenis-prevent className="menu-panel absolute inset-x-0 top-[72px] h-[calc(100dvh-72px)] overflow-y-auto border-t border-white/10 bg-ed-night lg:hidden">
          <Container className="flex flex-col py-6">
            <nav aria-label="Mobile" className="flex flex-col">
              {NAV.map((n) => (
                <a key={n.id} href={`#${n.id}`} onClick={go(n.id)}
                  className={`border-b border-white/10 py-4 font-display text-xl font-medium ${active === n.id ? 'text-ed-coral' : 'text-white'}`}>
                  {n.label}
                </a>
              ))}
            </nav>
            <BookButton className="mt-8 w-full">Book a Consultation</BookButton>
          </Container>
        </div>
      )}
    </header>
  )
}
