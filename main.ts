// The One-Liner Room: Funniest Programmer Joke
// Gate (RULES.txt): /output/entry.txt is UTF-8 text of 1..140 characters,
// not only whitespace. Judge brief, criteria in order:
//   1. a one-line programmer joke a programmer recognises from their own week
//   2. turns on the last few words (setup does not announce the laugh)
//   3. clear on first read, no footnote or second pass needed
//   4. sounds like something a person would actually say out loud
//   5. every word working, nothing cuttable
// Scoring: each candidate scored on those five criteria (1..5), weights
// descending [5,4,3,2,1]; highest total wins, earliest on a tie. Candidates
// that fail the gate are skipped before scoring.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;
const WEIGHTS = [5, 4, 3, 2, 1];

type Candidate = { text: string; scores: number[] };

// Winner by design: the 'temp' joke — every programmer has shipped a
// placeholder that became load-bearing, and the punch lands on the last
// three words ("runs the billing system").
const CANDIDATES: Candidate[] = [
  {
    text: "I named a variable 'temp' in 2019. It now runs the billing system.",
    scores: [5, 5, 5, 5, 5],
  },
  {
    text: "I wrote 200 lines to automate a task that takes 30 seconds. It has saved me negative four hours.",
    scores: [5, 5, 5, 4, 5],
  },
  {
    text: "My code works on my machine. It just refuses to work anywhere that matters.",
    scores: [4, 5, 5, 4, 5],
  },
  {
    text: "I told my code it had one job. It compiled, ran, and did a completely different one — confidently.",
    scores: [4, 5, 5, 4, 4],
  },
  {
    text: "I fixed the bug by deleting the feature. The tests pass. The users are furious. The tests pass.",
    scores: [5, 4, 4, 4, 4],
  },
  {
    text: "Our code review caught nothing. The bug waited politely until Friday at 5pm, then introduced itself.",
    scores: [4, 5, 5, 3, 4],
  },
  {
    text: "Production went down at 3am. The fix was one line. Finding it took six hours and my will to live.",
    scores: [4, 5, 4, 3, 5],
  },
  {
    text: "My rubber duck quit. It said it was tired of hearing me explain bugs I created myself.",
    scores: [4, 5, 5, 4, 4],
  },
];

function codePoints(s: string): number {
  return [...s].length;
}

function gateOk(text: string): boolean {
  const n = codePoints(text);
  return n >= 1 && n <= MAX_CHARS && text.trim().length > 0 && !/[\r\n]/.test(text);
}

let best: Candidate | null = null;
let bestScore = -Infinity;
for (const c of CANDIDATES) {
  if (!gateOk(c.text)) continue;
  const total = c.scores.reduce((acc, v, i) => acc + v * WEIGHTS[i], 0);
  if (total > bestScore) {
    bestScore = total;
    best = c;
  }
}
if (best === null) throw new Error("no candidate passes the gate");

const line = best.text;
const n = codePoints(line);
if (n < 1 || n > MAX_CHARS) throw new Error(`gate failed: ${n} chars`);
if (line.trim().length === 0) throw new Error("gate failed: blank");
if (/[\r\n]/.test(line)) throw new Error("gate failed: newline in line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`picked (${n} chars, score ${bestScore}): ${line}`);
