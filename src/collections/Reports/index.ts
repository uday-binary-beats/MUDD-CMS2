import type { CollectionConfig } from 'payload'
import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { slugField } from 'payload'
import { populatePublishedAt } from './hooks/populatePublishedAt'
import { revalidateReport } from './hooks/revalidateReport'
import { generateReportExcerpt } from './hooks/generateReportExcerpt'
import { generatePreviewPath } from '@/utilities/generatePreviewPath'

export const Reports: CollectionConfig = {
  slug: 'reports',
  access: {
    create: authenticated,
    update: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
  },

  defaultPopulate: {
    title: true,
    description: true,
    keyHighlights: true,
    timeline: true,
    image: true,
  },

  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'timeline', '_status', 'updatedAt'],
    description: 'Manage reports and publications',
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'reports',
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'reports',
        req,
      }),
  },

  hooks: {
    beforeChange: [populatePublishedAt],
    afterChange: [revalidateReport],
    afterRead: [generateReportExcerpt],
  },

  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      admin: {
        placeholder: 'e.g., Annual Marketing Report 2025',
      },
    },
    slugField(),
    {
      name: 'description',
      type: 'text',
      required: true,
      admin: {
        description: 'Brief description of the report',
      },
    },
    {
      name: 'keyHighlights',
      type: 'array',
      label: 'Key Highlights',
      admin: {
        description: 'List of key highlights from the report',
      },
      fields: [
        {
          name: 'highlight',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'timeline',
      type: 'text',
      admin: {
        placeholder: 'e.g., Q1 2025, January - March 2025',
        description: 'Time period covered by the report',
      },
    },
    {
      name: 'document',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Upload the report document (PDF or other formats)',
      },
    },
    {
      name: 'docPages',
      type: 'number',
      label: 'Document Pages',
      admin: {
        description: 'Number of pages in the document',
        step: 1,
      },
      min: 1,
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Cover image for the report',
      },
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
        date: {
          pickerAppearance: 'dayAndTime',
        },
        description: 'Date this report was published',
      },
    },
  ],

  versions: {
    drafts: {
      autosave: {
        interval: 375,
      },
    },
    maxPerDoc: 50,
  },

  timestamps: true,
}
