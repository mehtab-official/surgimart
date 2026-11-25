import pages from './catalogue-pages.json'

// Pages are pre-rendered WebPs in public/catalogues/pages/<slug>/NNN.webp (+ searchable text where the PDF had a text layer).
// ponytail: static list; the admin panel can serve the same shape later.
export const CATALOGUES = [
  { slug: 'neurosurgery', title: 'Neurosurgery Instruments', blurb: 'Skull clamps, head holders, retractors and spine & cranial instruments.' },
  { slug: 'orthopedic', title: 'Orthopedic Instruments', blurb: 'Bone rongeurs, reamers, drill guides and trauma instrument sets.' },
  { slug: 'implants-trauma', title: 'Implants & Locking Plates', blurb: 'Trauma plates, screws, nails and joint-replacement implants.' },
  { slug: 'foot-ankle', title: 'Foot & Ankle Instruments', blurb: 'Dedicated foot and ankle surgical instrument sets.' },
  { slug: 'general-surgery', title: 'General Surgery Instruments', blurb: 'Forceps, scissors, needle holders, retractors and trays.' },
  { slug: 'ent', title: 'ENT Specialty', blurb: 'Ear, nose and throat micro-instruments and endoscopic sets.' },
  { slug: 'veterinary', title: 'Veterinary Instruments', blurb: 'Surgical instruments for veterinary practice.' },
].map(c => ({ ...c, ...(pages as Record<string, { count: number; w: number; h: number; text: string[] }>)[c.slug] }))

export const getCatalogue = (slug: string) => CATALOGUES.find(c => c.slug === slug)
