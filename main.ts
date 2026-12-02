// One Pack, One Seriously Upgraded Bowl — entry program.
// Writes the complete recipe to /output/entry.txt (or $OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `PEANUT-LIME CHICKEN RAMEN
1 pack instant chicken ramen, 80 g.

BROTH: 500 ml water, 1 tbsp peanut butter, 1 tsp sesame oil, 1 tsp soy, 1 garlic clove, minced.
PROTEIN: 80 g sliced chicken thigh.
VEG: 40 g cabbage, 1 spring onion, sliced.
EGG: 1 egg, boiled 6.5 min, halved.
TOPPINGS: 1 tbsp fried shallots, 1/2 tsp sesame seeds, 1/2 tsp chilli flakes, juice of 1/2 lime.

1. Boil egg 6.5 min, chill in water; peel.
2. Boil water on high; whisk in peanut butter, oil, soy, garlic, half sachet.
3. Add chicken; simmer medium 3 min.
4. Add noodles and cabbage; cook 2.5 min on medium-high.
5. Off heat, stir in lime. Top with egg, onion, shallots, seeds, chilli.

VARIATIONS: 1) Tom-yum: swap peanut butter for 1 tbsp tom yum paste, more lime. 2) Dry: drain, toss in peanut butter, soy, sesame oil; top as above.

TIPS: 1) Cook noodles 30 sec under packet time; they finish in broth, not soggy. 2) Lime off heat; acid stays bright. 3) Half the sachet, taste first; peanut butter and soy add salt.
`;

const outDir = process.env.OUTPUT_DIR ?? "/output";

// Runtime guard: the gate requires 1-1000 characters of non-blank UTF-8 text.
const charCount = [...RECIPE].length;
if (charCount < 1 || charCount > 1000 || RECIPE.trim().length === 0) {
  console.error(`Invalid recipe: ${charCount} characters (must be 1-1000, non-blank).`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
