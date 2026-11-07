'use client'
import { useEffect } from 'react'

// Marks sections/cards with data-rv="0", flips to "1" when scrolled into view (CSS in globals.css animates it).
// Pure observer: no React re-renders, and also catches content that loads later (MutationObserver).
// Small pieces (headings, grid items, cards), not whole sections: big blocks barely look animated.
const SEL = 'main section :is(h1,h2,h3):not([data-testid] *), main section [class*="grid"] > *, [data-testid="product-card"], [data-testid="category-card"]'

export function ScrollReveal() {
  useEffect(() => {
    // Wait for hydration to finish: adding attributes to not-yet-hydrated nodes causes a mismatch error.
    let cleanup = () => {}
    const start = () => { timer = setTimeout(() => { cleanup = init() }, 600) }
    let timer: ReturnType<typeof setTimeout>
    if (document.readyState === 'complete') start()
    else addEventListener('load', start, { once: true })
    return () => { removeEventListener('load', start); clearTimeout(timer); cleanup() }
  }, [])
  return null
}

function init() {
    let first = true
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return
        ;(e.target as HTMLElement).dataset.rv = '1'
        io.unobserve(e.target)
      })
    }, { threshold: 0.12 })
    const scan = (root: ParentNode) =>
      root.querySelectorAll<HTMLElement>(SEL).forEach((el) => {
        if (el.dataset.rv) return
        // above-the-fold content on first scan stays visible (no flash)
        if (first && el.getBoundingClientRect().top < innerHeight) { el.dataset.rv = '1'; el.style.animation = 'none'; return }
        el.dataset.rv = '0'
        // stagger siblings (max 6 steps) so grids cascade in
        el.style.animationDelay = `${Math.min([...(el.parentElement?.children ?? [])].indexOf(el), 5) * 90}ms`
        io.observe(el)
      })
    scan(document)
    first = false
    const mo = new MutationObserver(() => scan(document))
    mo.observe(document.body, { childList: true, subtree: true })
    return () => { io.disconnect(); mo.disconnect() }
}
