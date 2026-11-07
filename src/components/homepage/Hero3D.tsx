'use client'
import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { Send, Download, Award, CheckCircle2, ArrowRight } from 'lucide-react'

// Procedural hemostat (no model file needed). Swap buildHemostat() for a GLTFLoader().load('/models/x.glb') later.
// three is imported dynamically so it only downloads when this hero variant is selected.
// scrub: model turns/opens by how far the (tall) parent section has been scrolled, instead of idle spin
function Stage({ scrub = false }: { scrub?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = ref.current!
    let raf = 0, dispose = () => {}
    let dead = false

    ;(async () => {
      const THREE = await import('three')
      const { RoomEnvironment } = await import('three/examples/jsm/environments/RoomEnvironment.js')
      if (dead) return

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
      host.appendChild(renderer.domElement)
      const scene = new THREE.Scene()
      scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture
      const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100)
      camera.position.set(0, 0, 11)

      const accent = getComputedStyle(document.documentElement).getPropertyValue('--blue-500').trim().split(' ').map(Number)
      const steel = new THREE.MeshStandardMaterial({ color: 0xdfe6ee, metalness: 1, roughness: 0.22 })
      const trim = new THREE.MeshStandardMaterial({ color: new THREE.Color(accent[0] / 255, accent[1] / 255, accent[2] / 255), metalness: 0.7, roughness: 0.3 })

      // One arm: ring handle at bottom, shank, jaw at top; pivots about origin.
      const arm = (dir: 1 | -1) => {
        const g = new THREE.Group()
        const bar = (w: number, h: number, y: number, m = steel) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.22), m); b.position.y = y; g.add(b) }
        bar(0.22, 3.4, 2.1)                       // jaw/blade
        bar(0.14, 1.5, 4.2)                       // tip taper
        bar(0.26, 3.2, -1.6)                      // shank
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.13, 20, 48), trim)
        ring.position.set(dir * 0.1, -4.0, 0); g.add(ring)
        for (let i = 0; i < 5; i++) bar(0.34, 0.05, 3.2 + i * 0.22)   // serrations
        return g
      }
      const a = arm(1), b = arm(-1)
      const pivot = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.5, 32), trim)
      pivot.rotation.x = Math.PI / 2
      const tool = new THREE.Group()
      tool.add(a, b, pivot)
      tool.scale.setScalar(0.52)
      scene.add(tool)

      const resize = () => {
        const { clientWidth: w, clientHeight: h } = host
        renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix()
      }
      resize()
      const ro = new ResizeObserver(resize); ro.observe(host)

      let mx = 0, my = 0
      const move = (e: PointerEvent) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5 }
      addEventListener('pointermove', move)

      const still = matchMedia('(prefers-reduced-motion: reduce)').matches
      const clock = new THREE.Clock()
      const loop = () => {
        const t = clock.getElapsedTime()
        let p = 0
        if (scrub) {
          const sec = host.closest('section')!
          p = Math.max(0, Math.min(1, scrollY / Math.max(1, sec.offsetHeight - innerHeight)))
        }
        const open = scrub ? 0.1 + p * 0.45 : still ? 0.12 : 0.12 + (Math.sin(t * 0.9) * 0.5 + 0.5) * 0.22   // jaws open/close
        a.rotation.z = -open; b.rotation.z = open
        // scroll turns it, pointer tilts it, idle spin keeps it alive
        tool.rotation.y += ((scrub ? p * Math.PI * 2 + mx * 0.6 : (still ? 0 : t * 0.35) + scrollY * 0.004 + mx * 1.2) - tool.rotation.y) * 0.08
        tool.rotation.x += ((0.25 + my * 0.6) - tool.rotation.x) * 0.06
        tool.rotation.z = -0.5
        tool.position.y = still ? 0 : Math.sin(t * 1.2) * 0.15
        renderer.render(scene, camera)
        raf = requestAnimationFrame(loop)
      }
      loop()

      dispose = () => {
        cancelAnimationFrame(raf); ro.disconnect(); removeEventListener('pointermove', move)
        scene.traverse((o) => { const m = o as import('three').Mesh; m.geometry?.dispose() })
        steel.dispose(); trim.dispose(); renderer.dispose(); renderer.domElement.remove()
      }
    })()

    return () => { dead = true; dispose() }
  }, [])

  return <div ref={ref} className='w-full h-[420px] lg:h-[560px]' aria-hidden />
}

export function Hero3D() {
  return (
    <section className='relative bg-gradient-to-br from-navy via-navy to-navy-800 text-white overflow-hidden'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-6 items-center py-12 lg:py-16'>
        <div className='space-y-6'>
          <p className='text-xs font-bold uppercase tracking-widest text-accent-light'>ISO 13485 · Sialkot, Pakistan</p>
          <h1 className='text-4xl sm:text-6xl font-extrabold leading-tight'>
            Precision in <span className='text-accent-light'>every&nbsp;joint</span>
          </h1>
          <p className='text-lg text-slate-300 max-w-xl'>
            Surgical &amp; orthopedic instruments, machined from German-grade steel. Move your mouse, scroll the page, watch it turn.
          </p>
          <div className='flex flex-wrap gap-3'>
            <Link href='/quote' className='inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white font-semibold text-sm px-6 py-3.5 rounded-lg'><Send size={15} /> Request a Quote</Link>
            <Link href='/catalogue' className='inline-flex items-center gap-2 border border-white/30 font-semibold text-sm px-6 py-3.5 rounded-lg hover:bg-white/10'><Download size={15} /> Catalogue</Link>
          </div>
        </div>
        <Stage />
      </div>
    </section>
  )
}

// Classic hero copy + 3D model that turns as you scroll through a tall section (text/model stay pinned).
export function Hero3DScroll() {
  return (
    <section className='relative bg-gradient-to-br from-navy via-navy to-navy-800 text-white h-[240vh]'>
      <div className='sticky top-20 h-[calc(100vh-5rem)] flex items-center'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 w-full grid lg:grid-cols-2 gap-6 items-center'>
          <div className='space-y-6 text-center lg:text-left'>
            <div className='inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 text-accent-light text-xs font-semibold uppercase tracking-wider border border-white/15'>
              <Award size={13} /> <span>15+ Years of Precision Manufacturing • Sialkot Export Hub</span>
            </div>
            <h1 className='text-3xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight leading-[1.1]'>
              Precision Engineered <br className='hidden sm:inline' />
              <span className='text-accent-light'>Surgical & Orthopedic</span> <br />Instruments
            </h1>
            <p className='text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed'>
              Manufacturing international-grade surgical instruments, orthopedic bone fixation systems, and custom OEM medical tools for hospitals, clinics, and global distributors.
            </p>
            <div className='grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-semibold text-slate-200'>
              {['ISO 9001:2015 & 13485:2016', 'AISI 410/420 German Grade', 'Worldwide Export Logistics'].map((t) => (
                <div key={t} className='flex items-center justify-center lg:justify-start gap-2 bg-white/5 border border-white/10 px-3 py-2 rounded-xl'>
                  <CheckCircle2 size={14} className='text-accent-light shrink-0' /><span>{t}</span>
                </div>
              ))}
            </div>
            <div className='flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2'>
              <Link href='/quote' className='inline-flex items-center gap-2.5 bg-accent hover:bg-accent-dark text-white font-semibold text-sm px-6 py-3.5 rounded-lg'><Send size={15} /> Request a Quote (RFQ)</Link>
              <Link href='/catalogue' className='inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 font-bold text-sm px-6 py-3.5 rounded-xl border border-white/20'><Download size={15} /> Download PDF Catalogue</Link>
              <Link href='/shop' className='inline-flex items-center gap-1.5 text-xs font-bold text-slate-300 hover:text-white px-3 py-2'>Browse Products <ArrowRight size={13} /></Link>
            </div>
          </div>
          <Stage scrub />
        </div>
      </div>
    </section>
  )
}
