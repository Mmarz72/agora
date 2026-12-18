import { discussions, type Discussion } from './discussions';

const toDate = (s: string) => new Date(`${s}T12:00:00`);

// "Today" is the day the site was built. The site is rebuilt on every change,
// and should also be rebuilt weekly so the next discussion stays current.
const today = new Date();
today.setHours(0, 0, 0, 0);

const dated = discussions
  .filter((d) => d.date)
  .sort((a, b) => a.date!.localeCompare(b.date!));
const undated = discussions.filter((d) => !d.date);

/** Dated discussions still to come, soonest first, then the ones without a date yet. */
export const upcoming: Discussion[] = [...dated.filter((d) => toDate(d.date!) >= today), ...undated];
export const past: Discussion[] = dated.filter((d) => toDate(d.date!) < today).reverse();
export const next: Discussion | undefined = upcoming[0];

export function formatDate(s: string, opts: Intl.DateTimeFormatOptions = { month: 'long', day: 'numeric' }) {
  return toDate(s).toLocaleDateString('en-US', opts);
}

/** Past discussions grouped by semester, newest semester first. */
export function archiveBySemester() {
  const groups = new Map<string, Discussion[]>();
  for (const d of past) {
    const key = d.semester ?? 'Earlier';
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(d);
  }
  return [...groups.entries()];
}
