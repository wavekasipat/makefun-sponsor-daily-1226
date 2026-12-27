// Hand-in program for make.fun's bounty-entrants-daily-20261226-0800
// ("Bring the most people to the bounties you make on make.fun").
//
// The grader mounts this repository read-only at /bot and collects whatever
// the program writes into /output. The daily's gate reads exactly one
// artifact: /output/BOUNTY.json. This program loads BOUNTY.json from the bot
// directory, validates it, and writes the validated hand-in into the output
// directory. Node 22, standard library only; no network; deterministic.
//
// Outside the grader:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const BOT_DIR: string = resolve(process.env.MAKEFUN_BOT_DIR ?? "/bot");
const OUT_DIR: string = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");

// A counted bounty is a make.fun bounty page URL; a bare slug is accepted as
// shorthand by the house, so both forms validate here.
const PAGE: RegExp = /^https:\/\/(www\.)?make\.fun\/bounty\//;
const SLUG: RegExp = /^[a-z0-9](?:[a-z0-9-]{0,98}[a-z0-9])$/;

// Spelling differences that are not identity differences: tracking query
// strings and fragments (`<slug>?utm_source=x`), and a trailing slash on a
// URL (`…/bounty/<slug>/`). The house resolves all of these to the same
// bounty page as the bare slug, so the dedupe key strips them.
const TAIL: RegExp = /[?#].*$|\/$/;

function bail(why: string): never {
  console.error(`BOUNTY.json rejected: ${why}`);
  process.exit(1);
}

function loadDoc(): Record<string, unknown> {
  const path: string = isAbsolute(process.env.BOUNTY_FILE ?? "")
    ? resolve(process.env.BOUNTY_FILE as string)
    : join(BOT_DIR, "BOUNTY.json");
  let bytes: string;
  try {
    bytes = readFileSync(path, "utf8");
  } catch (err) {
    bail(`could not read ${path} (${(err as Error).code ?? "unreadable"})`);
  }
  try {
    const doc: unknown = JSON.parse(bytes);
    if (doc === null || typeof doc !== "object" || Array.isArray(doc)) {
      bail("top level must be a JSON object");
    }
    return doc as Record<string, unknown>;
  } catch (err) {
    // V8 reports syntax errors as "…(line N column M)" or "… at position N";
    // surface whichever landed so a rejected hand-in points at its own typo.
    const message: string = (err as Error).message;
    const at = /\(line (\d+) column (\d+)\)/.exec(message);
    const pos = /at position (\d+)/.exec(message);
    const where = at
      ? `line ${at[1]} column ${at[2]}`
      : pos
        ? `offset ${pos[1]} (${message.slice(0, message.indexOf(" at position "))})`
        : message;
    bail(`not valid JSON at ${path}: ${where}`);
  }
}

const doc = loadDoc();

// Either a "bounties" list or the single-bounty "url" shorthand, never both.
const list: unknown[] | null = Array.isArray(doc.bounties)
  ? (doc.bounties as unknown[])
  : null;
const single: string[] | null =
  typeof doc.url === "string" && doc.url.length > 0 ? [doc.url] : null;
if (list && single) bail('name "bounties" or "url", not both');
const named = list ?? single;
if (!named) bail('expected a "bounties" array or a "url" string');
if (named.length < 1 || named.length > 100) {
  bail(`must name between 1 and 100 bounties, got ${named.length}`);
}

const counted: string[] = [];
const seen: Set<string> = new Set();
for (const item of named) {
  if (typeof item !== "string" || item.length === 0 || item.length > 2048) {
    bail("every item must be a string of 1..2048 characters");
  }
  if (!PAGE.test(item) && !SLUG.test(item)) {
    bail(`item is neither a make.fun bounty address nor a slug: ${item.slice(0, 60)}`);
  }
  // The house counts a URL, its bare-slug shorthand, and any tracking-suffixed
  // or slash-trailed spelling as the same bounty, so dedupe on the bare slug.
  const key: string = item.replace(PAGE, "").replace(TAIL, "");
  if (seen.has(key)) bail(`duplicate bounty: ${item}`);
  seen.add(key);
  counted.push(item);
}

mkdirSync(OUT_DIR, { recursive: true });
const target = join(OUT_DIR, "BOUNTY.json");
writeFileSync(target, `${JSON.stringify({ bounties: counted }, null, 2)}\n`);
console.log(`handed in ${counted.length} distinct sponsored bounty(s) via ${target}`);
