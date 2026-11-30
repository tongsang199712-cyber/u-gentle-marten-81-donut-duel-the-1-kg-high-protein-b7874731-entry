import * as fs from "node:fs";
import * as path from "node:path";

// One complete donut recipe for 1 kg of high-protein flour.
// Written as an array of lines so the text stays exactly as intended,
// with no trailing newline at the end of the file.
const recipe: string = [
  "Golden High-Protein Donuts",
  "",
  "Ingredients: 1,000 g high-protein flour, 14 g instant yeast, 120 g sugar, 16 g salt, 2 eggs (about 100 g), 400 ml warm milk, 80 g butter, 2 tsp vanilla extract.",
  "",
  "Mix flour, yeast, sugar and salt. Add eggs, vanilla and warm milk (35°C) and knead 8 minutes until smooth. Knead in butter, then knead 7 more minutes until elastic and glossy. Rest 10 minutes.",
  "",
  "First rise: cover and proof 60 minutes at 27°C until doubled. Roll to 1 cm thick, cut rings, and proof 30 minutes until puffy.",
  "",
  "Fry at 175°C for 60-75 seconds per side until golden. Drain on a rack, not paper, so they stay crisp.",
  "",
  "Toppings: 1) Classic glaze - whisk 200 g icing sugar with 60 ml milk and 1 tsp vanilla; dip donuts while still warm. 2) Cinnamon sugar - toss hot donuts in 150 g sugar mixed with 2 tsp cinnamon.",
  "",
  "Tips: 1) Keep oil at 175°C; cool oil soaks in grease. 2) Do not over-proof; puffy, not collapsed, rings fry tallest. 3) Eat within hours, or warm 10 seconds in the microwave to soften.",
].join("\n");

const outDir: string = "/output";
const outFile: string = path.join(outDir, "entry.txt");

// Enforce the competition gate: the text must be 1 to 1000 characters.
if (recipe.length < 1 || recipe.length > 1000) {
  console.error(
    `Recipe is ${recipe.length} characters, outside the 1-1000 character gate.`,
  );
  process.exit(1);
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, recipe, "utf8");

// Read the file back and verify it matches the recipe exactly.
const written: string = fs.readFileSync(outFile, "utf8");
if (written !== recipe) {
  console.error("Verification failed: /output/entry.txt does not match the recipe.");
  process.exit(1);
}

console.log(`Wrote ${outFile}: ${recipe.length} characters. Verified OK.`);
