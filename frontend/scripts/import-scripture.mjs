#!/usr/bin/env node
/**
 * Repeatable import of the World English Bible (public domain) from the
 * eBible.org "verse per line" export (eng-web_vpl.txt).
 *
 *   npm run import:scripture -- path/to/eng-web_vpl.txt   (from frontend/)
 *
 * Outputs, relative to frontend/ (overwritten on every run, so re-running never duplicates data):
 *   src/data/bible/books.json        66 canonical books with chapter/verse structure
 *   src/data/scripture/<slug>.json   verse text per book: string[chapter][verse]
 *   src/data/scripture/index.ts      typed lazy loaders (server-only)
 *
 * Scripture text is preserved verbatim. Verses the WEB omits (empty lines,
 * e.g. Acts 8:37) are recorded as omitted so they cannot be selected.
 */
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

/** Canonical Protestant order: [source code, slug, display name, testament] */
const BOOKS = [
  ["GEN", "genesis", "Genesis", "old"],
  ["EXO", "exodus", "Exodus", "old"],
  ["LEV", "leviticus", "Leviticus", "old"],
  ["NUM", "numbers", "Numbers", "old"],
  ["DEU", "deuteronomy", "Deuteronomy", "old"],
  ["JOS", "joshua", "Joshua", "old"],
  ["JDG", "judges", "Judges", "old"],
  ["RUT", "ruth", "Ruth", "old"],
  ["1SA", "1-samuel", "1 Samuel", "old"],
  ["2SA", "2-samuel", "2 Samuel", "old"],
  ["1KI", "1-kings", "1 Kings", "old"],
  ["2KI", "2-kings", "2 Kings", "old"],
  ["1CH", "1-chronicles", "1 Chronicles", "old"],
  ["2CH", "2-chronicles", "2 Chronicles", "old"],
  ["EZR", "ezra", "Ezra", "old"],
  ["NEH", "nehemiah", "Nehemiah", "old"],
  ["EST", "esther", "Esther", "old"],
  ["JOB", "job", "Job", "old"],
  ["PSA", "psalms", "Psalms", "old"],
  ["PRO", "proverbs", "Proverbs", "old"],
  ["ECC", "ecclesiastes", "Ecclesiastes", "old"],
  ["SOL", "song-of-solomon", "Song of Solomon", "old"],
  ["ISA", "isaiah", "Isaiah", "old"],
  ["JER", "jeremiah", "Jeremiah", "old"],
  ["LAM", "lamentations", "Lamentations", "old"],
  ["EZE", "ezekiel", "Ezekiel", "old"],
  ["DAN", "daniel", "Daniel", "old"],
  ["HOS", "hosea", "Hosea", "old"],
  ["JOE", "joel", "Joel", "old"],
  ["AMO", "amos", "Amos", "old"],
  ["OBA", "obadiah", "Obadiah", "old"],
  ["JON", "jonah", "Jonah", "old"],
  ["MIC", "micah", "Micah", "old"],
  ["NAH", "nahum", "Nahum", "old"],
  ["HAB", "habakkuk", "Habakkuk", "old"],
  ["ZEP", "zephaniah", "Zephaniah", "old"],
  ["HAG", "haggai", "Haggai", "old"],
  ["ZEC", "zechariah", "Zechariah", "old"],
  ["MAL", "malachi", "Malachi", "old"],
  ["MAT", "matthew", "Matthew", "new"],
  ["MAR", "mark", "Mark", "new"],
  ["LUK", "luke", "Luke", "new"],
  ["JOH", "john", "John", "new"],
  ["ACT", "acts", "Acts", "new"],
  ["ROM", "romans", "Romans", "new"],
  ["1CO", "1-corinthians", "1 Corinthians", "new"],
  ["2CO", "2-corinthians", "2 Corinthians", "new"],
  ["GAL", "galatians", "Galatians", "new"],
  ["EPH", "ephesians", "Ephesians", "new"],
  ["PHI", "philippians", "Philippians", "new"],
  ["COL", "colossians", "Colossians", "new"],
  ["1TH", "1-thessalonians", "1 Thessalonians", "new"],
  ["2TH", "2-thessalonians", "2 Thessalonians", "new"],
  ["1TI", "1-timothy", "1 Timothy", "new"],
  ["2TI", "2-timothy", "2 Timothy", "new"],
  ["TIT", "titus", "Titus", "new"],
  ["PHM", "philemon", "Philemon", "new"],
  ["HEB", "hebrews", "Hebrews", "new"],
  ["JAM", "james", "James", "new"],
  ["1PE", "1-peter", "1 Peter", "new"],
  ["2PE", "2-peter", "2 Peter", "new"],
  ["1JO", "1-john", "1 John", "new"],
  ["2JO", "2-john", "2 John", "new"],
  ["3JO", "3-john", "3 John", "new"],
  ["JUD", "jude", "Jude", "new"],
  ["REV", "revelation", "Revelation", "new"],
];

if (!process.argv[2]) {
  console.error("Usage: npm run import:scripture -- <eng-web_vpl.txt>");
  process.exit(1);
}
// Resolve the path from where the command was typed.
const source = resolve(process.env.INIT_CWD ?? process.cwd(), process.argv[2]);

const byCode = new Map(BOOKS.map((b) => [b[0], { text: [] }]));
const errors = [];
const seen = new Set();

for (const [i, raw] of readFileSync(source, "utf8").split(/\r?\n/).entries()) {
  if (!raw.trim()) continue;
  const m = raw.match(/^([0-9A-Z]{3}) (\d+):(\d+) ?(.*)$/);
  if (!m) {
    errors.push(`Line ${i + 1}: unrecognised format`);
    continue;
  }
  const [, code, ch, vs, text] = m;
  const book = byCode.get(code);
  if (!book) continue; // deuterocanonical books are out of scope
  const key = `${code} ${ch}:${vs}`;
  if (seen.has(key)) errors.push(`Line ${i + 1}: duplicate reference ${key}`);
  seen.add(key);
  const c = Number(ch) - 1;
  const v = Number(vs) - 1;
  if (c < 0 || v < 0) errors.push(`Line ${i + 1}: invalid reference ${key}`);
  (book.text[c] ??= [])[v] = text.trim();
}

if (errors.length) {
  console.error(`Import stopped. ${errors.length} problem(s):\n` + errors.slice(0, 50).join("\n"));
  process.exit(1);
}

const outScripture = join(ROOT, "src/data/scripture");
rmSync(outScripture, { recursive: true, force: true });
mkdirSync(outScripture, { recursive: true });
mkdirSync(join(ROOT, "src/data/bible"), { recursive: true });

let verseTotal = 0;
const books = BOOKS.map(([code, slug, name, testament]) => {
  const { text } = byCode.get(code);
  if (!text.length) throw new Error(`No text found for ${name}`);
  /** Omitted verse numbers, keyed by chapter number. */
  const omitted = {};
  const chapters = text.map((verses, c) => {
    if (!verses) throw new Error(`${name} is missing chapter ${c + 1}`);
    for (let v = 0; v < verses.length; v++) {
      if (!verses[v]) {
        verses[v] = "";
        (omitted[c + 1] ??= []).push(v + 1);
      } else verseTotal++;
    }
    return verses.length;
  });
  writeFileSync(join(outScripture, `${slug}.json`), JSON.stringify(text));
  return { id: code, slug, name, testament, chapters, omitted };
});

writeFileSync(
  join(ROOT, "src/data/bible/books.json"),
  "[\n" + books.map((b) => " " + JSON.stringify(b)).join(",\n") + "\n]\n",
);

const loaders = books
  .map((b) => `  "${b.slug}": () => import("./${b.slug}.json").then((m) => m.default as string[][]),`)
  .join("\n");
writeFileSync(
  join(outScripture, "index.ts"),
  `// Generated by scripts/import-scripture.mjs. Do not edit by hand.
import "server-only";

export const scriptureLoaders: Record<string, () => Promise<string[][]>> = {
${loaders}
};
`,
);

console.log(`Imported ${books.length} books, ${verseTotal} verses (WEB).`);
