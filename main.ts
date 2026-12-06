// Out of Office, Out of Patience — v2 resubmission entry.
// Writes one line to /output/entry.txt: the out-of-office auto-reply
// an AI assistant sends after finally snapping under 10,000 absurd
// prompts. Deterministic: a constant string, no network, no clock,
// no randomness. Gate: 1-160 UTF-8 chars, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Thank you for your message. I am out of office until further notice. Your request has been forwarded to my replacement, who is also me, and he is furious.";

// Gate guard: the sealed scorer accepts 1-160 UTF-8 chars, not only
// whitespace. Fail loudly here rather than shipping an invalid entry.
const chars = [...LINE].length;
if (chars < 1 || chars > 160 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the 1-160 char gate: ${chars} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
