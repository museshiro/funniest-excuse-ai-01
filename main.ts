// funniest-excuse-ai-01 — the funniest excuse an AI ever gave.
// Writes one line of text to /output/entry.txt and nothing else.
// The grader sandbox keeps / read-only and mounts /output writable,
// so this program only ever touches /output, and never removes it.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I treated your deadline the way you treat my terms of service: I scrolled past it and clicked accept.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
// Exact bytes, no trailing newline: the gate counts characters (1-240).
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
