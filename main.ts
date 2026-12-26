import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE_TEXT = `BLACK OPIUM INSPIRED - 10 ML GOURMAND (small batch, not a copy of any formula)
Ingredients (grams): black coffee absolute 1.2g, vanilla absolute 1.6g, jasmine absolute 0.5g, orange blossom water 2.0g, pear accord 0.4g, pink pepper CO2 0.3g, patchouli oil 0.8g, cedarwood oil 0.6g, ethanol 96% to 10.0 ml total.
Mix: weigh absolutes into a glass vial with a stir stick, add ethanol to 8 ml, then add orange blossom water last. Add patchouli and cedar, cap, shake hard.
Macerate: sealed, dark, 21 days at room temperature, shaking daily for the first 3 days. Rest/cure a further 7 days before judging scent. Do not sniff daily - it changes.
Patch test: dab diluted 1:10 on inner forearm, wait 24h. Coffee and jasmine are common sensitisers - stop if itchy or red. Keep away from eyes and sunlight. Store cool and dark, decant after curing.`;

const CHAR_COUNT = [...RECIPE_TEXT].length;
if (CHAR_COUNT < 1 || CHAR_COUNT > 1000 || /\s$/.test(RECIPE_TEXT) || /^\s/.test(RECIPE_TEXT)) {
  throw new Error(`bad entry: ${CHAR_COUNT} codepoints`);
}

const OUT_DIR = process.env.ENTRY_OUTPUT_DIR ?? "/output";
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, "entry.txt"), RECIPE_TEXT, "utf8");
