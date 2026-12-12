// Defines the shape of every content file. The build fails (and the preview shows
// an error) if a content file is missing a required field. Do not edit unless
// Yuris approves (see AGENTS.md).
import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string().min(3),
    date: z.coerce.date(), // first (or only) day, YYYY-MM-DD
    endDate: z.coerce.date().optional(), // last day, for multi-day or repeating events
    startTime: z.string().optional(), // e.g. "4:30 PM"
    endTime: z.string().optional(),
    repeats: z.string().optional(), // plain words, e.g. "Every Friday during Lent"
    location: z.string(),
    address: z.string().optional(),
    cost: z.string().optional(),
    link: z.string().url().optional(), // tickets or more info
    flyer: z.string().optional(), // file name in public/flyers/
    summary: z.string().max(220),
    draft: z.boolean().default(false), // true = hidden from the site
  }),
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string().max(220),
    photo: z.string().optional(), // file name in public/news/
    draft: z.boolean().default(false),
  }),
});

const charities = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/charities' }),
  schema: z.object({
    title: z.string(),
    order: z.number().default(50), // lower numbers show first
    summary: z.string().max(260),
    link: z.string().url().optional(),
    linkLabel: z.string().optional(),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(200),
  }),
});

const gallery = defineCollection({
  loader: glob({
    pattern: '*/album.md',
    base: './src/content/gallery',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().max(300).optional(),
    cover: z.string().optional(), // file name of the cover photo in this album folder
    draft: z.boolean().default(false),
  }),
});

const officers = defineCollection({
  loader: file('src/content/officers.yaml'),
  schema: z.object({
    role: z.string(),
    name: z.string().default(''), // leave empty to hide this role
    order: z.number(),
    photo: z.string().optional(), // file name in public/officers/
  }),
});

const site = defineCollection({
  loader: file('src/content/site.yaml'),
  schema: z.object({
    councilName: z.string(),
    shortName: z.string(),
    tagline: z.string(),
    email: z.string().email(),
    phone: z.string().default(''),
    hallName: z.string(),
    hallAddress: z.string(),
    hallMapLink: z.string().url(),
    parish: z.string(),
    meetingSchedule: z.string(),
    meetingNote: z.string().default(''),
    factsLastConfirmed: z.string().default(''),
    facebook: z.string().url().optional().or(z.literal('')),
    donateLink: z.string().url().optional().or(z.literal('')),
    donateProvider: z.string().default(''),
    formAccessKey: z.string().default(''),
    applicationPdf: z.string().default(''),
    supremeJoinLink: z.string().url(),
  }),
});

export const collections = { events, news, charities, pages, gallery, officers, site };
