import { type CollectionEntry, getCollection } from 'astro:content';

export type WorkEntry = CollectionEntry<'work'>;
export type ExperienceEntry = CollectionEntry<'experience'>;
export type NowEntry = CollectionEntry<'now'>;
export type ToolsEntry = CollectionEntry<'tools'>;

/** Work entries that are ready to publish, in display order. */
export async function getPublishedWork(): Promise<WorkEntry[]> {
  const entries = await getCollection('work', ({ data }) => !data.draft);
  return entries.sort((a, b) => a.data.order - b.data.order);
}

/** Roles, most recent first (by `order`). */
export async function getExperience(): Promise<ExperienceEntry[]> {
  const entries = await getCollection('experience');
  return entries.sort((a, b) => a.data.order - b.data.order);
}

/** The most recently updated /now entry. */
export async function getLatestNow(): Promise<NowEntry | undefined> {
  const entries = await getCollection('now');
  return entries.sort((a, b) => b.data.updated.getTime() - a.data.updated.getTime())[0];
}

/** Tool categories for /now, in display order. */
export async function getTools(): Promise<ToolsEntry[]> {
  const entries = await getCollection('tools');
  return entries.sort((a, b) => a.data.order - b.data.order);
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2024-10" -> "Oct 2024" */
export function formatMonth(yyyyMm: string): string {
  const [year, month] = yyyyMm.split('-');
  const index = Number(month) - 1;
  return `${MONTHS[index] ?? month} ${year}`;
}

/** { start: "2024-10" } -> "Oct 2024 – Present" */
export function formatRange(start: string, end?: string): string {
  return `${formatMonth(start)} – ${end ? formatMonth(end) : 'Present'}`;
}

/** { start: "2020", end: "2024" } -> "2020–2024" (already-formatted years) */
export function formatPeriod(period: { start: string; end?: string }): string {
  return `${period.start}–${period.end ?? 'Present'}`;
}

/** Long date for /now: "September 4, 2026" */
export function formatLongDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
