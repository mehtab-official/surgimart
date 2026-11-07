// ponytail: single source for the canonical origin; set NEXT_PUBLIC_SITE_URL in prod.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.submedortho.com').replace(/\/$/, '')
export const SITE_NAME = 'SubMedOrtho'
