import type { CollectionAfterChangeHook } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'
import type { Position } from '../../../payload-types'

export const revalidatePosition: CollectionAfterChangeHook<Position> = ({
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

  // Revalidate the positions listing page
  revalidatePath('/careers')
  revalidatePath('/positions')

  // Revalidate individual position page
  if (isPublished && doc.slug) {
    revalidatePath(`/careers/${doc.slug}`)
    revalidatePath(`/positions/${doc.slug}`)
  }

  // Revalidate previous slug if it changed
  if (wasPublished && previousDoc?.slug && previousDoc.slug !== doc.slug) {
    revalidatePath(`/careers/${previousDoc.slug}`)
    revalidatePath(`/positions/${previousDoc.slug}`)
  }

  // Revalidate department filter pages
  if (isPublished && doc.department) {
    revalidateTag(`positions-${doc.department}`)
  }

  if (wasPublished && previousDoc?.department && previousDoc.department !== doc.department) {
    revalidateTag(`positions-${previousDoc.department}`)
  }

  return doc
}
