import type { CollectionConfig } from 'payload'

import { slugField } from 'payload'

import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { revalidateCaseStudy, revalidateDelete } from './hooks/revalidateCaseStudy'

export const CaseStudies: CollectionConfig<'case-studies'> = {
  slug: 'case-studies',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  admin: {
    defaultColumns: ['title', 'slug', 'updatedAt'],
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'serviceCategory',
      type: 'text',
      required: true,
    },
    {
      name: 'heroImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'description',
      type: 'text',
      required: true,
    },
    {
      name: 'tags',
      type: 'array',
      fields: [
        {
          name: 'tag',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'stats',
      type: 'array',
      required: true,
      fields: [
        {
          name: 'icon',
          type: 'upload',
          relationTo: 'media',
        },
        {
          name: 'value',
          type: 'text',
          required: true,
        },
        {
          name: 'label',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'The Challenge',
          fields: [
            {
              name: 'challengeStatement',
              label: 'Statement',
              type: 'text',
              required: true,
            },
            {
              name: 'challengeFeatures',
              label: 'Features',
              type: 'array',
              required: true,
              fields: [
                {
                  name: 'feature',
                  type: 'text',
                  required: true,
                },
              ],
            },
          ],
        },
        {
          label: 'The Solution',
          fields: [
            {
              name: 'solutionStatement',
              label: 'Statement',
              type: 'text',
              required: true,
            },
            {
              name: 'solutionFeatures',
              label: 'Features',
              type: 'array',
              required: true,
              fields: [
                {
                  name: 'feature',
                  type: 'text',
                  required: true,
                },
              ],
            },
          ],
        },
        {
          label: 'The Result',
          fields: [
            {
              name: 'resultStatement',
              label: 'Statement',
              type: 'text',
              required: true,
            },
            {
              name: 'resultFeatures',
              label: 'Features',
              type: 'array',
              required: true,
              fields: [
                {
                  name: 'feature',
                  type: 'text',
                  required: true,
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'review',
      type: 'text',
      required: true,
    },
    {
      name: 'reviewer',
      type: 'text',
      required: true,
    },
    slugField(),
  ],
  hooks: {
    afterChange: [revalidateCaseStudy],
    afterDelete: [revalidateDelete],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 100,
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
