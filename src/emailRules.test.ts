import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { Issue } from "./issue.js";
import {
  checkSubject,
  checkPreview,
  checkGreeting,
  checkLinks,
  checkFooter,
  checkIssue,
} from "./emailRules.js";

test("a short subject has no problems", () => {
  assert.deepEqual(checkSubject(new Issue("Subject: The Steep Club opens Monday")), []);
});

test("a subject of exactly 50 characters has no problems", () => {
  assert.deepEqual(
    checkSubject(new Issue("Subject: Your Steep Club box ships on Monday with new teas.")),
    [],
  );
});

test("a subject of 51 characters is too long", () => {
  assert.deepEqual(
    checkSubject(new Issue("Subject: Your Steep Club box ships on Monday with fresh teas")),
    ["too long"],
  );
});

test("an empty subject is empty", () => {
  assert.deepEqual(checkSubject(new Issue("Subject: ")), ["empty"]);
});

test("a subject of only spaces is empty", () => {
  assert.deepEqual(checkSubject(new Issue("Subject:    ")), ["empty"]);
});

test("no Subject line at all is missing", () => {
  assert.deepEqual(checkSubject(new Issue("Preview: Your monthly tea box")), ["missing"]);
});

const issue01Text = readFileSync("issues/issue-01.md", "utf-8");

test("issue-01 has no preview problems", () => {
  assert.deepEqual(checkPreview(new Issue(issue01Text)), []);
});

test("issue-01 has no greeting problems", () => {
  assert.deepEqual(checkGreeting(new Issue(issue01Text)), []);
});

test("issue-01 has no link problems", () => {
  assert.deepEqual(checkLinks(new Issue(issue01Text)), []);
});

test("issue-01 has no footer problems", () => {
  assert.deepEqual(checkFooter(new Issue(issue01Text)), []);
});

test("a preview of 91 characters is too long", () => {
  const longPreview = "P".repeat(91);
  const text = issue01Text.replace(/^Preview: .*$/m, `Preview: ${longPreview}`);
  assert.deepEqual(checkPreview(new Issue(text)), ["too long"]);
});

test("no {{first_name}} in the body is missing", () => {
  const text = issue01Text.replace("{{first_name}}", "there");
  assert.deepEqual(checkGreeting(new Issue(text)), ["missing"]);
});

test("two links is too many", () => {
  const text = issue01Text.replace(
    "[Join The Steep Club](https://kettlebird.example/steep-club)",
    "[Join The Steep Club](https://kettlebird.example/steep-club)\n\n[Shop teas](https://kettlebird.example/shop)",
  );
  assert.deepEqual(checkLinks(new Issue(text)), ["too many"]);
});

test("an http:// link still counts as a link", () => {
  const text = issue01Text.replace(
    "https://kettlebird.example/steep-club",
    "http://kettlebird.example/steep-club",
  );
  assert.deepEqual(checkLinks(new Issue(text)), []);
});

test("no footer and no greeting is two problems", () => {
  const text = issue01Text
    .replace("Hi {{first_name}},\n\n", "")
    .replace(
      "\n\nYou're getting this because you joined the Kettlebird Tea waitlist.\nKettlebird Tea, {{company_address}} · Unsubscribe: {{unsubscribe_url}}",
      "",
    );
  assert.equal(checkIssue(new Issue(text)).length, 2);
});
