export function checkSubject(issueText: string): string[] {
  const match = issueText.match(/^Subject: ?(.*)$/m);
  if (!match) return ["missing"];

  const subject = match[1].trim();
  if (subject === "") return ["empty"];
  if (subject.length > 50) return ["too long"];
  return [];
}
