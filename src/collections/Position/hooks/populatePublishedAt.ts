import type { CollectionBeforeChangeHook } from 'payload'

export const populatePublishedAt: CollectionBeforeChangeHook = ({
  data,
  operation,
  req,
}) => {
  if (operation === 'create' || operation === 'update') {
    // If publishing and no publishedAt date, set it to now
    if (data._status === 'published' && !data.publishedAt) {
      return {
        ...data,
        publishedAt: new Date().toISOString(),
      }
    }
  }

  return data
}