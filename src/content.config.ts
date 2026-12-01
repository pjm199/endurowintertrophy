import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Localised string. Italian is the source of truth and always required.
 * English is optional: when missing, the EN site shows the Italian text and marks it as such.
 */
const l10n = z.object({ it: z.string(), en: z.string().optional() });

const link = z.object({ label: l10n, url: z.string() });

const events = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/events' }),
  schema: ({ image }) =>
    z.object({
      round: z.number().int().positive(),
      season: z.number().int(),
      /** Short race name used in headings (e.g. "Riva Trigoso"). */
      name: z.string(),
      /** Municipality / area line (e.g. "Sestri Levante (GE)"). */
      place: z.string(),
      /** ISO date, Europe/Rome race day (Sunday). */
      date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      /** True when the date was changed from the originally announced calendar. */
      rescheduled: z.boolean().default(false),
      tagline: l10n,
      description: l10n,
      terrain: z.array(l10n).default([]),
      venue: z
        .object({
          name: z.string(),
          address: z.string().optional(),
          mapsUrl: z.string().url().optional(),
          geo: z.object({ lat: z.number(), lng: z.number() }).optional(),
        })
        .optional(),
      organizer: z.string().optional(),
      organizerNote: l10n.optional(),
      fciIds: z.object({ enduro: z.string(), ebike: z.string().optional() }).optional(),
      registrationUrl: z.string().url().optional(),
      fees: z.array(z.object({ label: l10n, price: z.number(), note: l10n.optional() })).optional(),
      /** Notice about when course details will be released. */
      courseNotice: l10n.optional(),
      course: z
        .object({
          loops: z.array(
            z.object({
              label: l10n,
              stages: z.array(z.string()),
              km: z.number().optional(),
              up: z.number().optional(),
              down: z.number().optional(),
            }),
          ),
          stages: z.array(
            z.object({
              code: z.string(),
              name: z.string(),
              km: z.number(),
              up: z.number(),
              down: z.number(),
            }),
          ),
          notes: z.array(l10n).default([]),
        })
        .optional(),
      schedule: z
        .array(
          z.object({
            day: z.string(),
            location: z.string().optional(),
            items: z.array(z.object({ time: z.string(), text: l10n })),
          }),
        )
        .optional(),
      scheduleNotes: z.array(l10n).default([]),
      results: z.array(z.object({ label: l10n, file: z.string() })).default([]),
      /** Podiums only from official result PDFs. Partial podiums are allowed. */
      podiums: z
        .array(
          z.object({
            label: l10n,
            riders: z.array(z.object({ name: z.string(), team: z.string() })),
            note: l10n.optional(),
          }),
        )
        .default([]),
      report: reference('news').optional(),
      cover: image().optional(),
      coverAlt: l10n.optional(),
      poster: image().optional(),
      posterAlt: l10n.optional(),
      gallery: z.array(z.object({ src: image(), alt: l10n })).default([]),
      links: z.array(link).default([]),
      /** Internal editorial flags – never rendered. */
      toConfirm: z.array(z.string()).default([]),
    }),
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      lang: z.enum(['it', 'en']).default('it'),
      date: z.coerce.date(),
      excerpt: z.string(),
      event: z.string().optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      gallery: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      toConfirm: z.array(z.string()).default([]),
    }),
});

const regulations = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/regulations' }),
  schema: z.object({
    title: z.string(),
    season: z.number(),
    lang: z.enum(['it', 'en']),
    official: z.boolean(),
  }),
});

const faq = defineCollection({
  loader: file('./src/content/faq.json'),
  schema: z.object({
    group: l10n,
    question: l10n,
    /** Markdown-light HTML (links allowed). */
    answer: l10n,
  }),
});

const sponsors = defineCollection({
  loader: file('./src/content/sponsors.json'),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      tier: z.enum(['powered-by', 'sponsor', 'timing']),
      logo: image().optional(),
      url: z.string().url().optional(),
      order: z.number().default(100),
      /** logos with dark artwork need a light plate */
      plate: z.enum(['light', 'dark', 'none']).default('light'),
    }),
});

export const collections = { events, news, regulations, faq, sponsors };
