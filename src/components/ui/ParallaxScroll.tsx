'use client'
import { useEffect } from 'react'

// Parallax for fill-images in sections (<html data-parallax="subtle|deep">). Uses the CSS `translate`/`scale`
// properties so it doesn't fight Tailwind's transform-based hover effects. Rules live in globals.css.
const K = { subtle: [0.06, 0.05], deep: [0.14, 0.11] } as const

export function ParallaxScroll() {
  useEffect(() => {
    // Wait for hydration to finish before touching image styles (avoids hydration mismatch errors).
    let cleanup = () => {}
    let timer: ReturnType<typeof setTimeout>
    const start = () => { timer = setTimeout(() => { cleanup = init() }, 600) }
    if (document.readyState === 'complete') start()
    else addEventListener('load', start, { once: true })
    return () => { removeEventListener('load', start); clearTimeout(timer); cleanup() }
  }, [])
  return null
}

function init() {
    const h = document.documentElement
    let raf = 0
    const run = () => {
      raf = 0
      const mode = h.dataset.parallax as keyof typeof K | undefined
      const imgs = document.querySelectorAll<HTMLElement>('main img[data-nimg="fill"]')
      imgs.forEach((img) => {
        const box = img.parentElement
        if (!box) return
        if (!mode || !K[mode]) { img.style.removeProperty('--py'); return }
        const r = box.getBoundingClientRect()
        if (r.bottom < 0 || r.top > innerHeight) return
        const [k, max] = K[mode]
        const d = (r.top + r.height / 2 - innerHeight / 2) * -k
        img.style.setProperty('--py', `${Math.max(-max * r.height, Math.min(max * r.height, d))}px`)
      })
    }
    const queue = () => { raf ||= requestAnimationFrame(run) }
    addEventListener('scroll', queue, { passive: true })
    addEventListener('resize', queue)
    addEventListener('variantchange', queue)
    queue()
    const t = setTimeout(queue, 800) // late-loading images
    return () => { removeEventListener('scroll', queue); removeEventListener('resize', queue); removeEventListener('variantchange', queue); clearTimeout(t); cancelAnimationFrame(raf) }
}
