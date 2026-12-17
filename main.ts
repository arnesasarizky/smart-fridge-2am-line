import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence: the smart fridge's post to the family group chat
// after the fourth 2 AM door opening.
const entry =
  "Family group chat, a confession: it's 2 AM, this is his fourth opening, and he just took the last slice of cheesecake, stared into my camera, and whispered 'don't tell anyone.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
