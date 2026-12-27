// Daily sponsor-growth hand-in — make.fun bounty-entrants-daily-20261226-0800.
//
// The house grades exactly one artifact: /output/BOUNTY.json. This program
// reads the repository's BOUNTY.json, checks every named bounty address,
// folds spelling variants into a single identity per bounty, refuses anything
// ambiguous or duplicated, and only then writes the validated list into the
// output directory. Node 22, standard library only; no network access; the
// same input always produces the same output.
//
// Grader contract: the repository mounts read-only at /bot and results are
// collected from /output. Outside the grader, stand in for those mounts with:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const REPO_MOUNT = resolve(process.env.MAKEFUN_BOT_DIR ?? "/bot");
const RESULT_MOUNT = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
const DOC_OVERRIDE = process.env.BOUNTY_FILE;

// A bounty address may be a full make.fun page URL (optional www.) or the
// bare slug the house also accepts.
const URL_FORM: RegExp = /^https:\/\/(www\.)?make\.fun\/bounty\//;
const SLUG_FORM: RegExp = /^[a-z0-9](?:[a-z0-9-]{0,98}[a-z0-9])$/;

// Spelling noise that changes nothing about which bounty page is meant:
// tracking queries, URL fragments, and a trailing slash. All fold away.
const SPELLING: RegExp = /[?#].*$|\/$/;

function refuse(detail: string): never {
  console.error(`BOUNTY.json refused: ${detail}`);
  process.exit(1);
}

function locateDoc(): string {
  if (DOC_OVERRIDE && isAbsolute(DOC_OVERRIDE)) return resolve(DOC_OVERRIDE);
  return join(REPO_MOUNT, "BOUNTY.json");
}

function parseDoc(): Record<string, unknown> {
  const where = locateDoc();
  let raw: string;
  try {
    raw = readFileSync(where, "utf8");
  } catch (err) {
    refuse(`cannot open ${where} (${(err as Error).code ?? "unreadable"})`);
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return parsed as Record<string, unknown>;
    }
    refuse("the top level must be one JSON object");
  } catch (err) {
    // Syntax errors surface as "(line N column M)" or "at position N"; pass
    // the locator through so a refused hand-in names its own mistake.
    const text = (err as Error).message;
    const lineCol = /\(line (\d+) column (\d+)\)/.exec(text);
    const offset = /at position (\d+)/.exec(text);
    refuse(
      lineCol
        ? `broken JSON at ${where}: line ${lineCol[1]} column ${lineCol[2]}`
        : offset
          ? `broken JSON at ${where}: offset ${offset[1]}`
          : `broken JSON at ${where}: ${text}`,
    );
  }
}

const doc = parseDoc();

// One key or the other, never both: a "bounties" array or the single-bounty
// "url" shorthand.
const asList: unknown[] | null = Array.isArray(doc.bounties)
  ? (doc.bounties as unknown[])
  : null;
const asSingle: string[] | null =
  typeof doc.url === "string" && doc.url.length > 0 ? [doc.url] : null;
if (asList && asSingle) refuse('use "bounties" or "url", not both keys');
const named = asList ?? asSingle;
if (!named) refuse('need a "bounties" array or a "url" string');
if (named.length < 1 || named.length > 100) {
  refuse(`expect 1..100 named bounties, found ${named.length}`);
}

const keep: string[] = [];
const identities = new Set<string>();
for (const entry of named) {
  if (typeof entry !== "string" || entry.length === 0 || entry.length > 2048) {
    refuse("every name must be a string of 1..2048 characters");
  }
  if (!URL_FORM.test(entry) && !SLUG_FORM.test(entry)) {
    refuse(`not a make.fun bounty address or slug: ${entry.slice(0, 60)}`);
  }
  // URL vs bare slug vs tracked/trailing-slash spelling all resolve to one
  // bounty, so compare identities on the bare slug.
  const identity = entry.replace(URL_FORM, "").replace(SPELLING, "");
  if (identities.has(identity)) refuse(`same bounty named twice: ${entry}`);
  identities.add(identity);
  keep.push(entry);
}

mkdirSync(RESULT_MOUNT, { recursive: true });
const result = join(RESULT_MOUNT, "BOUNTY.json");
writeFileSync(result, `${JSON.stringify({ bounties: keep }, null, 2)}\n`);
console.log(`accepted ${keep.length} distinct bounty name(s) -> ${result}`);
