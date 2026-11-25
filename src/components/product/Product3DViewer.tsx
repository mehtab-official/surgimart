'use client'
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { buildModel, PROCEDURAL_KINDS } from './proceduralModels'

// Real GLB via three.js if `model` loads; otherwise a mouse-tilt photo (pseudo-3D). three is lazy-loaded.
export function Product3DViewer({ model, fallback, photos, alt, slug }: { model?: string | null; fallback: string; photos?: string[]; alt: string; slug?: string }) {
  const host = useRef<HTMLDivElement>(null)
  const [ok, setOk] = useState(false)
  const [failed, setFailed] = useState(false) // nothing to draw in WebGL -> show the photo ring instead
  const [angle, setAngle] = useState(0)
  const drag = useRef<{ x: number; a: number } | null>(null)
  const paused = useRef(false)
  // ponytail: ring of the product's photos; repeated to 5 faces so a single photo still reads as a carousel
  const base = photos?.length ? photos : [fallback]
  const faces = Array.from({ length: Math.max(5, base.length) }, (_, i) => base[i % base.length])
  const step = 360 / faces.length, W = 220, radius = Math.round(W / 2 / Math.tan(Math.PI / faces.length)) + 24

  useEffect(() => {
    if (ok || !failed) return
    let raf = 0
    const tick = () => { if (!paused.current && !drag.current) setAngle(a => a - 0.25); raf = requestAnimationFrame(tick) }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [ok, failed])

  useEffect(() => {
    let dead = false, raf = 0, cleanup = () => {}
    ;(async () => {
      const THREE = await import('three')
      const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js')
      const { OrbitControls } = await import('three/examples/jsm/controls/OrbitControls.js')
      const { RoomEnvironment } = await import('three/examples/jsm/environments/RoomEnvironment.js')
      const gltf = model ? await new GLTFLoader().loadAsync(model).catch(() => null) : null
      // no .glb: build a depth relief out of the photo (fake 3D). ponytail: inflated-silhouette depth, not real geometry
      const kind = slug ? PROCEDURAL_KINDS[slug] : undefined
      const built = !gltf && kind ? buildModel(THREE, kind) : null
      const relief = gltf || built ? null : await buildRelief(THREE, fallback)
      if (dead) return
      if (!host.current || (!gltf && !built && !relief)) { setFailed(true); return }
      const el = host.current
      const r = new THREE.WebGLRenderer({ antialias: true, alpha: true })
      r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.setSize(el.clientWidth, el.clientHeight)
      el.appendChild(r.domElement)
      const scene = new THREE.Scene()
      scene.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.04).texture
      const cam = new THREE.PerspectiveCamera(35, el.clientWidth / el.clientHeight, 0.01, 100)
      const ctl = new OrbitControls(cam, r.domElement); ctl.enableDamping = true; ctl.enableZoom = false
      const model3 = gltf?.scene ?? built
      if (model3) {
        const box = new THREE.Box3().setFromObject(model3), size = box.getSize(new THREE.Vector3()).length()
        model3.position.sub(box.getCenter(new THREE.Vector3())); scene.add(model3)
        cam.position.set(0, 0, size * (built ? 1.8 : 1.4)); cam.far = size * 10; cam.updateProjectionMatrix()
        ctl.autoRotate = true
      } else if (relief) {
        scene.add(new THREE.DirectionalLight(0xffffff, 1.2).translateX(1).translateY(2).translateZ(3))
        scene.add(relief); cam.position.set(0, 0, 2)
        ctl.autoRotate = true; ctl.autoRotateSpeed = 3
        ctl.minAzimuthAngle = -0.8; ctl.maxAzimuthAngle = 0.8; ctl.minPolarAngle = 1.2; ctl.maxPolarAngle = 1.95
      }
      const tick = () => {
        if (relief) { const a = ctl.getAzimuthalAngle(), sp = Math.abs(ctl.autoRotateSpeed); if (a > 0.7) ctl.autoRotateSpeed = sp; else if (a < -0.7) ctl.autoRotateSpeed = -sp }
        ctl.update(); r.render(scene, cam); raf = requestAnimationFrame(tick)
      }
      tick(); setOk(true)
      cleanup = () => { cancelAnimationFrame(raf); r.dispose(); r.domElement.remove() }
    })()
    return () => { dead = true; cleanup() }
  }, [model, fallback])

  return (
    <div className='relative w-full h-full select-none touch-pan-y cursor-grab active:cursor-grabbing' style={{ perspective: 1100 }}
      onPointerDown={e => { drag.current = { x: e.clientX, a: angle }; e.currentTarget.setPointerCapture(e.pointerId) }}
      onPointerMove={e => { if (drag.current) setAngle(drag.current.a + (e.clientX - drag.current.x) * 0.5) }}
      onPointerUp={() => { drag.current = null }}
      onMouseEnter={() => { paused.current = true }} onMouseLeave={() => { paused.current = false }}>
      <div ref={host} className='absolute inset-0 z-10' />
      {!ok && failed && (
        <div className='absolute left-1/2 top-1/2 w-[220px] h-[280px]' style={{ transformStyle: 'preserve-3d', transform: `translate(-50%,-50%) translateZ(-${radius}px) rotateY(${angle}deg)` }}>
          {faces.map((src, i) => (
            <div key={i} className='absolute inset-0 rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-lg'
              style={{ transform: `rotateY(${i * step}deg) translateZ(${radius}px)`, backfaceVisibility: 'hidden' }}>
              <Image src={src} alt={i === 0 ? alt : ''} fill sizes='220px' draggable={false} className='object-contain p-3' />
            </div>
          ))}
        </div>
      )}
      <span className='absolute bottom-3 left-3 z-20 text-[10px] font-bold bg-slate-900/80 text-white px-2 py-1 rounded-full'>Drag to rotate</span>
    </div>
  )
}

// Photo -> displaced, cut-out plane. White-background photos get the background keyed out; the silhouette is blurred into a depth map.
async function buildRelief(THREE: typeof import('three'), src: string) {
  const img = await new Promise<HTMLImageElement | null>(res => { const i = new window.Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src })
  if (!img) return null
  const N = 512, k = Math.min(1, N / Math.max(img.width, img.height)), w = Math.round(img.width * k), h = Math.round(img.height * k)
  const col = document.createElement('canvas'); col.width = w; col.height = h
  const cx = col.getContext('2d', { willReadFrequently: true })!; cx.drawImage(img, 0, 0, w, h)
  const d = cx.getImageData(0, 0, w, h), px = d.data
  const white = px[0] > 245 && px[1] > 245 && px[2] > 245 // corner pixel decides if there's a white backdrop to cut out
  const mask = document.createElement('canvas'); mask.width = w; mask.height = h
  const mx = mask.getContext('2d')!, md = mx.createImageData(w, h)
  for (let i = 0; i < px.length; i += 4) {
    const solid = !white || px[i] < 238 || px[i + 1] < 238 || px[i + 2] < 238
    if (!solid) px[i + 3] = 0
    md.data[i] = md.data[i + 1] = md.data[i + 2] = solid ? 255 : 0; md.data[i + 3] = 255
  }
  cx.putImageData(d, 0, 0); mx.putImageData(md, 0, 0)
  const depth = document.createElement('canvas'); depth.width = w; depth.height = h
  const dx = depth.getContext('2d')!
  dx.filter = 'blur(10px)'; dx.drawImage(mask, 0, 0) // ponytail: ctx.filter is unsupported on Safari -> flat relief there
  const map = new THREE.CanvasTexture(col); map.colorSpace = THREE.SRGBColorSpace
  const mat = new THREE.MeshStandardMaterial({ map, displacementMap: new THREE.CanvasTexture(depth), displacementScale: 0.14, alphaTest: 0.5, side: THREE.DoubleSide, metalness: 0.5, roughness: 0.4 })
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w / h, 1, 220, 220), mat)
  mesh.scale.setScalar(1.7 / Math.max(1, w / h))
  return mesh
}
