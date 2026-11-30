import { readFile } from "node:fs/promises";
import {
  countSubscribers,
  countByGroup,
  countRecentSubscribers,
  countRecentByGroup,
} from "./subscribers.js";
import { nextSendDate } from "./schedule.js";
import { checkIssue } from "./emailRules.js";

function parseFlag(args: string[], flag: string): string | undefined {
  const index = args.indexOf(flag);
  if (index === -1) return undefined;
  return args[index + 1];
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const command = args[0];
  const today = new Date().toISOString().slice(0, 10);
  const runDate = parseFlag(args, "--run-date") ?? today;

  if (command === "subscribers") {
    const sinceDays = parseFlag(args, "--since-days");
    const text = await readFile("data/subscribers.csv", "utf-8");

    if (sinceDays !== undefined) {
      const total = await countRecentSubscribers(text, runDate, sinceDays);
      const byGroup = await countRecentByGroup(text, runDate, sinceDays);
      console.log(`Total subscribers: ${total}`);
      for (const [group, count] of Object.entries(byGroup)) {
        console.log(`${group}: ${count}`);
      }
      return;
    }

    const total = await countSubscribers();
    const byGroup = await countByGroup();
    console.log(`Total subscribers: ${total}`);
    for (const [group, count] of Object.entries(byGroup)) {
      console.log(`${group}: ${count}`);
    }
    return;
  }

  if (command === "next-send") {
    console.log(nextSendDate(runDate));
    return;
  }

  if (command === "check") {
    const filePath = args[1];
    const text = await readFile(filePath, "utf-8");
    const problems = checkIssue(text);
    if (problems.length === 0) {
      console.log("OK");
      return;
    }
    for (const problem of problems) {
      console.log(problem);
    }
    process.exitCode = 1;
    return;
  }

  console.log("Usage: mailroom subscribers | mailroom subscribers --since-days N | mailroom next-send | mailroom check <issue file>");
}

main();
