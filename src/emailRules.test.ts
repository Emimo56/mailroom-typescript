import { test } from "node:test";
import assert from "node:assert/strict";
import { checkSubject } from "./emailRules.js";

test("a short subject has no problems", () => {
  assert.deepEqual(checkSubject("Subject: The Steep Club opens Monday"), []);
});

test("a subject of exactly 50 characters has no problems", () => {
  assert.deepEqual(
    checkSubject("Subject: Your Steep Club box ships on Monday with new teas."),
    [],
  );
});

test("a subject of 51 characters is too long", () => {
  assert.deepEqual(
    checkSubject("Subject: Your Steep Club box ships on Monday with fresh teas"),
    ["too long"],
  );
});

test("an empty subject is empty", () => {
  assert.deepEqual(checkSubject("Subject: "), ["empty"]);
});

test("a subject of only spaces is empty", () => {
  assert.deepEqual(checkSubject("Subject:    "), ["empty"]);
});

test("no Subject line at all is missing", () => {
  assert.deepEqual(checkSubject("Preview: Your monthly tea box"), ["missing"]);
});
