import type { Product, ProductSpec } from '@/types'
import { categoryLabel } from '@/lib/categories'
import catalogueProducts from '@/data/catalogue-products.json'

export type { Product }

// B2B Export Showcase products across all main categories
const SHOWCASE_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Surgical Hemostatic Kelly Forceps 14cm',
    slug: 'surgical-kelly-forceps-14cm',
    description: 'Precision box-joint locking mechanism with fine serrated jaws for atraumatic vessel clamping. German AISI 410 grade stainless steel.',
    category: 'General Surgery',
    price: 18.5,
    oldPrice: 24.0,
    images: ['/uploads/products/Forceps.png'],
    model3d: '/models/surgical-kelly-forceps-14cm.glb', // ponytail: no .glb yet; viewer builds a procedural model (proceduralModels.ts)
    sku: 'SM-FC-140',
    inStock: true,
    stockCount: 500,
    rating: 4.9,
    reviewCount: 38,
    isPublished: true,
    isFeatured: true,
    moq: 10,
    specifications: [
      { key: 'Material', value: 'AISI 410 German Stainless Steel' },
      { key: 'Overall Length', value: '14 cm (5.5 inches)' },
      { key: 'Jaw Type', value: 'Straight / Curved Serrated' },
      { key: 'Sterilization', value: 'Autoclavable / ETO / Steam' },
      { key: 'Origin', value: 'Sialkot, Pakistan' },
    ],
    reviews: [
      {
        id: 'r1',
        rating: 5,
        title: 'Superb precision box joint',
        body: 'Smooth action with zero lateral play. Exceptional quality for general surgery hospital sets.',
        customerName: 'Dr. Marcus Vance',
        country: 'United Kingdom',
        verified: true,
        createdAt: '2026-02-14',
      }
    ]
  },
  {
    id: 'prod-2',
    name: 'Double Action Stille-Luer Bone Rongeur',
    slug: 'double-action-bone-rongeur',
    description: 'Engineered compound action for maximum cutting force with minimal surgeon hand fatigue during orthopedic trauma procedures.',
    category: 'Orthopaedic Instruments & Implants',
    price: 75.0,
    oldPrice: 95.0,
    images: ['/uploads/products/orthopedic.png'],
    sku: 'SM-OR-BR01',
    inStock: true,
    stockCount: 250,
    rating: 5.0,
    reviewCount: 24,
    isPublished: true,
    isFeatured: true,
    moq: 5,
    specifications: [
      { key: 'Material', value: 'High Carbon Stainless Steel' },
      { key: 'Action Type', value: 'Compound Double Action' },
      { key: 'Bite Size', value: '4 mm Curved Cup Jaws' },
      { key: 'Finish', value: 'Anti-Glare Satin Finish' },
    ],
    reviews: []
  },
  {
    id: 'prod-3',
    name: 'Locking Distal Radius Plate System (Titanium)',
    slug: 'locking-distal-radius-plate',
    description: 'Anatomically contoured locking compression plates with combi-holes for variable angle locking screws in wrist trauma reconstruction.',
    category: 'Implants & Locking Plates',
    price: 120.0,
    oldPrice: 150.0,
    images: ['/uploads/products/orthopedic.png'],
    sku: 'SM-IMP-RP01',
    inStock: true,
    stockCount: 300,
    rating: 4.8,
    reviewCount: 19,
    isPublished: true,
    isFeatured: true,
    moq: 5,
    specifications: [
      { key: 'Material', value: 'Medical Grade Pure Titanium (Gr 4)' },
      { key: 'Thickness', value: '2.0 mm Low Profile' },
      { key: 'Screw Compatibility', value: '2.4mm / 2.7mm Locking Screws' },
      { key: 'Compliance', value: 'ISO 13485:2016 & CE Certified' },
    ],
    reviews: []
  },
  {
    id: 'prod-4',
    name: 'Hartmann Micro Ear Forceps & Suction Set',
    slug: 'hartmann-micro-ear-forceps',
    description: 'Delicate 8.5cm shaft micro forceps designed for precision middle ear exploration and tympanoplasty.',
    category: 'ENT Specialty Instruments',
    price: 45.0,
    oldPrice: 58.0,
    images: ['/uploads/products/ENT.png'],
    sku: 'SM-ENT-HF02',
    inStock: true,
    stockCount: 400,
    rating: 4.9,
    reviewCount: 29,
    isPublished: true,
    isFeatured: true,
    moq: 10,
    specifications: [
      { key: 'Material', value: 'Surgical Stainless Steel' },
      { key: 'Working Length', value: '8.5 cm' },
      { key: 'Jaw Dimensions', value: '0.8 mm x 4.0 mm Serrated' },
    ],
    reviews: []
  },
  {
    id: 'prod-5',
    name: 'Weitlaner Self-Retaining Retractor 3x4 Teeth',
    slug: 'weitlaner-retractor-3x4',
    description: 'Blunt & sharp prongs with ratchet cam lock for steady, non-glare exposure during spinal and deep tissue operations.',
    category: 'Neuro & Spinal Surgery',
    price: 58.0,
    oldPrice: 72.0,
    images: ['/uploads/products/Forceps.png'],
    model3d: '/models/weitlaner-retractor-3x4.glb', // ponytail: no .glb yet; viewer builds a procedural model (proceduralModels.ts)
    sku: 'SM-NS-WR01',
    inStock: true,
    stockCount: 200,
    rating: 5.0,
    reviewCount: 15,
    isPublished: true,
    isFeatured: true,
    moq: 5,
    specifications: [
      { key: 'Prong Configuration', value: '3 x 4 Sharp / Blunt Interlocking' },
      { key: 'Locking Mechanism', value: 'Positive Cam Action Ratchet' },
      { key: 'Length', value: '16.5 cm' },
    ],
    reviews: []
  },
  {
    id: 'prod-6',
    name: 'Mayo Hegar Needle Holder with TC Jaws',
    slug: 'mayo-hegar-needle-holder-tc',
    description: 'Gold-ring tungsten carbide cross-serrated inserts for firm needle grip without slippage or suture shearing.',
    category: 'General Surgery',
    price: 32.0,
    oldPrice: 42.0,
    images: ['/uploads/products/Forceps.png'],
    model3d: '/models/mayo-hegar-needle-holder-tc.glb', // ponytail: no .glb yet; viewer builds a procedural model (proceduralModels.ts)
    sku: 'SM-GS-NH05',
    inStock: true,
    stockCount: 600,
    rating: 4.9,
    reviewCount: 42,
    isPublished: true,
    isFeatured: true,
    moq: 15,
    specifications: [
      { key: 'Inserts', value: 'Tungsten Carbide (0.4mm pitch)' },
      { key: 'Handle', value: 'Gold Plated Ring Handles' },
      { key: 'Sizes Available', value: '14cm, 16cm, 18cm, 20cm' },
    ],
    reviews: []
  },
  {
    id: 'prod-7',
    name: 'Dental Extraction Forceps Set (English Pattern)',
    slug: 'dental-extraction-forceps-set',
    description: 'Precision forged dental extraction instruments with cross-hatch grip for upper & lower root extraction.',
    category: 'Dental Surgery Instruments',
    price: 48.0,
    oldPrice: 65.0,
    images: ['/uploads/products/Dental.png'],
    sku: 'SM-DN-EF07',
    inStock: true,
    stockCount: 350,
    rating: 4.9,
    reviewCount: 18,
    isPublished: true,
    isFeatured: true,
    moq: 5,
    specifications: [
      { key: 'Pattern', value: 'English Anatomical Pattern' },
      { key: 'Material', value: 'Medical Stainless Steel' },
    ],
    reviews: []
  },
  {
    id: 'prod-8',
    name: 'Veterinary Orthopedic Bone Holding Forceps',
    slug: 'veterinary-bone-holding-forceps',
    description: 'Self-centering ratchet locking bone clamp for veterinary fracture reduction and bone plating.',
    category: 'Veterinary Surgical & Implants',
    price: 52.0,
    oldPrice: 70.0,
    images: ['/uploads/products/Veterinary.png'],
    sku: 'SM-VT-BF08',
    inStock: true,
    stockCount: 220,
    rating: 4.8,
    reviewCount: 12,
    isPublished: true,
    isFeatured: true,
    moq: 5,
    specifications: [
      { key: 'Material', value: 'AISI 420 Grade' },
      { key: 'Feature', value: 'Self-Centering Speed Lock' },
    ],
    reviews: []
  },
  {
    id: 'prod-9',
    name: 'Castroviejo Micro Needle Holder (Ophthalmic)',
    slug: 'castroviejo-micro-needle-holder',
    description: 'Ultra-fine curved tips with spring action and catch lock for 7-0 to 10-0 microsurgical sutures.',
    category: 'General Surgery',
    price: 65.0,
    oldPrice: 85.0,
    images: ['/uploads/products/opthalmoogy.png'],
    sku: 'SM-OPH-CN09',
    inStock: true,
    stockCount: 180,
    rating: 5.0,
    reviewCount: 21,
    isPublished: true,
    isFeatured: true,
    moq: 5,
    specifications: [
      { key: 'Tips', value: '0.6mm Micro Straight / Curved' },
      { key: 'Tungsten Carbide', value: 'Yes, 0.4mm Cross-Serrated' },
    ],
    reviews: []
  },
  {
    id: 'prod-mayfield',
    name: 'Mayfield Skull Clamp & Head Holder Set',
    slug: 'mayfield-skull-clamp-head-holder',
    details: "The clamp holds the skull with three pins: a paired-pin arm on one side and a single-pin arm opposite. The pin pressure is set by the gold-anodised knobs. A swivel ball joint and multi-axis locking let the surgeon rotate and tilt the head into position, then fix it rigidly for the length of the procedure. The base clamps onto the operating-table side rails with adjustable bracket arms. The gold knobs give a clear visual cue of the controls that must be tightened before the case begins. Supplied autoclavable; compatible with standard cranial and spinal positioning workflows.",
    description: 'Three-pin radiolucent-compatible skull fixation system for cranial and spinal neurosurgery. Rigid pin fixation with multi-axis articulation lets the surgeon position the head precisely and lock it securely for long procedures.',
    category: 'Neurosurgery Instruments',
    price: 1450.0,
    images: ['/uploads/products/mayfield-head-holder.jpg', '/uploads/products/mayfield-head-holder.mp4'],
    model3d: '/models/mayfield-head-holder.glb', // ponytail: drop the AI-generated .glb here; viewer falls back to tilt-image until it exists
    sku: 'SM-NS-MH01',
    inStock: true,
    stockCount: 20,
    rating: 5.0,
    reviewCount: 0,
    isPublished: true,
    isFeatured: true,
    moq: 1,
    specifications: [
      { key: 'Material', value: 'Aircraft-grade aluminium & stainless steel' },
      { key: 'Fixation', value: '3-pin skull clamp with swivel ball joint' },
      { key: 'Adjustment', value: 'Multi-axis lock, gold-anodised control knobs' },
      { key: 'Mounting', value: 'Side-rail table adaptor' },
      { key: 'Sterilization', value: 'Autoclavable' },
    ],
    reviews: []
  }
,
  {
    id: 'prod-acl-pcl',
    name: "ACL & PCL Reconstruction Instrument Set",
    slug: 'acl-pcl-reconstruction-set',
    details: "The set brings together everything needed for arthroscopic cruciate ligament reconstruction in one organised tray: calibrated tibial and femoral aimers with millimetre markings, graduated drills and reamers, depth gauges, a T-handle, and retractors. Colour-anodised aluminium handles are easy to identify and grip, even with wet gloves. Each instrument sits in its own silicone holder inside a perforated tray, so the whole kit can be steam-sterilised and set out without unpacking individual items.",
    description: "Complete instrument set for arthroscopic anterior and posterior cruciate ligament reconstruction. Includes calibrated tibial and femoral guides, drill bits, reamers, depth gauges and aiming instruments with colour-anodised aluminium handles, supplied in a perforated sterilization tray with silicone instrument holders.",
    category: 'Orthopaedic Instruments & Implants',
    price: 950.0,
    images: ['/uploads/products/acl-pcl-kit-tray.jpg', '/uploads/products/acl-pcl-kit-instruments.jpg'],
    model3d: '/models/acl-pcl-reconstruction-set.glb',
    sku: 'SM-OR-ACL01',
    inStock: true,
    stockCount: 50,
    rating: 5.0,
    reviewCount: 0,
    isPublished: true,
    isFeatured: true,
    moq: 1,
    specifications: [
      { key: "Procedure", value: "Arthroscopic ACL / PCL reconstruction" },
      { key: "Material", value: "Stainless steel with anodised aluminium handles" },
      { key: "Includes", value: "Guides, drills, reamers, gauges, retractors" },
      { key: "Packing", value: "Perforated sterilization tray with silicone holders" },
      { key: "Sterilization", value: "Autoclavable" }
    ],
    reviews: []
  },
  {
    id: 'prod-ent-endo',
    name: "Endoscopic ENT Punch Forceps (German Steel)",
    slug: 'endoscopic-ent-punch-forceps',
    details: "Designed for endoscopic work through the nose and sinuses, the long, slim shaft gives visibility and access along narrow corridors, while the fine punch jaws take clean bites with minimal tissue trauma. The pivot screw lets the instrument be taken apart for thorough cleaning. Gold-plated handles with a thumb rest and finger ring keep the grip comfortable during long cases.",
    description: "Fine-tip endoscopic punch forceps for sinus and nasal procedures. Slim shaft for access through narrow corridors, precision-ground cutting jaws, a pivot-lock screw for easy cleaning and gold-plated ergonomic handles that reduce hand fatigue.",
    category: 'ENT Specialty Instruments',
    price: 185.0,
    images: ['/uploads/products/endoscopic-ent-set.jpg'],
    sku: 'SM-ENT-EP01',
    inStock: true,
    stockCount: 100,
    rating: 5.0,
    reviewCount: 0,
    isPublished: true,
    isFeatured: true,
    moq: 5,
    specifications: [
      { key: "Material", value: "German stainless steel" },
      { key: "Handle", value: "Gold-plated, ergonomic" },
      { key: "Design", value: "Slim shaft, take-apart for cleaning" },
      { key: "Application", value: "Endoscopic sinus & nasal surgery" },
      { key: "Sterilization", value: "Autoclavable" }
    ],
    reviews: []
  },
  {
    id: 'prod-gyn',
    name: "Gynaecology & Obstetrics Surgery Set",
    slug: 'gynaecology-surgery-set',
    details: "A general-purpose set for gynaecology and obstetric theatres. It includes haemostatic and sponge-holding forceps with ring handles and serrated jaws, a scalpel handle for disposable blades, dressing and tissue forceps, scissors, a large obstetric forceps and a kidney tray with stainless steel bowls for solutions and swabs. All pieces have a mirror-polished finish that resists staining and is easy to clean between cycles.",
    description: "Essential gynaecology and obstetric instrument set: haemostatic and sponge-holding forceps, scalpel handle, obstetric forceps, scissors, dressing forceps and kidney tray with stainless steel bowls. Mirror-polished, corrosion-resistant finish.",
    category: 'General Surgery',
    price: 420.0,
    images: ['/uploads/products/gynaecology-surgery-set.jpg'],
    sku: 'SM-GS-GY01',
    inStock: true,
    stockCount: 50,
    rating: 5.0,
    reviewCount: 0,
    isPublished: true,
    isFeatured: true,
    moq: 2,
    specifications: [
      { key: "Material", value: "AISI 410 / 304 stainless steel" },
      { key: "Finish", value: "Mirror polish" },
      { key: "Includes", value: "Forceps, scalpel handle, scissors, obstetric forceps, kidney tray, bowls" },
      { key: "Origin", value: "Sialkot, Pakistan" },
      { key: "Sterilization", value: "Autoclavable" }
    ],
    reviews: []
  },
  {
    id: 'prod-omni',
    name: "Omni-Type Retractor System for Vascular Surgery",
    slug: 'omni-retractor-vascular-surgery',
    details: "A frame-based retractor system for deep-cavity exposure. A rigid central frame with side rails carries a set of clamp holders, each fitted with a blade shaft. Blades in several widths, depths and curvatures can be swapped and repositioned around the wound to keep the field open without an assistant holding them. The system suits vascular, abdominal and other major open procedures where stable, hands-free retraction matters.",
    description: "Modular self-retaining retractor system with a central frame, adjustable side rails and interchangeable blades of various sizes for deep-cavity exposure in vascular and abdominal surgery. Rigid frame with fast, secure blade locking.",
    category: 'General Surgery',
    price: 1850.0,
    images: ['/uploads/products/omni-retractor-vascular.jpg'],
    model3d: '/models/omni-retractor-vascular-surgery.glb',
    sku: 'SM-VS-OM01',
    inStock: true,
    stockCount: 15,
    rating: 5.0,
    reviewCount: 0,
    isPublished: true,
    isFeatured: true,
    moq: 1,
    specifications: [
      { key: "Material", value: "Surgical stainless steel" },
      { key: "Frame", value: "Modular rail frame with clamp holders" },
      { key: "Blades", value: "Multiple widths and depths, interchangeable" },
      { key: "Application", value: "Vascular & abdominal surgery" },
      { key: "Sterilization", value: "Autoclavable" }
    ],
    reviews: []
  },
  {
    id: 'prod-spine',
    name: "Spine Surgery Instruments \u2014 Rongeurs & Retractors",
    slug: 'spine-surgery-instruments',
    details: "A selection of instruments used in spinal decompression: a double-action rongeur with fine-toothed jaws for bone removal, a Kerrison-type punch with a slender angled shaft for working close to the cord and nerve roots, and a black-coated self-retaining retractor with toothed blades to hold the incision open. They are shown with a cervical and occipito-cervical stabilisation construct to illustrate the procedures they support.",
    description: "Instruments for spinal decompression and fixation: Kerrison-type bone punches, double-action rongeurs and self-retaining retractors, used alongside occipito-cervical and cervical stabilisation systems.",
    category: 'Neuro & Spinal Surgery',
    price: 640.0,
    images: ['/uploads/products/spine-surgery-instruments.jpg'],
    sku: 'SM-SP-IN01',
    inStock: true,
    stockCount: 40,
    rating: 5.0,
    reviewCount: 0,
    isPublished: true,
    isFeatured: true,
    moq: 2,
    specifications: [
      { key: "Material", value: "Stainless steel, black-coated retractors" },
      { key: "Instruments", value: "Kerrison punch, rongeur, self-retaining retractor" },
      { key: "Application", value: "Cervical & lumbar spine surgery" },
      { key: "Sterilization", value: "Autoclavable" }
    ],
    reviews: []
  },
  {
    id: 'prod-scorpion',
    name: "Scorpion Suture Passer \u2014 Knee & Shoulder Arthroscopy",
    slug: 'scorpion-suture-passer',
    details: "The suture passer uses a spring-loaded pistol grip and a slim shaft to pass suture through tissue inside the joint. Its angled jaw is controlled from the handle, so the surgeon can grasp tissue and pass the suture in one motion with one hand. It is used in arthroscopic repair of the rotator cuff, labrum and meniscus, and is available with or without a finger loop, to suit different grip preferences.",
    description: "Arthroscopic suture passer for rotator cuff, labrum and meniscal repair. Spring-loaded pistol grip with a slim shaft and angled jaw, passing suture through tissue in tight joint spaces. Available with and without finger loop.",
    category: 'Orthopaedic Instruments & Implants',
    price: 320.0,
    images: ['/uploads/products/scorpion-suture-passer.jpg'],
    model3d: '/models/scorpion-suture-passer.glb',
    sku: 'SM-OR-SP01',
    inStock: true,
    stockCount: 60,
    rating: 5.0,
    reviewCount: 0,
    isPublished: true,
    isFeatured: true,
    moq: 3,
    specifications: [
      { key: "Material", value: "Surgical stainless steel" },
      { key: "Mechanism", value: "Spring-loaded, pistol grip" },
      { key: "Application", value: "Knee & shoulder arthroscopy" },
      { key: "Variants", value: "With / without finger loop" },
      { key: "Sterilization", value: "Autoclavable" }
    ],
    reviews: []
  }
]

// Showcase items + every product extracted from the PDF catalogues (see scripts/build-catalogue-products.mjs).
export const FALLBACK_PRODUCTS: Product[] = [...SHOWCASE_PRODUCTS, ...(catalogueProducts as unknown as Product[])]

export async function getFeaturedProducts(): Promise<Product[]> {
  try {
    const { prisma } = await import('@/lib/prisma')
    const dbProds = await prisma.product.findMany({
      where: { isFeatured: true, isPublished: true },
      take: 8,
      orderBy: { createdAt: 'desc' },
    })
    if (dbProds && dbProds.length > 0) {
      const mapped = dbProds.map(mapDbProduct).filter((p): p is Product => p !== null)
      if (mapped.length > 0) return mapped
    }
    return SHOWCASE_PRODUCTS
  } catch (_error) {
    return SHOWCASE_PRODUCTS
  }
}

export async function getAllProducts(options?: {
  page?: number
  limit?: number
  category?: string
}): Promise<{ products: Product[]; total: number }> {
  const page = options?.page ?? 1
  const limit = options?.limit ?? 48
  const skip = (page - 1) * limit

  try {
    const { prisma } = await import('@/lib/prisma')
    const where = {
      isPublished: true,
      ...(options?.category ? { category: options.category } : {}),
    }
    const [dbProds, total] = await Promise.all([
      prisma.product.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.product.count({ where }),
    ])
    if (dbProds && dbProds.length > 0) {
      const mapped = dbProds.map(mapDbProduct).filter((p): p is Product => p !== null)
      if (mapped.length > 0) return { products: mapped, total: total || mapped.length }
    }
    return await filterFallback(options?.category, skip, limit)
  } catch (_error) {
    return await filterFallback(options?.category, skip, limit)
  }
}

export interface DbProductRaw {
  id: string
  name: string
  slug: string
  description?: string | null
  price: number
  comparePrice?: number | null
  images: string[]
  category?: string | null
  subCategory?: string | null
  inStock?: boolean
  stockCount?: number
  stock?: number
  sku?: string | null
  specs?: unknown
  rating?: number
  reviewCount?: number
  isFeatured?: boolean | null
  isPublished?: boolean | null
  moq?: number | null
  badge?: string | null
  createdAt?: Date | string | null
  updatedAt?: Date | string | null
}

function mapDbProduct(p: DbProductRaw): Product | null {
  const stock = typeof p.stockCount === 'number' ? p.stockCount : (typeof p.stock === 'number' ? p.stock : 0)
  const mappedCategory = normalizeCategory(p.category || '') || (p.category ? p.category : 'General Surgery')
  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    description: p.description,
    price: p.price,
    oldPrice: p.comparePrice ?? undefined,
    images: p.images && p.images.length > 0 ? p.images : ['/uploads/products/Forceps.png'],
    category: mappedCategory,
    inStock: p.inStock ?? stock > 0,
    stockCount: stock,
    sku: p.sku,
    rating: p.rating || 5.0,
    reviewCount: p.reviewCount ?? 0,
    isFeatured: p.isFeatured ?? true,
    isPublished: p.isPublished ?? true,
    moq: p.moq || 5,
    subCategory: p.subCategory,
    specifications: Array.isArray(p.specs) && p.specs.length > 0 ? (p.specs as ProductSpec[]) : [
      { key: 'Material', value: 'AISI 410 / 420 Stainless Steel' },
      { key: 'Standard', value: 'ISO 9001:2015 & ISO 13485:2016' },
      { key: 'Origin', value: 'Sialkot, Pakistan' },
    ],
    reviews: [],
    createdAt: p.createdAt ? new Date(p.createdAt).toISOString() : undefined,
    updatedAt: p.updatedAt ? new Date(p.updatedAt).toISOString() : undefined,
  }
}

// Maps any DB category string to one of the public shop categories (see lib/categories.ts).
export const normalizeCategory = categoryLabel

async function filterFallback(category?: string, skip = 0, limit = Infinity): Promise<{ products: Product[]; total: number }> {
  // If runtime products exist from admin creations, include them
  let allList = FALLBACK_PRODUCTS
  try {
    const { getRuntimeProducts } = await import('@/server/services/product.service')
    const runtimeList = getRuntimeProducts()
    if (runtimeList && runtimeList.length > 0) {
      const mapped = runtimeList.map(mapDbProduct).filter((p: Product | null): p is Product => p !== null)
      if (mapped.length > 0) {
        allList = mapped
      }
    }
  } catch {
    // If running in client or import not available, fallback to static FALLBACK_PRODUCTS
  }

  let list = allList
  if (category && category.toLowerCase() !== 'all') {
    const target = normalizeCategory(category)
    if (target) {
      list = list.filter(p => normalizeCategory(p.category) === target)
    } else {
      list = list.filter(p => p.category?.toLowerCase() === category.toLowerCase())
    }
  }
  return { products: list.slice(skip, skip + limit), total: list.length }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    const { prisma } = await import('@/lib/prisma')
    const prod = await prisma.product.findUnique({ where: { slug } })
    if (prod) return mapDbProduct(prod)
    return FALLBACK_PRODUCTS.find(p => p.slug === slug) || null
  } catch (_error) {
    return FALLBACK_PRODUCTS.find(p => p.slug === slug) || null
  }
}

export async function getRelatedProducts(slug: string, category?: string): Promise<Product[]> {
  try {
    const { prisma } = await import('@/lib/prisma')
    const dbProds = await prisma.product.findMany({
      where: {
        isPublished: true,
        category: category || undefined,
        NOT: { slug },
      },
      take: 4,
    })
    if (dbProds && dbProds.length > 0) return dbProds.map(mapDbProduct).filter((p): p is Product => p !== null)
    return FALLBACK_PRODUCTS.filter(p => p.slug !== slug).slice(0, 4)
  } catch (_error) {
    return FALLBACK_PRODUCTS.filter(p => p.slug !== slug).slice(0, 4)
  }
}

export { DEFAULT_SHOWCASE_SLIDES } from '@/types'
export type { ShowcaseItem } from '@/types'


