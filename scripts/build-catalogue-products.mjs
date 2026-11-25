// Merges per-catalogue extraction JSON (vision pass over the page images) into src/data/catalogue-products.json.
// usage: node scripts/build-catalogue-products.mjs <dir-with-extracted-json>
import fs from 'fs'
const dir = process.argv[2]
const SRC = {
  neurosurgery: { files: ['neurosurgery'], category: 'Neuro & Spinal Surgery' },
  orthopedic: { files: ['orthopedic'], category: 'Orthopaedic Instruments & Implants' },
  'foot-ankle': { files: ['foot-ankle'], category: 'Orthopaedic Instruments & Implants', sub: 'Foot & Ankle' },
  'implants-trauma': { files: ['implants-a', 'implants-b', 'implants-c'], category: 'Implants & Locking Plates' },
  'general-surgery': { files: ['general-surgery'], category: 'General Surgery' },
  ent: { files: ['ent'], category: 'ENT Specialty Instruments' },
  veterinary: { files: ['veterinary'], category: 'Veterinary Surgical & Implants' },
}
const slugify = s => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const slugs = new Set(), skus = new Set(), out = []
for (const [cat, cfg] of Object.entries(SRC)) {
  for (const f of cfg.files) {
    for (const p of JSON.parse(fs.readFileSync(`${dir}/${f}.json`, 'utf8'))) {
      const name = (p.name || '').trim()
      if (!name) continue
      let slug = slugify(name), n = 2
      if (slugs.has(slug)) slug = `${slug}-p${p.page}`
      while (slugs.has(slug)) slug = `${slugify(name)}-p${p.page}-${n++}`
      slugs.add(slug)
      let sku = p.sku || null
      if (sku && skus.has(sku)) sku = `${sku}-P${p.page}`
      for (n = 2; sku && skus.has(sku); n++) sku = `${p.sku}-P${p.page}-${n}`
      if (sku) skus.add(sku)
      const specifications = [
        ...Object.entries(p.specs || {}).map(([key, value]) => ({ key, value: String(value) })),
        ...(p.variants || []).slice(0, 80).map(v => ({ key: v.code || 'Size', value: v.desc || '—' })),
        { key: 'Catalogue', value: `${cat} catalogue, page ${p.page}` },
      ]
      out.push({
        id: `cat-${slug}`, name, slug, description: p.description || null,
        price: 0, images: [`/catalogues/pages/${cat}/${String(p.page).padStart(3, '0')}.webp`],
        category: cfg.category, subCategory: cfg.sub || p.subCategory || null,
        inStock: true, stockCount: 0, sku, isFeatured: false, isPublished: true,
        rating: 5, reviewCount: 0, moq: null, specifications,
      })
    }
  }
}
fs.writeFileSync('src/data/catalogue-products.json', JSON.stringify(out))
const by = {}; out.forEach(p => by[p.category] = (by[p.category] || 0) + 1)
console.log(out.length, by)
