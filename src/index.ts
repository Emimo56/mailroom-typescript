import { readFile } from "node:fs/promises";
import {
  countSubscribers,
  countByGroup,
  countRecentSubscribers,
  countRecentByGroup,
  parseSubscriber,
} from "./subscribers.js";
import { nextSendDate } from "./schedule.js";
import { checkIssue } from "./emailRules.js";
import { Issue } from "./issue.js";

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
    const problems = checkIssue(new Issue(text));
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

  if (command === "import") {
    const filePath = args[1];
    const text = await readFile(filePath, "utf-8");
    const rows = text.trim().split("\n").slice(1);

    for (const line of rows) {
      const row = line.split(",");
      const [firstName, lastName] = row;
      try {
        parseSubscriber(row);
        console.log(`${firstName} ${lastName}: accepted`);
      } catch (error) {
        const reason = error instanceof Error ? error.message : String(error);
        console.log(`${firstName} ${lastName}: rejected (${reason})`);
      }
    }
    return;
  }

  console.log("Usage: mailroom subscribers | mailroom subscribers --since-days N | mailroom next-send | mailroom check <issue file> | mailroom import <csv file>");
}

main();
