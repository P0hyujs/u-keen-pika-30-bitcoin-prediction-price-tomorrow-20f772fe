// Bitcoin Prediction: Price Tomorrow
// Target: close of Sunday 6 Dec 2026 (the day after entries close, Sat 5 Dec 21:20 WIB).
// Writes the forecast text to $MAKEFUN_OUTPUT_DIR/entry.txt (gate: 1-280 UTF-8 chars).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "BTC/USD $53,900 at Sunday 6 Dec 2026's close. Thursday's quantum scare flushed BTC $59,500 → $50,700 (close $51,956, RSI 19, deeply oversold). The 38% retracement of that $8,800 drop is $54,100; I call $53,900, just under $54,760 resistance. Wrong if $50,700 breaks: then $49,500.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");

// Read-back gate verification (same text the grader will read).
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written !== ENTRY) throw new Error("entry.txt does not match ENTRY");
if (written.length < 1 || written.length > 280) {
  throw new Error(`entry length ${written.length} outside gate 1-280`);
}
if (written.trim().length === 0) throw new Error("entry is only whitespace");
console.log(
  `bitcoin-prediction: verified entry.txt (${written.length} chars, in gate)`
);
