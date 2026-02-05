import type { CollectionAfterChangeHook } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'

export const revalidateReport: CollectionAfterChangeHook = ({
  doc,
  previousDoc,
  req: { context },
}) => {
  if (context.disableRevalidate || context.triggerAfterChange === false) {
    return doc
  }

  const isPublished = doc._status === 'published'
  const wasPublished = previousDoc?._status === 'published'

  if (!isPublished && !wasPublished) {
    return doc
  }

  // Revalidate the reports listing page
  revalidatePath('/reports')

  // Revalidate individual report page
  if (isPublished && doc.slug) {
    revalidatePath(`/reports/${doc.slug}`)
  }

  // Revalidate previous slug if it changed
  if (wasPublished && previousDoc?.slug && previousDoc.slug !== doc.slug) {
    revalidatePath(`/reports/${previousDoc.slug}`)
  }

  // Revalidate reports tag for any cached queries
  revalidateTag('reports')

  return doc
}
