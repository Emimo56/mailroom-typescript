export class Issue {
  subject: string | null;
  preview: string | null;
  body: string;
  links: string[];

  constructor(rawText: string) {
    const subjectMatch = /^Subject: ?(.*)$/m.exec(rawText);
    this.subject = subjectMatch ? subjectMatch[1].trim() : null;

    const previewMatch = /^Preview: ?(.*)$/m.exec(rawText);
    this.preview = previewMatch ? previewMatch[1].trim() : null;

    const afterPreview = rawText.split(/^Preview: ?.*$/m)[1] ?? rawText;
    this.body = afterPreview.trim();

    this.links = [...this.body.matchAll(/\[[^\]]+\]\((https?:\/\/[^)]+)\)/g)].map(
      (match) => match[1],
    );
  }

  personalize(firstName: string): string {
    return this.body.replaceAll("{{first_name}}", firstName);
  }
}
