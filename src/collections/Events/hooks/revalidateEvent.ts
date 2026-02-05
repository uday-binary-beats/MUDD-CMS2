import type { CollectionAfterChangeHook } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'

export const revalidateEvent: CollectionAfterChangeHook = ({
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

  // Revalidate the events listing page
  revalidatePath('/events')

  // Revalidate individual event page
  if (isPublished && doc.slug) {
    revalidatePath(`/events/${doc.slug}`)
  }

  // Revalidate previous slug if it changed
  if (wasPublished && previousDoc?.slug && previousDoc.slug !== doc.slug) {
    revalidatePath(`/events/${previousDoc.slug}`)
  }

  // Revalidate events tag for any cached queries
  revalidateTag('events')

  return doc
}
