import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  parseJoinOnDate,
  countSubscribers,
  countByGroup,
  countRecentSubscribers,
  countRecentByGroup,
} from "./subscribers.js";

test("parses a valid date into a Date object", () => {
  const result = parseJoinOnDate("2026-10-15");
  assert.equal(result.toISOString(), "2026-10-15T00:00:00.000Z");
});

test("throws on an impossible day of month", () => {
  assert.throws(() => parseJoinOnDate("2026-02-30"), /Invalid date/);
});

test("throws on an impossible month", () => {
  assert.throws(() => parseJoinOnDate("2026-13-01"), /Invalid date/);
});

test("throws on the wrong format", () => {
  assert.throws(() => parseJoinOnDate("10/15/2026"), /Invalid date format/);
});

test("counts all subscribers in the file", async () => {
  assert.equal(await countSubscribers(), 24);
});

test("counts subscribers per group", async () => {
  const byGroup = await countByGroup();
  assert.equal(byGroup["tea-curious"], 8);
  assert.equal(byGroup["gift-buyers"], 8);
  assert.equal(byGroup["daily-drinkers"], 8);
});

test("counts subscribers who joined within the given window", async () => {
  const subscribersText = await readFile("data/subscribers.csv", "utf-8");
  assert.equal(await countRecentSubscribers(subscribersText, "2026-11-20", "30"), 7);
});

test("splits recent subscribers by group", async () => {
  const subscribersText = await readFile("data/subscribers.csv", "utf-8");
  const recentByGroup = await countRecentByGroup(subscribersText, "2026-11-20", "30");
  const recentTotal = Object.values(recentByGroup).reduce((sum, n) => sum + n, 0);
  assert.equal(recentTotal, 7);
});

test("countRecentSubscribers with a non-date run date", async () => {
  const subscribersText = await readFile("data/subscribers.csv", "utf-8");
  console.log(await countRecentSubscribers(subscribersText, "not-a-date", "30"));
});
