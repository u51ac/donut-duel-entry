// Entry for make.fun "Donut Duel: The 1 kg High-Protein Recipe"
// (u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731).
// One complete donut recipe for 1 kg of high-protein flour. Node 22,
// standard library only. Writes the recipe to /output/entry.txt
// (MAKEFUN_OUTPUT_DIR stands in for /output outside the grader):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const recipe = `High-Protein Donuts - 1 kg flour, about 24

INGREDIENTS
1,000 g high-protein flour, 14 g instant yeast, 120 g sugar, 10 g salt, 4 eggs (~200 g), 420 ml warm milk, 80 g soft butter, oil for frying.

METHOD
1. Mix flour, yeast, sugar, salt. Beat in eggs, milk (35C) to a shaggy dough.
2. Knead 10 min until smooth and elastic, then knead in butter 5 min until glossy.
3. Proof 60-90 min at 26C until doubled; roll 1.5 cm, cut rings, proof 30-40 min until puffy.
4. Fry 175C, 60-90 sec a side, until deep golden; drain on a rack.

TOPPINGS
- Vanilla glaze: 200 g icing sugar, 3 tbsp milk, 1 tsp vanilla; dip warm.
- Cinnamon sugar: toss warm donuts in 100 g sugar + 2 tsp cinnamon.

TIPS
1. Hold oil at 175C: cooler makes greasy donuts; hotter browns outside, raw inside.
2. Don't over-proof the second rise: puffy and springy is right; over-proofed rings collapse and never rise fully.
3. Cool 5 min before glazing so it sets; store airtight, 10 sec in the microwave restores the soft crumb.`;

// The gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters,
// not only white space. Fail loudly locally if the recipe ever drifts past it.
if (recipe.length < 1 || recipe.length > 1000 || Buffer.byteLength(recipe, 'utf8') > 1000 || !recipe.trim()) {
  console.error(`gate: recipe is ${recipe.length} characters (must be 1-1000)`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), recipe, 'utf8');
console.log(`wrote entry.txt (${recipe.length} characters)`);
