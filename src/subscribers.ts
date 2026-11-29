import { readFile } from "node:fs/promises";

const SUBSCRIBERS_PATH = "data/subscribers.csv";

export function parseJoinOnDate(dateStr: string): Date {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
  if (!match) {
    throw new Error(`Invalid date format: "${dateStr}"`);
  }
  const [, yearStr, monthStr, dayStr] = match;
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);

  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    throw new Error(`Invalid date: "${dateStr}"`);
  }
  return date;
}

async function readSubscriberRows(): Promise<string[]> {
  const raw = await readFile(SUBSCRIBERS_PATH, "utf-8");
  const lines = raw.trim().split("\n");
  return lines.slice(1);
}

export async function countSubscribers(): Promise<number> {
  const rows = await readSubscriberRows();
  return rows.length;
}

export async function countByGroup(): Promise<Record<string, number>> {
  const rows = await readSubscriberRows();
  const counts: Record<string, number> = {};
  for (const row of rows) {
    const group = row.split(",")[3];
    counts[group] = (counts[group] ?? 0) + 1;
  }
  return counts;
}

export async function countRecentByGroup(
  text: string,
  runDate: string,
  sinceDays: string
): Promise<Record<string, number>> {
  const days = Number(sinceDays);
  const cutoff = parseJoinOnDate(runDate);
  cutoff.setUTCDate(cutoff.getUTCDate() - days);

  const rows = text.trim().split("\n").slice(1);
  const counts: Record<string, number> = {};
  for (const row of rows) {
    const fields = row.split(",");
    const group = fields[3];
    const joinedOn = parseJoinOnDate(fields[4]);
    if (joinedOn >= cutoff) {
      counts[group] = (counts[group] ?? 0) + 1;
    }
  }
  return counts;
}

export async function countRecentSubscribers(
  text: string,
  runDate: string,
  sinceDays: string
): Promise<number> {
  const days = Number(sinceDays);
  const cutoff = parseJoinOnDate(runDate);
  cutoff.setUTCDate(cutoff.getUTCDate() - days);

  const rows = text.trim().split("\n").slice(1);
  let count = 0;
  for (const row of rows) {
    const joinedOn = parseJoinOnDate(row.split(",")[4]);
    if (joinedOn >= cutoff) {
      count++;
    }
  }
  return count;
}
