import { prisma } from '@/lib/prisma'

// DB-backed JSON store: survives refreshes, redeploys and read-only/serverless filesystems.
export async function getContent<T>(key: string, fallback: T): Promise<T> {
  try {
    const row = await prisma.siteContent.findUnique({ where: { key } })
    return (row?.data as T | undefined) ?? fallback
  } catch {
    return fallback
  }
}

export async function setContent(key: string, data: unknown) {
  const json = data as object
  await prisma.siteContent.upsert({ where: { key }, create: { key, data: json }, update: { data: json } })
}
