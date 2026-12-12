// Builds an "Add to my calendar" file for each event.
import type { APIRoute } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';

export async function getStaticPaths() {
  const events = await getCollection('events', ({ data }) => !data.draft);
  return events.map((event) => ({ params: { slug: event.id }, props: { event } }));
}

const ymd = (d: Date) => d.toISOString().slice(0, 10).replace(/-/g, '');
function parseTime(t?: string) {
  const m = t?.trim().match(/^(\d{1,2})(?::(\d{2}))?\s*([ap])\.?m\.?$/i);
  if (!m) return null;
  let h = Number(m[1]) % 12;
  if (m[3].toLowerCase() === 'p') h += 12;
  return `${String(h).padStart(2, '0')}${m[2] ?? '00'}00`;
}
const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/[,;]/g, (c) => `\\${c}`).replace(/\n/g, '\\n');

export const GET: APIRoute = ({ props, site }) => {
  const { event } = props as { event: CollectionEntry<'events'> };
  const e = event.data;
  const start = parseTime(e.startTime);
  const end = parseTime(e.endTime);
  const day = ymd(e.date);
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//KC1455//Events//EN', 'BEGIN:VEVENT',
    `UID:${event.id}@kc1455.org`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`,
  ];
  if (start) {
    lines.push(`DTSTART;TZID=America/New_York:${day}T${start}`);
    lines.push(`DTEND;TZID=America/New_York:${day}T${end ?? String(Number(start.slice(0, 2)) + 2).padStart(2, '0') + start.slice(2)}`);
  } else {
    const next = new Date(e.date.getTime() + 864e5);
    lines.push(`DTSTART;VALUE=DATE:${day}`, `DTEND;VALUE=DATE:${ymd(next)}`);
  }
  if (e.endDate && e.repeats) {
    lines.push(`RRULE:FREQ=WEEKLY;UNTIL=${ymd(e.endDate)}T235959Z`);
  }
  lines.push(
    `SUMMARY:${esc(e.title)}`,
    `LOCATION:${esc([e.location, e.address].filter(Boolean).join(', '))}`,
    `DESCRIPTION:${esc(e.summary)}`,
    `URL:${new URL(`/events/${event.id}/`, site)}`,
    'END:VEVENT', 'END:VCALENDAR',
  );
  return new Response(lines.join('\r\n'), { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
};
