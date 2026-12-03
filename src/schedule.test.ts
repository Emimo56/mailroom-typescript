import { test } from "node:test";
import assert from "node:assert/strict";
import { nextSendDate } from "./schedule.js";

test("picks the first Monday of next month", () => {
  assert.equal(nextSendDate("2026-11-20"), "2026-12-07");
  assert.equal(nextSendDate("2026-12-07"), "2027-01-04");
});

test("nextSendDate with a non-date string", () => {
  console.log(nextSendDate("not-a-date"));
});
