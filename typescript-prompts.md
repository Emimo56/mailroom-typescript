# TypeScript Prompts — Mailroom Lab

The Mailroom Lab (`Mailroom Lab.md`) is written for Python (uv, pytest, mailroom.py).
This project does it in TypeScript instead. For every step, this file logs:

- the TypeScript-equivalent of the step's "write your own prompt"
- the TypeScript-equivalent of the step's "Check" (fresh-session) prompt

## Step 0 — The base

### Prompt used
```
Set up a TypeScript project called Mailroom in this folder, with npm.
Write AGENTS.md with these rules, and a CLAUDE.md that only imports it:
- Mailroom is a command-line tool for one newsletter: Kettlebird Tea's Steep Club. It reads the subscribers, checks an issue, and sends it to a practice mail server.
- Use npm for everything.
- Never use a real person's email address. Use @example.com, and @resend.dev for practice sends.
- Commit and push after every step.
Add a section called How I learn:
- I am new to TypeScript. I have not completed anything from https://agentfactory.panaversity.org/building-ai-workers/programming-fundamentals/ related to TypeScript, and I update this number as I learn.
- Write only with what I have learned. If something new would really help, stop and tell me its name in one line. I decide.
- When the code uses something new, show me that piece first and ask me to predict what it does. Stay quiet while I guess. Then run it, and explain a line only when I ask.
Then start git, and push to a new public GitHub repository called mailroom-typescript.
```

### Check prompt
```
Check my base project. Don't change any files.
1. Without opening any file, list the rules you follow here and name the file they came from.
2. Run node --version, npx tsc --version, git log --oneline, and git remote -v.
3. Run gh repo view --json url,visibility.
Give me a short table: Test | Pass or Fail | What you found.
Then ask me two quick questions, one at a time, about why the rules live in a file, and why we push from the first step.
```

## Step 1 — Count your subscribers

### Prompt used
```
Mailroom's first job: count the subscribers in data/subscribers.csv.
First write my expected answers as assert lines in checks.ts that call my
functions, and show me them failing: 24 in total, and 8 in each of the three
groups.
Then write subscribers.ts so that node dist/index.js subscribers prints the
total and one line per group, and the checks pass.
```

### Check prompt
```
Test my subscriber count. Don't change any project files.
1. Run npx tsc && node dist/checks.js, and node dist/index.js subscribers.
2. Count the rows and the groups in data/subscribers.csv yourself with a
   command, without Mailroom's code. Do the numbers agree?
3. Make a copy with only 6 rows, outside the project, and run the count on it.
   Does it say 6?
Give me a short table: Test | Pass or Fail | What you found.
Then ask me two quick questions, one at a time, about why I wrote the expected
numbers before the code.
```

## Step 2 — Who is new, and when do we send?

### Prompt used
```
Add dates. Checks first:
- with the run date 2026-11-20, 7 subscribers joined in the last 30 days. Someone who joined on 2026-10-21 counts.
- the next send is the first Monday of the next month: 2026-12-07 for the run date 2026-11-20, and 2027-01-04 for 2026-12-07.
Add the commands subscribers --since-days 30 and next-send, both with an optional --run-date. Only the command line may read today's date.
Add to AGENTS.md: never read today's date inside the logic. Pass the run date in.
```

### Check prompt
```
Test the dates in Mailroom. Don't change any files.
1. Run npx tsc && node dist/checks.js.
2. Work out the first Monday of the next month for the run dates 2026-11-20,
   2026-12-07 and 2026-12-31 with JavaScript's Date, without Mailroom's code,
   and compare.
3. Count who joined from 2026-10-21 to 2026-11-20 with a command, and compare
   with node dist/index.js subscribers --since-days 30 --run-date 2026-11-20.
4. Find every place that reads today's date.
Give me a short table: Test | Pass or Fail | What you found.
Then ask me two quick questions, one at a time, about why the run date is
passed in.
```

## Step 3 — Is this subject line OK?

### Prompt used
```
Tests first for check_subject(issue_text), which returns a list of problems, empty when the subject is fine. My cases:
- "The Steep Club opens Monday": no problems
- "Your Steep Club box ships on Monday with new teas." (50 characters): no problems
- "Your Steep Club box ships on Monday with fresh teas" (51 characters): one problem, too long
- an empty subject: one problem, empty
- a subject of only spaces: one problem, empty
- no Subject line at all: one problem, missing
Show the tests failing first. Then make them pass, and never change my answers. If you think one is wrong, stop and tell me.
Add to AGENTS.md: I decide the test cases and their answers. Never change an expected answer to make a test pass.
```

### Check prompt
```
Test my subject-line tests. Don't change any project files.
1. Run npm test.
2. Run git log -p -- src/emailRules.test.ts. Did any expected answer change
   after checkSubject was written?
3. In a temporary copy, make checkSubject always return [], run npm test
   there, and count the failures.
Give me a short table: Test | Pass or Fail | What you found.
Then ask me two quick questions, one at a time, about who owns the expected
answers, and what green does not prove.
```

## Step 4 — The rest of the rules

### Prompt used
```
Tests first for checkPreview, checkGreeting, checkLinks and checkFooter, each
like checkSubject: an issueText in, a list of problems out. My cases:
- issues/issue-01.md: no problems from any of them
- a preview of 91 characters: one problem
- no {{first_name}} in the body: one problem
- two links: one problem. A link starting http:// still counts as a link
- no footer, and no greeting: two problems
Then write checkIssue(issueText), which runs all five checks and returns every
problem. Add node dist/index.js check <issue file>, which prints every problem
on its own line and exits 1, or prints OK and exits 0.
```

### Check prompt
```
Test the issue checks. Don't change any project files.
1. Run npm test, and node dist/index.js check issues/issue-01.md.
2. Make three temporary broken copies outside the project: a 91-character
   preview, two links, no footer. Does the check find exactly the right
   problem in each?
Give me a short table: Test | Pass or Fail | What you found.
Then ask me two quick questions, one at a time, about what the check assumed
that the rules file does not say.
```

## Step 5 — How long is an emoji?

### Prompt used
```
How long is the subject "👍🏽 Thanks for joining"? Give your answer, then prove
it in Node with console.log(str.length), and tell me the two other ways our
check could count it (Array.from(str).length, and a grapheme-aware count with
Intl.Segmenter). Don't change checkSubject yet.
```

### Then (after deciding)
```
Count subject and preview length as what JavaScript's .length counts. Add a
test in emailRules.test.ts with this emoji that proves it, and add the
decision to AGENTS.md.
```

### Check prompt
```
Check the emoji decision. Don't change any files.
1. Read AGENTS.md: what does a character mean in this project?
2. Run npm test. Is there a test with an emoji that proves the code follows
   that decision?
Give me a short table: Test | Pass or Fail | What you found.
Then ask me two quick questions, one at a time, about why the emoji question
was mine to decide.
```

## Step 6 — One file per job (already true here)

The project's src/ is already split one module per job (subscribers.ts,
schedule.ts, emailRules.ts, types.ts, index.ts), unlike Python's mailroom.py
which starts as one file. This step is a verification, not a code move.

### Prompt used
```
Don't change any files. List every exported function in src/subscribers.ts,
src/schedule.ts, and src/emailRules.ts, and say in one line what job each
module has. Then search for console.log outside src/index.ts and tell me if
any exists.
Add to AGENTS.md: one module per job. Only index.ts prints.
```

### Check prompt
```
Check the module structure. Don't change any files.
1. Run npm test and npm run build.
2. List every exported function in src/subscribers.ts, src/schedule.ts, and
   src/emailRules.ts, and say in one line what job each module has, without
   me telling you.
3. Search the whole src/ folder for console.log outside src/index.ts.
Give me a short table: Test | Pass or Fail | What you found.
Then ask me two quick questions, one at a time, about why a file becomes a
module just by having an import or export, and why only index.ts prints.
```

## Step 7 — A date that was really text

tsconfig.json already has "strict": true, the TypeScript equivalent of
"pyright must be clean" — already a rule here. The teaching point is that
tsc catches a type mistake at compile time, before the program even runs,
unlike Python where pyright is a separate, optional step.

### Break it — paste exactly
```
Add a line in src/index.ts (or a scratch file) that calls the "since days"
function in src/subscribers.ts with the run date as the string "2026-11-20"
instead of a Date. Don't fix anything. Run npx tsc and show me exactly what
it prints.
```

### Then
```
Fix the call, not the function's type. Confirm every exported function in
src/ has an explicit parameter and return type (no implicit any), and that
npx tsc reports zero errors.
Add to AGENTS.md: every function has explicit types, and tsc --strict must
be clean.
```

### Check prompt
```
Check the types. Don't change any files.
1. Run npx tsc and npm test.
2. Search src/ for any function missing a parameter or return type, and any
   use of `any`.
Give me a short table: Test | Pass or Fail | What you found.
Then ask me two quick questions, one at a time, about what a type checker
catches and what it cannot.
```

## Step 8 — A subscriber is a thing

### Prompt used
```
Rows and issue text are passed around raw. Make Subscriber a class (not just an
object literal), and Issue a class with its subject, preview, body, links, and
personalize(firstName). Use them everywhere. Tests first:
- issues/issue-01.md has one link, https://kettlebird.example/steep-club
- personalize("Ayesha") puts Ayesha where {{first_name}} was, and leaves
  {{unsubscribe_url}} as it is
Every function keeps explicit parameter and return types, tsc --strict clean.
Add to AGENTS.md: pass Subscriber and Issue objects around, never raw rows or
raw text.
```

### Check prompt
```
Check the classes. Don't change any files.
1. Run npm test and npx tsc.
2. Search for row.split(",")[...] style access outside the code that reads
   the CSV (src/subscribers.ts).
3. In a scratch script, construct one Subscriber and one Issue from the
   files, log both with console.log, and call personalize("Fatima").
Give me a short table: Test | Pass or Fail | What you found.
Then ask me two quick questions, one at a time, about what a class gives us
that a plain object does not.
```
