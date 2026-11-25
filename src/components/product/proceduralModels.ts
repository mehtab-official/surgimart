import type * as T from 'three'

// Hand-built three.js models (simple primitives) for products that have no .glb yet.
// ponytail: stylised, not CAD-accurate; replace with a real .glb via product.model3d when one exists.
export type Kind = 'mayfield' | 'suture-passer' | 'kelly' | 'needle-holder' | 'weitlaner'
export const PROCEDURAL_KINDS: Record<string, Kind> = {
  'mayfield-skull-clamp-head-holder': 'mayfield',
  'scorpion-suture-passer': 'suture-passer',
  'surgical-kelly-forceps-14cm': 'kelly',
  'mayo-hegar-needle-holder-tc': 'needle-holder',
  'weitlaner-retractor-3x4': 'weitlaner',
}

export function buildModel(THREE: typeof T, kind: Kind): T.Group {
  const steel = new THREE.MeshStandardMaterial({ color: 0xb9bdc4, metalness: 0.9, roughness: 0.35 })
  const dark = new THREE.MeshStandardMaterial({ color: 0x4a4d52, metalness: 0.8, roughness: 0.45 })
  const gold = new THREE.MeshStandardMaterial({ color: 0xc9a227, metalness: 0.8, roughness: 0.3 })
  const g = new THREE.Group()
  const add = (geo: T.BufferGeometry, mat: T.Material, x: number, y: number, z = 0, rz = 0) => {
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.z = rz; g.add(m); return m
  }
  const alongX = Math.PI / 2 // cylinders/cones are Y-aligned; rotate about Z to lie along X
  const cyl = (r: number, h: number) => new THREE.CylinderGeometry(r, r, h, 24)
  const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d)
  const tube = (pts: [number, number][], r: number) =>
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0))), 48, r, 12)

  // Scissor-action instruments: two arms crossing at a box joint (pivot axis = Z), jaws/claws on the left, rings on the right.
  const scissor = (o: { tipX: number; tipY: number; ringX: number; ringY: number; jaw?: number; claws?: boolean; ring: T.Material; jawMat?: T.Material }) => {
    for (const s of [1, -1]) {
      add(tube([[o.tipX, s * o.tipY], [0, 0], [o.ringX, -s * o.ringY]], 0.017), steel, 0, 0, s * 0.012)
      if (o.jaw) add(box(o.jaw, 0.03, 0.024), o.jawMat ?? steel, o.tipX + o.jaw / 2, s * (o.tipY + 0.012), s * 0.012)
      if (o.claws) for (const dx of [-0.05, 0, 0.05]) {                                  // rake prongs point toward the viewer (+Z)
        const m = add(new THREE.CylinderGeometry(0.008, 0.008, 0.1, 8), steel, o.tipX + dx, s * o.tipY, 0.06)
        m.rotation.x = Math.PI / 2
        add(box(0.03, 0.012, 0.012), steel, o.tipX + dx + 0.012, s * o.tipY, 0.11)       // hook
      }
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.011, 12, 32), o.ring)
      ring.position.set(o.ringX + 0.07, -s * (o.ringY + 0.05), s * 0.012); g.add(ring)
    }
    add(box(0.09, 0.09, 0.05), steel, 0, 0)                                              // box joint
    add(box(0.04, o.ringY * 1.3, 0.012), dark, o.ringX * 0.55, 0)                        // ratchet bar
  }

  if (kind === 'kelly') scissor({ tipX: -0.7, tipY: 0.015, ringX: 0.45, ringY: 0.09, jaw: 0.4, ring: steel })
  else if (kind === 'needle-holder') scissor({ tipX: -0.55, tipY: 0.015, ringX: 0.5, ringY: 0.1, jaw: 0.22, ring: gold, jawMat: gold })
  else if (kind === 'weitlaner') scissor({ tipX: -0.5, tipY: 0.28, ringX: 0.5, ringY: 0.09, claws: true, ring: steel })
  else if (kind === 'mayfield') {
    add(cyl(0.03, 1.4), steel, 0, 0, 0, alongX)                       // table-rail bar
    for (const s of [-1, 1]) {                                         // rail clamps
      add(box(0.12, 0.16, 0.1), steel, s * 0.45, 0.06)
      add(box(0.1, 0.1, 0.08), steel, s * 0.45, 0.17, 0, s * 0.5)
    }
    add(box(0.1, 0.55, 0.05), dark, 0, 0.3)                            // column
    add(cyl(0.07, 0.14), steel, 0, 0.62)                               // swivel
    add(new THREE.SphereGeometry(0.05, 24, 16), steel, 0, 0.74)        // ball joint
    add(cyl(0.025, 0.1), gold, 0.1, 0.62, 0, alongX)                   // lock knob
    add(tube([[-0.48, 1.44], [-0.52, 1.2], [-0.4, 1.0], [-0.2, 0.93], [0, 0.93], [0.2, 0.93], [0.36, 1.0], [0.4, 1.2], [0.38, 1.4]], 0.035), steel, 0, 0, 0)
    add(cyl(0.05, 0.14), steel, 0, 0.9, 0, Math.PI / 2 + 0)            // arm hub
    add(cyl(0.055, 0.02), gold, 0, 0.84, 0.07, Math.PI / 2)            // gold lock disc
    // paired-pin side (left)
    add(cyl(0.05, 0.06), gold, -0.55, 1.44, 0, alongX)
    add(cyl(0.03, 0.14), steel, -0.46, 1.44, 0, alongX)                 // pin-holder stem
    add(box(0.05, 0.22, 0.04), gold, -0.4, 1.44)
    for (const dy of [0.09, -0.09]) add(new THREE.ConeGeometry(0.014, 0.07, 12), steel, -0.35, 1.44 + dy, 0, -alongX)
    // single-pin side (right)
    add(cyl(0.028, 0.14), steel, 0.35, 1.44, 0, alongX)
    add(cyl(0.04, 0.06), gold, 0.46, 1.44, 0, alongX)
    add(new THREE.ConeGeometry(0.014, 0.07, 12), steel, 0.27, 1.44, 0, alongX)
  } else {
    add(cyl(0.011, 1.1), steel, -0.45, 0.02, 0, alongX)                // shaft
    add(box(0.09, 0.03, 0.025), steel, -1.02, 0.02)                    // jaw
    add(box(0.06, 0.012, 0.012), steel, -1.0, 0.045, 0, 0.5)           // jaw blade
    add(box(0.42, 0.13, 0.05), steel, 0.3, 0.05)                       // body
    add(tube([[0.45, 0.1], [0.6, 0.2], [0.8, 0.16], [0.9, -0.05], [0.8, -0.2]], 0.032), steel, 0, 0, 0) // frame arm
    add(cyl(0.012, 0.22), steel, 0.7, 0.0, 0, alongX)                  // spring rod
    add(cyl(0.022, 0.07), gold, 0.62, 0.0, 0, alongX)                  // spring
    add(box(0.05, 0.2, 0.025), steel, 0.25, -0.11, 0, 0.3)             // trigger
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.012, 12, 32), steel)
    loop.position.set(0.2, -0.27, 0); g.add(loop)                     // finger loop
  }
  return g
}
