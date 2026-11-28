import { useEffect, useRef, useState } from 'react'

// Elements that are waiting to be revealed. A browser's IntersectionObserver only reports an element when it
// enters the viewport, so a block that is jumped over (anchor link, "back to top") would never be reported.
// One shared, frame-throttled listener reveals those quietly, off-screen, so nothing is left invisible.
const pending = new Map()
let listening = false
let sweepRaf = 0
const sweep = () => {
  sweepRaf = 0
  for (const [el, reveal] of pending) if (el.getBoundingClientRect().bottom < 0) reveal()
}
const onScrollSweep = () => { if (!sweepRaf) sweepRaf = requestAnimationFrame(sweep) }
function track(el, reveal) {
  pending.set(el, reveal)
  if (!listening) { window.addEventListener('scroll', onScrollSweep, { passive: true }); listening = true }
}

export function useInView({ rootMargin = '0px 0px -8% 0px', once = true, skip = false } = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || skip) return
    if (typeof IntersectionObserver === 'undefined') { setInView(true); return }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); if (once) { pending.delete(el); io.disconnect() } }
      else if (!once) setInView(false)
    }, { rootMargin })
    io.observe(el)
    if (once) track(el, () => { setInView(true); pending.delete(el); io.disconnect() })
    return () => { pending.delete(el); io.disconnect() }
  }, [rootMargin, once, skip])
  return [ref, inView]
}

// aliases map extra sections (no nav link of their own) onto the nav item they belong to
export function useActiveSection(ids, aliases = {}) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    let raf = 0
    const run = () => {
      raf = 0
      const y = window.scrollY + 140
      let cur = ids[0]
      const all = [...ids, ...Object.keys(aliases)]
        .map((id) => ({ id, top: id === 'top' ? 0 : document.getElementById(id)?.offsetTop }))
        .filter((s) => s.top !== undefined)
        .sort((a, b) => a.top - b.top)
      for (const s of all) if (s.top <= y) cur = aliases[s.id] || s.id
      setActive(cur)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(run) } // at most once per frame
    run()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [ids, aliases])
  return active
}
