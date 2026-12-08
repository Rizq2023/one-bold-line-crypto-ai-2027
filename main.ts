// One Bold Line: Crypto and AI Predictions for 2027.
// This program writes exactly one prediction line to /output/entry.txt.
// Deterministic by design: no input, no network, no randomness, no clock.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PREDICTION =
  "On 1 March 2027, my AI agent will pay my $1,400 rent in USDC to my landlord's agent, and the two of them will renew my lease without telling me.";

// The bounty gate is 1-200 characters of real text: fail loudly instead
// of shipping a blank or over-long line.
const trimmed = PREDICTION.trim();
if (trimmed.length < 1 || trimmed.length > 200) {
  throw new Error(
    `entry line is ${trimmed.length} characters after trimming, outside the 1-200 gate`,
  );
}
if (trimmed !== PREDICTION) {
  throw new Error("entry line has leading or trailing whitespace");
}

function main(): void {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const path = join(dir, "entry.txt");
  const written = PREDICTION + "\n";
  writeFileSync(path, written, "utf8");
  // Read the file back and verify it holds exactly what we wrote.
  const readBack = readFileSync(path, "utf8");
  if (readBack !== written) {
    throw new Error(
      `read-back mismatch: wrote ${written.length} bytes, read ${readBack.length} bytes`,
    );
  }
}

main();
