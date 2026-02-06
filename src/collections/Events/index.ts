import type { CollectionConfig } from 'payload'
import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { slugField } from 'payload'
import { populatePublishedAt } from './hooks/populatePublishedAt'
import { revalidateEvent } from './hooks/revalidateEvent'
import { generateEventExcerpt } from './hooks/generateEventExcerpt'
import { generatePreviewPath } from '@/utilities/generatePreviewPath'

export const Events: CollectionConfig = {
  slug: 'events',
  access: {
    create: authenticated,
    update: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
  },

  defaultPopulate: {
    title: true,
    description: true,
    date: true,
    isVirtual: true,
    location: true,
    eventType: true,
  },

  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'date', 'eventType', '_status', 'updatedAt'],
    description: 'Manage events and schedules',
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'events',
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'events',
        req,
      }),
  },

  hooks: {
    beforeChange: [populatePublishedAt],
    afterChange: [revalidateEvent],
    afterRead: [generateEventExcerpt],
  },

  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      admin: {
        placeholder: 'e.g., Annual Marketing Summit 2025',
      },
    },
    slugField(),
    {
      name: 'description',
      type: 'textarea',
      required: true,
      admin: {
        description: 'Brief description of the event',
      },
    },
    {
      name: 'date',
      type: 'date',
      required: true,
      admin: {
        date: {
          pickerAppearance: 'dayAndTime',
        },
        description: 'Event date and time',
      },
    },
    {
      name: 'eventType',
      type: 'select',
      required: true,
      options: [
        { label: 'Conference', value: 'conference' },
        { label: 'Webinar', value: 'webinar' },
        { label: 'Summit', value: 'summit' },
        { label: 'Workshop', value: 'workshop' },
        { label: 'Seminar', value: 'seminar' },
        { label: 'Meetup', value: 'meetup' },
        { label: 'Networking', value: 'networking' },
        { label: 'Training', value: 'training' },
        { label: 'Panel Discussion', value: 'panel-discussion' },
        { label: 'Product Launch', value: 'product-launch' },
      ],
      admin: {
        description: 'Type of event',
      },
    },
    {
      name: 'isVirtual',
      type: 'checkbox',
      label: 'Virtual Event',
      defaultValue: false,
      admin: {
        description: 'Check if this is a virtual/online event',
      },
    },
    {
      name: 'location',
      type: 'text',
      admin: {
        placeholder: 'e.g., 123 Main Street, New York, NY',
        description: 'Physical location of the event',
        condition: (data) => !data?.isVirtual,
      },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Cover image for the event',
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
        description: 'Date this event was published',
      },
    },
    {
      name: 'featured',
      type: 'checkbox',
      admin: {
        position: 'sidebar',
        description: 'Check if this event should be featured',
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
