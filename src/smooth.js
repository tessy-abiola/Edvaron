import Lenis from 'lenis'

// Smooth, inertial scrolling for mouse wheels and trackpads. Touch screens keep their native momentum scrolling,
// and visitors who ask for reduced motion get the browser's normal scrolling.
let lenis = null
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function initSmooth() {
  if (lenis || reduced()) return
  lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, anchors: false, autoRaf: true })
  window.__lenis = lenis
}

export const pauseScroll = () => lenis?.stop()
export const resumeScroll = () => lenis?.start()

// Anchor navigation: eased glide to a section, honouring the sticky header offset.
export function scrollToId(id) {
  const el = id === 'top' ? null : document.getElementById(id)
  if (id !== 'top' && !el) return
  if (lenis) lenis.scrollTo(el || 0, { duration: 1.25, easing: (t) => 1 - Math.pow(1 - t, 4), force: true })
  else if (el) el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' })
  else window.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' })
}
