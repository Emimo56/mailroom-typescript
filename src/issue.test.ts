import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { Issue } from "./issue.js";

const issue01Text = readFileSync("issues/issue-01.md", "utf-8");

test("issue-01 has exactly one link", () => {
  const issue = new Issue(issue01Text);
  assert.deepEqual(issue.links, ["https://kettlebird.example/steep-club"]);
});

test("personalize puts the name where {{first_name}} was, and leaves {{unsubscribe_url}} alone", () => {
  const issue = new Issue(issue01Text);
  const personalized = issue.personalize("Fatima");
  assert.ok(personalized.includes("Hi Fatima,"));
  assert.ok(!personalized.includes("{{first_name}}"));
  assert.ok(personalized.includes("{{unsubscribe_url}}"));
});
