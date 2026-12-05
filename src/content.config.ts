import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { pages } from './data/site';

const recordPages = ['about', 'places', 'culture', 'people', 'gallery', 'leadership', 'directory', 'announcements'] as const;
const localized = z.object({ en: z.string().trim().min(1), te: z.string().trim().min(1) });
// Astro's YAML parser returns unquoted calendar dates as Date objects.
const dateOnly = z.union([z.iso.date(), z.date().transform(date => date.toISOString().slice(0, 10))]);
const safeUrl = z.url({ protocol: /^https$/ });
// The web editor (Pages CMS) may save fields left empty as "", null or a group of empty values.
// Treat those as missing so an unused optional field never fails the build.
const isBlank = (value: unknown): boolean =>
  value === null || value === undefined || value === false ||
  (typeof value === 'string' && value.trim() === '') ||
  (Array.isArray(value) && value.length === 0) ||
  (typeof value === 'object' && !(value instanceof Date) && Object.values(value as object).every(isBlank));
const optional = <T extends z.ZodType>(schema: T) =>
  z.preprocess(value => (isBlank(value) ? undefined : value), schema.optional());

const records = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/records',
    generateId: ({ entry }) => entry.replace(/\.md$/, '')
  }),
  schema: ({ image }) => z.object({
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    language: z.enum(['en', 'te']),
    page: z.enum(recordPages),
    section: z.string(),
    title: z.string().trim().min(1),
    summary: z.string().trim().min(1),
    status: z.enum(['draft', 'published', 'archived']).default('draft'),
    verifiedOn: optional(dateOnly),
    source: optional(z.string().trim().min(1)),
    sourceUrl: optional(safeUrl),
    publishedAt: optional(dateOnly),
    eventDate: optional(dateOnly),
    expiresOn: optional(dateOnly),
    location: optional(z.string().trim().min(1)),
    mapUrl: optional(safeUrl),
    coordinates: optional(z.object({ latitude: z.number().min(-85).max(85), longitude: z.number().min(-180).max(180) })),
    ward: optional(z.string().trim().min(1)),
    termStart: optional(dateOnly),
    termEnd: optional(dateOnly),
    projectStatus: optional(z.enum(['proposed', 'in-progress', 'completed', 'on-hold'])),
    attachmentUrl: optional(safeUrl),
    photo: optional(z.object({
      image: image(),
      alt: z.string().trim().min(1),
      credit: z.string().trim().min(1),
      takenOn: optional(dateOnly),
      approved: z.boolean().default(false)
    })),
    video: optional(z.object({
      youtubeId: z.string().regex(/^[A-Za-z0-9_-]{11}$/),
      thumbnail: image()
    })),
    publicContact: optional(localized),
    contactApproved: z.boolean().default(false)
  }).superRefine((entry, context) => {
    const require = (condition: unknown, field: string, message: string) => {
      if (!condition) context.addIssue({ code: 'custom', path: [field], message });
    };
    require(pages[entry.page].sections.some(section => section.key === entry.section), 'section', 'Choose a section from the selected page.');
    if (entry.status === 'draft') return;
    require(entry.verifiedOn, 'verifiedOn', 'Public records require a verification date.');
    require(entry.source, 'source', 'Public records require a public-facing source.');
    if (entry.page === 'gallery') require(entry.photo, 'photo', 'Gallery entries require a photo.');
    if (entry.page === 'places') require(entry.mapUrl && entry.location, 'mapUrl', 'Public places require verified directions and a location.');
    if (entry.page === 'announcements') {
      require(entry.publishedAt, 'publishedAt', 'Notices require a publication date.');
      require(entry.status === 'archived' || entry.expiresOn, 'expiresOn', 'Active notices require an expiry date.');
      if (entry.expiresOn && entry.publishedAt) {
        require(entry.expiresOn >= entry.publishedAt, 'expiresOn', 'Expiry must be on or after publication.');
      }
    }
    if (entry.coordinates) require(entry.mapUrl, 'mapUrl', 'Mapped records require a directions link.');
    if (entry.termStart && entry.termEnd) require(entry.termEnd >= entry.termStart, 'termEnd', 'Term end must be on or after term start.');
    if (entry.page === 'culture' && entry.section === 'events') require(entry.eventDate, 'eventDate', 'Calendar entries require an event date.');
    if (entry.photo) require(entry.photo.approved, 'photo', 'Photo permission must be recorded.');
    if (entry.publicContact) require(entry.contactApproved, 'publicContact', 'Public contact permission must be recorded.');
  })
});

export const collections = { records };
