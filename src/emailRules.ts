import { Issue } from "./issue.js";

export function checkSubject(issue: Issue): string[] {
  if (issue.subject === null) return ["missing"];
  if (issue.subject === "") return ["empty"];
  if (issue.subject.length > 50) return ["too long"];
  return [];
}

export function checkPreview(issue: Issue): string[] {
  if (issue.preview === null) return ["missing"];
  if (issue.preview === "") return ["empty"];
  if (issue.preview.length > 90) return ["too long"];
  return [];
}

export function checkGreeting(issue: Issue): string[] {
  if (!issue.body.includes("{{first_name}}")) return ["missing"];
  return [];
}

export function checkLinks(issue: Issue): string[] {
  if (issue.links.length === 0) return ["missing"];
  if (issue.links.length > 1) return ["too many"];
  return [];
}

export function checkFooter(issue: Issue): string[] {
  const hasOpening = /^You're getting this because/m.test(issue.body);
  const hasUnsubscribe = issue.body.includes("Unsubscribe: {{unsubscribe_url}}");
  if (!hasOpening || !hasUnsubscribe) return ["missing"];
  return [];
}

export function checkIssue(issue: Issue): string[] {
  const checks = [checkSubject, checkPreview, checkGreeting, checkLinks, checkFooter];
  return checks.flatMap((check) => check(issue));
}
