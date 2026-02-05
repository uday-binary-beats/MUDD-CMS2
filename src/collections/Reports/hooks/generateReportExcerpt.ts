import type { CollectionAfterReadHook } from 'payload'

// This hook ensures description is never too long for excerpt purposes
export const generateReportExcerpt: CollectionAfterReadHook = ({ doc }) => {
  if (doc.description && doc.description.length > 200) {
    doc.excerpt = doc.description.substring(0, 197) + '...'
  } else {
    doc.excerpt = doc.description
  }

  return doc
}
