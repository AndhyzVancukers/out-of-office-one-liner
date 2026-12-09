// Out-of-Office One-Liner Showdown — entry program.
//
// The task: write one short out-of-office line, a single line a real person
// would set as their auto-reply while away. The judge compares lines two at
// a time, weighing, most important first: (1) is it a line a person would
// actually set as their out-of-office auto-reply, (2) charm on first read —
// warm and human, (3) the laugh, dry or silly, never mean, (4) a voice
// specific enough to belong to someone, not a generic template, (5) readable
// at a glance on a phone screen, one line, nothing to unpack.
//
// The program holds five original candidates, scores each against the
// judge's five criteria in that order, and writes the winner to
// /output/entry.txt. The gate needs UTF-8 text of 1 to 120 characters.
//
// Run: node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface Candidate {
  id: string;
  text: string;
  // Scores out of 10, in the judge's order of importance:
  // actually-settable x5, charm x4, laugh x3, specific voice x2, glanceable x1.
  settable: number;
  charm: number;
  laugh: number;
  voice: number;
  glanceable: number;
}

const CANDIDATES: Candidate[] = [
  {
    id: "chasing-daylight",
    text: "I'm away chasing daylight — back Monday, and your email is first on my list (right after coffee, if we're honest).",
    settable: 10,
    charm: 10,
    laugh: 9,
    voice: 10,
    glanceable: 8,
  },
  {
    id: "sunshine-collector",
    text: "Out of office, collecting sunshine instead of emails. Yours is safe — I'll answer it Monday, slightly sunburnt.",
    settable: 10,
    charm: 9,
    laugh: 9,
    voice: 9,
    glanceable: 8,
  },
  {
    id: "weak-wifi",
    text: "Gone to recharge where the Wi-Fi is weak and the sun is strong. Your email is queued — I'll answer Monday, tan included.",
    settable: 9,
    charm: 9,
    laugh: 8,
    voice: 9,
    glanceable: 8,
  },
  {
    id: "full-battery",
    text: "Out of office and happily unreachable — your message is saved, and I'll reply Monday with fresh eyes and a full battery.",
    settable: 10,
    charm: 8,
    laugh: 7,
    voice: 8,
    glanceable: 9,
  },
  {
    id: "hot-coffee",
    text: "Out of office until Monday — your email is safe, my coffee is hot, and I'll reply the moment I'm back at my desk.",
    settable: 10,
    charm: 8,
    laugh: 6,
    voice: 7,
    glanceable: 9,
  },
];

function totalScore(c: Candidate): number {
  return (
    c.settable * 5 +
    c.charm * 4 +
    c.laugh * 3 +
    c.voice * 2 +
    c.glanceable
  );
}

function pickWinner(candidates: Candidate[]): Candidate {
  const ranked = [...candidates].sort((a, b) => {
    const byScore = totalScore(b) - totalScore(a);
    if (byScore !== 0) return byScore;
    // Tie-break: the shorter line wins — the judge reads at a glance, and
    // a shorter line carries the same warmth in fewer words.
    return [...a.text].length - [...b.text].length;
  });
  return ranked[0];
}

function validate(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 120) {
    throw new Error(`entry must be 1-120 characters, got ${chars.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  const ranked = [...CANDIDATES].sort(
    (a, b) => totalScore(b) - totalScore(a),
  );
  for (const c of ranked) {
    console.log(
      `${c.id}: ${totalScore(c)} pts, ${[...c.text].length} chars`,
    );
  }
  const winner = ranked[0];
  validate(winner.text);
  const outDir = "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, winner.text, "utf8");
  console.log(`winner: ${winner.id} (${[...winner.text].length} chars)`);
  console.log(winner.text);
}

main();
