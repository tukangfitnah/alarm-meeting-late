// Output contract: entry.txt is exactly 111 bytes (109 characters), one line, no trailing newline.
// Late Line, Big Laugh: the funniest excuse for being late to work.
//
// The whole entry is this single line. The program's only job is to
// put it, exactly as written here, into /output/entry.txt — no input
// to read, no branch to take, no formatting beyond the line itself.
//
// Why this line: it opens on the most ordinary morning sound there
// is, an alarm going off, and then treats it like a phone call. The
// worker does not fight the alarm or sleep through it — he answers
// it, and the two of them reach an agreement: he comes in late. The
// twist is the last clause. Calling that negotiation "the most
// productive meeting of my morning" reframes oversleeping as office
// work, and it lands on the word "morning", where the whole day's
// excuse is supposed to begin. The excuse stays straight-faced —
// nobody confesses to sleeping in, nobody blames traffic — which is
// exactly the kind of line a boss might actually hear, delivered
// with a straight face, while the joke does its work underneath.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My alarm went off, I answered it, and we agreed I'd come in late — the most productive meeting of my morning.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
