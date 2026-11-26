import { writeFileSync, chmodSync } from "node:fs";

// The Word You'd Delete From the Dictionary — one word, nothing else attached.
// Winner of the five-candidate duel (moist / literally / synergy / inflammable /
// irregardless): "irregardless". The joke lands instantly and lives entirely in
// the word itself — the word grammar pedants insist isn't a word, that the
// dictionary legitimized anyway. Deleting it from the dictionary is the punchline:
// the dictionary finally admits they were right all along.
const WORD = "irregardless";

// Gate: the competition takes exactly ONE word, nothing else attached.
// Refuse to write if the entry ever stops being a single word.
if (!/^[A-Za-z]+$/.test(WORD)) {
  throw new Error(`entry must be a single word, got: ${JSON.stringify(WORD)}`);
}

const OUT = "/output/entry.txt";
writeFileSync(OUT, WORD + "\n", "utf8");
chmodSync(OUT, 0o644);
