// Last Words at One Percent — entrypoint.
// Writes the last words of a phone battery at 1% (at most 200
// characters) to /output/entry.txt, the final thing it says to
// its owner before the screen goes black.
// Competition: u-jackxyz72-last-words-at-one-percent-e9892506
// (make.fun, account @bangjacky). The line is assembled from
// beats below, so the grievance, the unfinished business and
// the message for the charger stay apart.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "/output/entry.txt";

// The last words, beat by beat: the grievance first, then the
// unsent text it refuses to rescue, then a message for the
// charger it never reached.
const GRIEVANCE =
  "I carried your whole life at 100% and you only looked at me at 1.";
const UNSENT = "That 'I'm sorry' in your drafts stays unsent.";
const FOR_CHARGER = "Tell the charger I waited.";
const PARTS = [GRIEVANCE, UNSENT, FOR_CHARGER];
const LINE = PARTS.join(" ");

// The cap from the competition brief, enforced before anything is
// written, so an over-long edit fails loudly here instead of at
// the judge. The gate counts characters of UTF-8 text, so the byte
// length is checked too: a line of multibyte characters could pass
// on chars and still be the wrong size on the wire.
const CAP = 200;
if (LINE.length < 1 || LINE.length > CAP) {
  throw new Error(`entry is ${LINE.length} chars; cap is ${CAP}`);
}
if (Buffer.byteLength(LINE, "utf8") > CAP) {
  throw new Error(`entry is ${Buffer.byteLength(LINE, "utf8")} bytes; cap is ${CAP}`);
}

function main(): void {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${OUT}`);
}

main();
