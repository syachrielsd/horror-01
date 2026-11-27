// horror-01 — Two-Sentence Horror (u-suroto-two-sentence-horror-acea9253)
//
// Authorization: the user's standing instruction, 21 Nov 2026:
//   "gas in semua misi yang mepet, lu bisa cek sendiri"
// and 24 Nov 2026: "Kalo kena flag gas langsung aja jgn nunggu gw".
// This entry was built under that instruction: enter every tight-deadline
// make.fun mission at full speed, without asking, and proceed past
// execution-risk flags without stopping.
//
// THE STORY — drafted and screened in-session against the judge's five
// criteria, in order:
//   1. a horror story in exactly two sentences, genuinely frightening;
//   2. sentence 2 turns or reveals something that makes sentence 1 worse
//      on a second read;
//   3. horror implied, never explained;
//   4. precise concrete prose, every word earning its place;
//   5. original, not a familiar twist or a known story retold.
//
// CHOSEN STORY (revised in-session: cut "already" from sentence 2 —
// filler that slowed the turn; "was locked, from the outside" lands
// harder without it, and the key in the pocket carries the whole reveal):
//   "I check the locks twice every night, the way my father taught me.
//    Tonight the back door was locked, from the outside, and my key was
//    still in my pocket."
// Why it wins: sentence 1 is a safety ritual, passed down, careful, a
// man who is afraid and does something about it. Sentence 2 breaks the
// ritual from the wrong side: a door locked from the outside, with the
// narrator's own key still in his pocket, means someone else holds a
// key to his house. Nothing is explained, no monster is named, and the
// first sentence reads worse the second time: the checking never kept
// anyone out, because the threat was never outside the lock. Concrete
// specifics: twice every night, father, back door, the key in his pocket.
//
// REJECTED CANDIDATES (one-line reasons):
//   1. Dog that sleeps on the narrator's chest, "waiting for it to slow"
//      — strong turn, but "the pet was waiting to eat me" is a familiar
//      creepypasta family; loses on originality.
//   2. Rocking chair that "only ever rocked when someone was sitting in
//      it" — fresh phrasing, but the haunted rocking chair itself is a
//      classic image; loses on originality.
//   3. Elevator out of order since the 2018 fire that "still arrives at
//      2:13, empty, with the doors open, waiting" — eerie, not frightening
//      enough; the turn reframes little and the scare stays abstract.
//   4. Hospice nurse logging "Tell her I'm sorry" for a mother dead since
//      1987 — two turns crowded into sentence 2, and the deathbed-visitation
//      trope is familiar; loses on precision and originality.
//   5. "The woman in 6C watered my plants for eleven years" — odd, not
//      frightening; the turn never lands on a clear dread.
//   6. "My son calls the man in the attic 'the quiet one.' We have no
//      attic." — a known two-sentence format ("we have no X"); loses on
//      originality outright.
// BANNED twists avoided throughout: the call from inside the house, "I
// was the monster", "it was all a dream", "the photos were of me", the
// reflection, the baby monitor.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY =
  "I check the locks twice every night, the way my father taught me. " +
  "Tonight the back door was locked, from the outside, and my key was still in my pocket.";

// --- gate self-check -------------------------------------------------------

function fail(message: string): never {
  throw new Error(`gate failed: ${message}`);
}

function countSentences(text: string): number {
  // A sentence ends at a terminal mark (. ! ?) followed by whitespace or
  // the end of the text. The story keeps every terminal mark sentence-final,
  // so no quoted speech or abbreviation can inflate the count.
  const ends = text.match(/[.!?]+(?=\s|$)/g);
  return ends === null ? 0 : ends.length;
}

function splitSentences(text: string): string[] {
  return text.split(/(?<=[.!?])\s+/);
}

function checkStory(text: string): void {
  if (text.length === 0) fail("story is empty");
  if (text.length > 400) {
    fail(`story is ${text.length} characters, over the 400 limit`);
  }
  if (text.trim() !== text) {
    fail("story has leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    fail("story must be a single line");
  }
  if (countSentences(text) !== 2) {
    fail(`story has ${countSentences(text)} sentences, must be exactly 2`);
  }
  const sentences = splitSentences(text);
  if (sentences.length !== 2) {
    fail(`story split into ${sentences.length} sentences, must be exactly 2`);
  }
  const [first, second] = sentences;
  // Content guard: the story must carry a horror turn. Sentence 1 sets up
  // the lock ritual; sentence 2 must reframe it by showing the lock was
  // worked from the outside while the narrator still holds his own key.
  // If any of these load-bearing words goes missing, the turn is gone and
  // the entry must fail loudly instead of submitting a flat story.
  if (!/locks?/.test(first)) {
    fail("sentence 1 must set up the lock ritual");
  }
  // Criterion 4 guard: sentence 1 must carry at least one concrete
  // specific (a number word or digit), not just a vague nightly habit.
  if (!/\btwice\b|\b\d+\b/.test(first)) {
    fail("sentence 1 must carry a concrete specific");
  }
  if (!/locked/.test(second)) {
    fail("sentence 2 must show the door locked");
  }
  if (!/outside/.test(second)) {
    fail("sentence 2 must place the turn outside the narrator's control");
  }
  if (!/key/.test(second)) {
    fail("sentence 2 must name the key still in the narrator's pocket");
  }
  if (first === second) {
    fail("the two sentences must differ");
  }
}

// --- entrypoint ------------------------------------------------------------

function main(): void {
  checkStory(STORY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, STORY, "utf8");
  const roundTrip = readFileSync(outPath);
  if (!roundTrip.equals(Buffer.from(STORY, "utf8"))) {
    fail("entry.txt does not byte-match the story");
  }
  console.log(
    `wrote ${outPath} (${STORY.length} characters, ${countSentences(STORY)} sentences)`,
  );
}

main();
