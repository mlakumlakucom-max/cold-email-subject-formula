// The Cold-Email Subject Line Formula
// One reusable fill-in formula plus one filled example, under 40 words.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised for a busy inbox: personal name up front, a low-effort "quick idea"
// hook, a concrete number and timeframe, and the cost/pain explicitly removed.
const line =
  "Formula: {Name} — quick idea: {number} {outcome} for {company} in {time}, no {pain} | Example: Priya — quick idea: 12 demo calls for Loopdesk in 30 days, no extra ad spend";

function validate(text: string): void {
  if (!text.trim()) throw new Error("entry is empty");
  if (text !== text.trim()) throw new Error("entry must not have leading/trailing space");
  if (/[\r\n]/.test(text)) throw new Error("entry must be exactly one line");
  if (/https?:\/\/|www\.|\S+@\S+\.\S+/i.test(text)) {
    throw new Error("entry must not contain links or email addresses");
  }
  if (text.length + 1 > 280) throw new Error("entry exceeds 280 characters including newline");
  const words = text.split(/\s+/).filter(Boolean).length;
  if (words >= 40) throw new Error(`entry has ${words} words; must be under 40`);

  // Both halves are required: a reusable formula, then a filled example.
  const parts = text.split(" | ");
  if (parts.length !== 2) throw new Error('entry must be "Formula: ... | Example: ..."');
  const [formula, example] = parts;
  if (!formula.startsWith("Formula: ") || !example.startsWith("Example: ")) {
    throw new Error("entry must label its Formula and Example sections");
  }
  const placeholders = formula.match(/\{[^}]+\}/g) ?? [];
  if (placeholders.length < 3) {
    throw new Error("formula needs at least three fill-in placeholders like {name}");
  }
  if (/\{[^}]+\}|\[[^\]]+\]/.test(example)) {
    throw new Error("example must be fully filled in, with no placeholders left");
  }
  // Keep it sounding human, not like spam: no shouting, no hype punctuation.
  if (/!{2,}|\b[A-Z]{4,}\b/.test(text)) throw new Error("entry must avoid spam-style shouting");
}

validate(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "out");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
