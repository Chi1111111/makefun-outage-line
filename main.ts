// Status pages at 3 a.m. should lower heart rates, not raise them.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const statusLine =
  "We are investigating a service interruption, have paused risky changes, and will update this page again within 30 minutes.";

const budget = 140;
const remaining = budget - statusLine.length;
if (remaining < 0) throw new Error(`Status line is ${-remaining} characters over budget.`);
if (!statusLine.includes("within 30 minutes")) throw new Error("Next-update promise is missing.");

const publishDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(publishDir, { recursive: true });
const page = join(publishDir, "entry.txt");
writeFileSync(page, statusLine + "\n", "utf8");

if (!existsSync(page)) throw new Error("Status page vanished after publishing.");
const live = readFileSync(page, "utf8").trimEnd();
if (live !== statusLine) throw new Error("Published line differs from the approved wording.");

console.log(live);
console.log(`Calm, ${live.length} characters, ${remaining} to spare.`);
