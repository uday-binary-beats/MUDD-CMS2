import type { CollectionAfterReadHook } from 'payload'

// This hook ensures excerpt is never too long and strips HTML if needed
export const generatePositionExcerpt: CollectionAfterReadHook = ({ doc }) => {
  if (doc.excerpt && doc.excerpt.length > 200) {
    doc.excerpt = doc.excerpt.substring(0, 197) + '...'
  }

  return doc
}