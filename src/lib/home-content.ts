// Types + defaults for admin-editable homepage sections (stored in SiteContent table).
export interface HomeEvent {
  id: string; name: string; location: string; date: string; category: string
  image: string; description: string; booth: string
}
export interface QualityStep {
  step: string; title: string; subtitle: string; image: string; description: string; details: string[]
}
export interface QualityContent {
  eyebrow: string; title: string; body: string; image: string; steps: QualityStep[]
}

export const DEFAULT_EVENTS: HomeEvent[] = [
  {
    id: 'health-asia-karachi',
    name: 'Health Asia International Expo 2026',
    location: 'Karachi Expo Centre, Karachi, Pakistan',
    date: 'October 15 – 17, 2026',
    category: 'International Medical Trade Fair',
    image: '/images/image3.jpeg',
    description: 'Showcasing our precision orthopedic trauma plates, surgical bone rongeurs, and OEM manufacturing capabilities directly manufactured in Sialkot.',
    booth: 'Hall 2 / Stand B-14'
  },
  {
    id: 'cmef-shanghai',
    name: 'CMEF Shanghai Autumn 2026',
    location: 'NECC Shanghai, China',
    date: 'November 20 – 23, 2026',
    category: 'China Medical Equipment Fair',
    image: '/images/quality-step-01-cad.jpg',
    description: 'Connecting with Asian hospital supply chains, titanium implant distributors, and contract manufacturing partners across the Asia-Pacific region.',
    booth: 'Hall 6.1 / Stand K32'
  },
  {
    id: 'canton-fair-guangzhou',
    name: 'Canton Fair 2027 (Medical Pavilion)',
    location: 'Canton Fair Complex (Pazhou), Guangzhou, China',
    date: 'May 01 – 05, 2027',
    category: 'China Import & Export Fair',
    image: '/images/surgical-instruments-blue.jpg',
    description: 'Meeting international healthcare procurement leaders and private label buyers with live demonstrations of ISO 13485 surgical grade instruments.',
    booth: 'Hall 10.2 / Stand D18'
  }
]

const STEPS: QualityStep[] = [
  {
    step: '01',
    title: 'Computer-Aided Design (CAD)',
    subtitle: 'Precision 3D Engineering',
    image: '/images/quality-step-01-cad.jpg',
    description: 'Every surgical instrument begins with precise 3D CAD modeling and mathematical stress analysis to ensure ergonomic balance, exact jaw alignment, and standard dimensional tolerance.',
    details: ['3D CAD Modeling', 'Finite Element Analysis', 'Custom OEM Tooling Specs']
  },
  {
    step: '02',
    title: 'Quality Control & Inspection',
    subtitle: 'Metallurgical Verification',
    image: '/images/quality-step-02-qc.jpg',
    description: 'Raw medical grade stainless steel (AISI 410/420) and titanium undergo spectroscopic alloy testing and Rockwell hardness testing before any forging or CNC cutting begins.',
    details: ['Alloy Spectrometry', 'Rockwell Hardness (HRC)', 'Raw Material Certification']
  },
  {
    step: '03',
    title: 'Precision Polishing',
    subtitle: 'Anti-Glare Micro Finishing',
    image: '/images/quality-step-03-polishing.jpg',
    description: 'Hand-guided satin, mirror, and matte ceramic bead blasting to eliminate microscopic surface burs and prevent light reflection under high-intensity operating room lighting.',
    details: ['Electropolishing', 'Satin Anti-Glare', 'Non-Reflective Coating']
  },
  {
    step: '04',
    title: 'Surgical Hand Assembly',
    subtitle: 'Master Craftsman Fitting',
    image: '/images/quality-step-04-assembly.jpg',
    description: 'Sialkot’s master artisans hand-fit box joints, set tungsten carbide (TC) inserts, and test the smooth ratchet locking tension of every clamp and needle holder individually.',
    details: ['Hand-Set Box Joints', 'Tungsten Carbide Inserts', 'Smooth Ratchet Calibration']
  },
  {
    step: '05',
    title: 'Ultrasonic Cleaning & Passivation',
    subtitle: 'Decontamination & Protection',
    image: '/images/quality-step-05-cleaning.jpg',
    description: 'Multi-stage ultrasonic bath cleaning followed by chemical nitric acid passivation to form a protective chromium oxide barrier, preventing oxidation, staining, and autoclave corrosion.',
    details: ['Ultrasonic Cavitation', 'ASTM A967 Passivation', 'Autoclave Resistance Test']
  }
]

export const DEFAULT_QUALITY: QualityContent = {
  eyebrow: 'Manufacturing excellence',
  title: 'Quality is the finishing touch.',
  body: 'From CAD design in Sialkot to final ultrasonic passivation, a five-step sequence for instruments that perform in critical surgical environments.',
  image: '/images/quality-step-04-assembly.jpg',
  steps: STEPS,
}

export const CONTENT_DEFAULTS = { events: DEFAULT_EVENTS, quality: DEFAULT_QUALITY } as const
export type ContentKey = keyof typeof CONTENT_DEFAULTS
