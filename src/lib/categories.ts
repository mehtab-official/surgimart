// Single source of truth for shop categories. Any category string (DB, URL slug, catalogue) maps to one id.
export const CATEGORIES = [
  { id: 'general-surgery', label: 'General Surgery', test: /general|surgical|surgery/ },
  { id: 'orthopedic', label: 'Orthopaedic Instruments & Implants', test: /ortho/ },
  { id: 'implants', label: 'Implants & Locking Plates', test: /implant|plate|lock|screw/ },
  { id: 'ent', label: 'ENT Specialty Instruments', test: /\bent\b|\bear\b|nose|throat/ },
  { id: 'dental', label: 'Dental Surgery Instruments', test: /dental|dentist/ },
  { id: 'neuro-spinal', label: 'Neuro & Spinal Surgery', test: /neuro|spin/ },
  { id: 'veterinary', label: 'Veterinary Surgical & Implants', test: /vet|animal/ },
] as const

// Most specific first: "Veterinary Surgical" must not hit general-surgery, "Dental" must not hit ENT.
const ORDER = ['veterinary', 'dental', 'neuro-spinal', 'orthopedic', 'implants', 'ent', 'general-surgery']

export function categoryId(raw?: string | null): string | null {
  const s = (raw || '').toLowerCase().replace(/[-_]/g, ' ')
  if (!s.trim() || s === 'all') return null
  for (const id of ORDER) if (CATEGORIES.find(c => c.id === id)!.test.test(s)) return id
  return null
}

export const categoryLabel = (raw?: string | null) => CATEGORIES.find(c => c.id === categoryId(raw))?.label ?? null
