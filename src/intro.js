// Welcome screen. The markup and its animation live in index.html / index.css so it paints before any JavaScript
// runs; this file only decides when it leaves.
import { pauseScroll, resumeScroll } from './smooth'

export function runIntro() {
  const root = document.documentElement
  const el = document.getElementById('intro')
  if (root.dataset.intro !== 'on' || !el) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const HOLD = reduced ? 1800 : 4300 // ms the welcome stays up (measured from first paint)
  const start = performance.now()
  let done = false
  pauseScroll()

  const finish = () => {
    if (done) return
    done = true
    el.classList.add('is-out')
    setTimeout(() => { delete root.dataset.intro; resumeScroll() }, reduced ? 0 : 380) // hero starts as the curtain lifts
    setTimeout(() => { el.remove(); window.scrollTo(0, 0) }, reduced ? 400 : 1100)
  }
  const ready = Promise.all([
    document.fonts?.ready ?? Promise.resolve(),
    document.readyState === 'complete' ? Promise.resolve() : new Promise((r) => addEventListener('load', r, { once: true })),
  ])
  ready.then(() => setTimeout(finish, Math.max(0, HOLD - (performance.now() - start))))
  setTimeout(finish, 9000) // never trap a visitor on a slow connection

  el.querySelector('[data-skip]')?.addEventListener('click', finish)
  addEventListener('keydown', (e) => { if (e.key === 'Escape' || e.key === 'Enter') finish() })
}
