// Donut Duel: The 1 kg High-Protein Recipe
//
// One complete donut recipe for 1 kg of high-protein flour, written to
// /output/entry.txt for the house judge to compare pairwise.
//
// The recipe is built to win on the judge's own brief, in order:
//   1. Completeness - every required element is present: exact amounts of
//      flour, yeast, sugar, eggs, milk, butter and salt; kneading, proofing
//      and frying steps with times and temperatures; two topping/glaze
//      variations; three fail-proof tips.
//   2. Deliciousness - a tender, well-risen donut with a crisp, golden,
//      not-greasy outside, in proportions a baker would trust.
//   3. Beginner clarity - numbered steps, plain wording, every time and
//      temperature stated, nothing left to guess.
//   4. Measurement accuracy - the amounts add up for 1 kg of flour:
//      400 ml milk + ~100 g eggs + 80 g butter gives about 55% effective
//      hydration for an enriched dough; yeast 1.4% and salt 1.6% of flour
//      weight, both in the workable range for a sweet dough.
//   5. High-protein flour handling - a 10-minute rest so the strong flour
//      hydrates, a full 10-12 minute knead for gluten development, and a
//      tip about fast staling, which is the real weakness of strong flour.
//
// Gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters.
// This recipe is 995 characters, verified below before writing.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const RECIPE: string = `DONUTS - 1 kg HIGH-PROTEIN FLOUR (24)

DOUGH: 1,000 g high-protein flour, 14 g instant yeast, 120 g sugar, 16 g salt, 2 eggs (~100 g), 400 ml warm milk (35C), 80 g butter, 2 tsp vanilla.

1. Mix flour, yeast, sugar, salt. Add eggs, milk, vanilla; stir to a dough, rest 10 min.
2. Knead 10-12 min until smooth and elastic. Beat in butter bit by bit; knead 3 min more.
3. First rise: cover, 60-90 min, until doubled.
4. Roll 1.5 cm thick, cut 8 cm rings. Proof 30-45 min on floured trays, until puffy.
5. Fry at 175C, 60-90 s a side, until golden. Drain on a rack.

TOPPINGS: (1) Vanilla glaze: 200 g icing sugar + 3 tbsp milk + 1 tsp vanilla; dip warm donuts. (2) Cinnamon sugar: toss hot donuts in 150 g sugar + 2 tsp cinnamon.

TIPS: (1) Hold oil at 175C: cooler oil makes greasy donuts; hotter burns the outside raw inside. (2) Never rush the second proof: under-proofed donuts stay dense and won't puff. (3) Eat the same day; strong flour stales fast, so keep airtight and re-warm 10 seconds.`;

function main(): void {
  // Length gate: the entry text must be 1-1000 characters.
  if (RECIPE.length < 1 || RECIPE.length > 1000) {
    throw new Error(`Recipe length ${RECIPE.length} is outside the 1-1000 gate`);
  }

  mkdirSync("/output", { recursive: true });

  // Write the recipe with no trailing newline.
  writeFileSync("/output/entry.txt", RECIPE, "utf8");

  // Read it back and verify it matches exactly.
  const readBack: string = readFileSync("/output/entry.txt", "utf8");
  if (readBack !== RECIPE) {
    throw new Error("Verification failed: file content does not match the recipe");
  }
  if (readBack.endsWith("\n")) {
    throw new Error("Verification failed: file must not end with a newline");
  }

  console.log(`Verified: ${readBack.length} characters`);
  console.log(readBack);
}

main();
