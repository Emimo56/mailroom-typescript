export function nextSendDate(runDate: string): string {
  const run = new Date(runDate);
  const next = new Date(Date.UTC(run.getUTCFullYear(), run.getUTCMonth() + 1, 1));
  const offset = (1 - next.getUTCDay() + 7) % 7;
  next.setUTCDate(next.getUTCDate() + offset);
  return next.toISOString().slice(0, 10);
}
