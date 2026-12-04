import { readFile } from "node:fs/promises";
import { Subscriber } from "./subscriber.js";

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

const GROUPS = ["tea-curious", "gift-buyers", "daily-drinkers"];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function parseSubscriber(row: string[]): Subscriber {
  const [firstName, lastName, email, group, joinedOnStr, consent] = row;

  if (!EMAIL_PATTERN.test(email)) {
    throw new Error(`Invalid email: "${email}"`);
  }
  if (!GROUPS.includes(group)) {
    throw new Error(`Invalid group: "${group}"`);
  }
  const joinedOn = parseJoinOnDate(joinedOnStr);
  if (consent.trim() === "") {
    throw new Error(`Invalid consent: must not be empty`);
  }

  return new Subscriber(firstName, lastName, email, group, joinedOn, consent);
}

export function parseSubscribers(text: string): Subscriber[] {
  const rows = text.trim().split("\n").slice(1);
  return rows.map((row) => {
    const [firstName, lastName, email, group, joinedOn, consent] = row.split(",");
    return new Subscriber(firstName, lastName, email, group, parseJoinOnDate(joinedOn), consent);
  });
}

async function readSubscribers(): Promise<Subscriber[]> {
  const raw = await readFile(SUBSCRIBERS_PATH, "utf-8");
  return parseSubscribers(raw);
}

export async function countSubscribers(): Promise<number> {
  const subscribers = await readSubscribers();
  return subscribers.length;
}

export async function countByGroup(): Promise<Record<string, number>> {
  const subscribers = await readSubscribers();
  const counts: Record<string, number> = {};
  for (const subscriber of subscribers) {
    counts[subscriber.group] = (counts[subscriber.group] ?? 0) + 1;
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

  const subscribers = parseSubscribers(text);
  const counts: Record<string, number> = {};
  for (const subscriber of subscribers) {
    if (subscriber.joinedOn >= cutoff) {
      counts[subscriber.group] = (counts[subscriber.group] ?? 0) + 1;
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

  const subscribers = parseSubscribers(text);
  return subscribers.filter((subscriber) => subscriber.joinedOn >= cutoff).length;
}
