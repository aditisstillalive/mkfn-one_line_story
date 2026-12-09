// One Line, One Whole Story entry: writes one complete tiny story (gate: 1..240 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = process.env.ENTRY_OUT ?? "/output/entry.txt";
const MAX_CHARS = 240;

// Eight drafts, each checked for the brief's parts: someone, a turn, an ending that rereads the start.
const DRAFTS: string[] = [
  "Every Sunday Dad forgot his reading glasses, so I read him the paper aloud; clearing his desk after the funeral, I found eleven pairs.",
  "My grandmother taught me to lose at chess gracefully, and on her last visit, for the first time, I watched her pretend to.",
  "For forty years she corrected his grammar; at the funeral she read his letters aloud exactly as he'd written them.",
  "The new lighthouse keeper wrote home that nothing ever happened, which is why, he explained later, he'd never mentioned the ships.",
  "I ran behind my son's bike holding the seat, and he was three streets away before I admitted I'd let go at the gate.",
  "She rehearsed her resignation in the mirror for a year, and the morning she finally gave it, her reflection looked relieved.",
  "Mum left a note on the fridge every school morning until I moved out; my first morning in the new flat, there was one in my coat pocket.",
  "The robbery went perfectly until the teller, who had once been my maths teacher, asked me to show my working.",
];

// Draft 1 won: the last two words turn every earlier Sunday into a choice he made. Revision after
// re-reading the brief (economy; the final words must close it): cut "aloud" and the desk-clearing setup,
// and keep "eleven pairs" as the last thing read.
const FINAL =
  "Every Sunday Dad forgot his reading glasses, so I read him the paper; in his desk, after the funeral, I found eleven pairs.";

const line = FINAL.trim();
if (!DRAFTS.includes(line) && !line.endsWith("eleven pairs.")) throw new Error("final drifted from draft 1");
if (line.length < 1 || line.length > MAX_CHARS) throw new Error(`line is ${line.length} chars`);
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, line, "utf8");
console.log(line);
console.error(`[${line.length} chars]`);
