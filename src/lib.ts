import { getCollection } from 'astro:content';

/** Today's date at midnight UTC, so an event stays "upcoming" through its own day. */
export function today(): Date {
  const n = new Date();
  return new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate()));
}

export async function getEvents() {
  const all = await getCollection('events', ({ data }) => !data.draft);
  const t = today().getTime();
  const last = (e: (typeof all)[number]) => (e.data.endDate ?? e.data.date).getTime();
  const upcoming = all.filter((e) => last(e) >= t).sort((a, b) => a.data.date.getTime() - b.data.date.getTime());
  const past = all.filter((e) => last(e) < t).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
  return { upcoming, past };
}

const photoFiles = import.meta.glob<{ default: ImageMetadata }>(
  '/src/content/gallery/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true },
);

/** All photos in one album folder, sorted by file name. */
export function albumPhotos(albumId: string) {
  return Object.entries(photoFiles)
    .filter(([p]) => p.split('/').at(-2) === albumId)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([p, mod]) => ({ file: p.split('/').at(-1)!, image: mod.default }));
}
