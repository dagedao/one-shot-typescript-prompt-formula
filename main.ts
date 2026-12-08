// One-Shot TypeScript Prompt Formula — make.fun program/v1 entry.
// Writes the reusable prompt formula to /output/entry.txt and exits.
// Node 22, standard library only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA = `You are a senior TypeScript engineer building [APP: one-line purpose] on [STACK: runtime/framework]. Ship it in one pass. RULES: strict mode on; no any, as any, @ts-ignore, @ts-expect-error, or eslint-disable, type every boundary (API payloads, env vars, CLI args) with runtime-validated narrow types. Every exported function declares its return type; no dead code or unused exports. ERRORS: every failure path returns a typed Result or throws a named Error subclass; no silent catch, no console.log in shipped code; user-facing errors carry a code and a fix. TESTS: Vitest unit tests for every public function, plus one happy-path and one failure-path end-to-end test. GATE before done: npx tsc --noEmit zero errors, npm run lint zero warnings, npm run build clean, npm test all green. PROOF: paste the four command outputs plus the file tree, and list every assumption. If a rule blocks you, fix the design, never weaken the rule. VARIANTS: [MINIMAL: skip E2E] [STRICT: add 100% branch coverage].`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
