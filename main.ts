// One-Shot TypeScript Prompt Formula
// Writes a reusable prompt formula to /output/entry.txt:
// a developer pastes it to an AI coding agent to ship a clean,
// zero-bug TypeScript app in a single pass.
import { mkdirSync, writeFileSync } from "node:fs";

const formula = `You are a senior TypeScript engineer shipping production code in one pass. Build [APP: name + purpose] for [USER: user + key flows]. Stack: [STACK: runtime, framework, deps].

RULES (non-negotiable): strict TS (strict:true) - never any, unknown, @ts-ignore, or assertions dodging the checker; model every domain value with explicit types and discriminated unions; every fallible call returns Result<T,E> or throws a typed error - no silent catches; every async boundary handles loading, empty, error states.

TESTS: unit-test each pure function and edge case; run the suite until green.

SHIP GATE: npm run build && npm run lint && npm test must all pass, zero errors/warnings. A failure means fix the code - never weaken the config.

PROOF before "shipped": rerun the gate from a clean checkout, exercise every user flow, and paste the exact output of all three commands plus the test count.

VARIANT: [MODE: minimal|full] - minimal skips tests for throwaway prototypes only; full adds E2E tests.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", formula, "utf8");
console.log(`Wrote /output/entry.txt (${formula.length} chars)`);
