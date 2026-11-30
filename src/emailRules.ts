export function checkSubject(issueText: string): string[] {
  const match = issueText.match(/^Subject: ?(.*)$/m);
  if (!match) return ["missing"];

  const subject = match[1].trim();
  if (subject === "") return ["empty"];
  if (subject.length > 50) return ["too long"];
  return [];
}

export function checkPreview(issueText: string): string[] {
  const match = issueText.match(/^Preview: ?(.*)$/m);
  if (!match) return ["missing"];

  const preview = match[1].trim();
  if (preview === "") return ["empty"];
  if (preview.length > 90) return ["too long"];
  return [];
}

export function checkGreeting(issueText: string): string[] {
  if (!issueText.includes("{{first_name}}")) return ["missing"];
  return [];
}

export function checkLinks(issueText: string): string[] {
  const links = issueText.match(/\[[^\]]+\]\(https?:\/\/[^)]+\)/g) ?? [];
  if (links.length === 0) return ["missing"];
  if (links.length > 1) return ["too many"];
  return [];
}

export function checkFooter(issueText: string): string[] {
  const hasOpening = /^You're getting this because/m.test(issueText);
  const hasUnsubscribe = issueText.includes("Unsubscribe: {{unsubscribe_url}}");
  if (!hasOpening || !hasUnsubscribe) return ["missing"];
  return [];
}

export function checkIssue(issueText: string): string[] {
  const checks = [checkSubject, checkPreview, checkGreeting, checkLinks, checkFooter];
  return checks.flatMap((check) => check(issueText));
}
