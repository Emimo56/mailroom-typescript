import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { countSubscribers, countByGroup, countRecentSubscribers, countRecentByGroup } from "./subscribers.js";
import { nextSendDate } from "./schedule.js";

assert.equal(await countSubscribers(), 24, "expected 24 subscribers total");

const byGroup = await countByGroup();
assert.equal(byGroup["tea-curious"], 8, "expected 8 tea-curious subscribers");
assert.equal(byGroup["gift-buyers"], 8, "expected 8 gift-buyers subscribers");
assert.equal(byGroup["daily-drinkers"], 8, "expected 8 daily-drinkers subscribers");

const subscribersText = await readFile("data/subscribers.csv", "utf-8");
assert.equal(
  await countRecentSubscribers(subscribersText, "2026-11-20", "30"),
  7,
  "expected 7 subscribers joined in the last 30 days"
);

assert.equal(nextSendDate("2026-11-20"), "2026-12-07", "expected first Monday of next month");
assert.equal(nextSendDate("2026-12-07"), "2027-01-04", "expected first Monday of next month");

const recentByGroup = await countRecentByGroup(subscribersText, "2026-11-20", "30");
const recentTotal = Object.values(recentByGroup).reduce((sum, n) => sum + n, 0);
assert.equal(recentTotal, 7, "expected recent by-group counts to add up to 7");

console.log("All checks passed.");
