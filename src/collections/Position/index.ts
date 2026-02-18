import type { CollectionConfig } from 'payload'
import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { slugField } from 'payload'
import { populatePublishedAt } from './hooks/populatePublishedAt'
import { revalidatePosition } from './hooks/revalidatePosition'
import { generatePositionExcerpt } from './hooks/generatePositionExcerpt'
import { Banner } from '../../blocks/Banner/config'
import { Code } from '../../blocks/Code/config'
import { MediaBlock } from '../../blocks/MediaBlock/config'
import {
  BlocksFeature,
  FixedToolbarFeature,
  HeadingFeature,
  HorizontalRuleFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { generatePreviewPath } from '@/utilities/generatePreviewPath'

export const Positions: CollectionConfig = {
  slug: 'positions',
  access: {
    create: authenticated,
    update: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
  },

  defaultPopulate: {
    title: true,
    department: true,
    location: true,
    employmentType: true,
    excerpt: true,
  },

  admin: {
    useAsTitle: 'title',
    defaultColumns: [
      'title',
      'slug',
      'department',
      'location',
      'employmentType',
      '_status',
      'updatedAt',
    ],
    description: 'Manage job positions and career opportunities',
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'positions',
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'positions',
        req,
      }),
  },

  hooks: {
    beforeChange: [populatePublishedAt],
    afterChange: [revalidatePosition],
    afterRead: [generatePositionExcerpt],
  },

  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      admin: {
        placeholder: 'e.g., Product Specialist',
      },
    },
    slugField(),
    {
      name: 'description',
      type: 'text',
      required: true,
      admin: {
        description: 'Full job description and overview',
      },
    },
    {
      name: 'salary',
      type: 'text',
      admin: {
        description: 'Salary or salary range for this position',
      },
    },
    {
      name: 'jobDuties',
      type: 'array',
      label: 'Job Duties',
      admin: {
        description: 'List of responsibilities and duties for this position',
      },
      fields: [
        {
          name: 'duty',
          type: 'text',
        },
      ],
    },
    {
      name: 'requirements',
      type: 'array',
      label: 'Requirements',
      admin: {
        description: 'List of qualifications and requirements for this position',
      },
      fields: [
        {
          name: 'requirement',
          type: 'text',
        },
      ],
    },
    {
      name: 'department',
      type: 'select',
      required: true,
      options: [
        { label: 'Sales', value: 'sales' },
        { label: 'Engineering', value: 'engineering' },
        { label: 'Marketing', value: 'marketing' },
        { label: 'Operations', value: 'operations' },
        { label: 'Design', value: 'design' },
        { label: 'Customer Success', value: 'customer-success' },
        { label: 'Product', value: 'product' },
        { label: 'Finance', value: 'finance' },
        { label: 'Human Resources', value: 'human-resources' },
        { label: 'Studio5 Creative', value: 'studio5-creative' },
        { label: 'Analytics', value: 'analytics' },
        { label: 'Client Services', value: 'client-services' },
      ],
    },

    {
      name: 'location',
      type: 'group',
      fields: [
        {
          name: 'city',
          type: 'text',
          required: true,
          admin: {
            placeholder: 'Cedar Falls',
          },
        },
        {
          name: 'state',
          type: 'text',
          required: true,
          admin: {
            placeholder: 'Iowa',
          },
        },
        {
          name: 'country',
          type: 'text',
          defaultValue: 'USA',
        },
        {
          name: 'isRemote',
          type: 'checkbox',
          defaultValue: false,
          admin: {
            description: 'Check if this is a remote position',
          },
        },
      ],
    },

    {
      name: 'employmentType',
      type: 'select',
      required: true,
      options: [
        { label: 'Full-time', value: 'full-time' },
        { label: 'Part-time', value: 'part-time' },
        { label: 'Contract', value: 'contract' },
        { label: 'Internship', value: 'internship' },
        { label: 'Temporary', value: 'temporary' },
      ],
      defaultValue: 'full-time',
      admin: {
        position: 'sidebar',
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
        description: 'Date this position was published',
      },
    },

    {
      name: 'closingDate',
      type: 'date',
      admin: {
        position: 'sidebar',
        date: {
          pickerAppearance: 'dayAndTime',
        },
        description: 'Application deadline (optional)',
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
