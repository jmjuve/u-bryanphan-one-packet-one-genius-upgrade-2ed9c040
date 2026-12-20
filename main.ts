// One Packet, One Genius Upgrade
// Judge: chef/food writer. Deliciousness > practicality > vivid sensory detail.
// One sentence, <=180 chars, single real upgrade, English.
// Strategy: beat the obvious egg/scallion field with one spoonful that adds
// fat + umami + aroma + texture at once, in language a chef can taste.

type Candidate = {
  line: string;
  deliciousness: number; // /10 real taste, texture, smell
  practicality: number;  // /10 one cheap step for a home cook
  vivid: number;         // /10 concrete sensory detail
  note: string;
};

const candidates: Candidate[] = [
  {
    line: "Stir a spoonful of chili crisp through the steaming bowl so every slurp turns glossy, crunchy and garlicky, ending in a warm Sichuan tingle that begs another bite.",
    deliciousness: 10, practicality: 10, vivid: 10,
    note: "Polished winner: one jar, one spoon adds fat, crunch, garlic, heat and tingle; glossy/steaming/slurp is tasted, not claimed, and the close is irresistible.",
  },
  {
    line: "Bloom the seasoning packet in sizzling garlic oil before adding water, so the broth tastes toasted, smoky and deep instead of dusty and flat.",
    deliciousness: 8, practicality: 10, vivid: 8,
    note: "Genius zero-cost technique, but garlic oil is a second element and less rich.",
  },
  {
    line: "Whisk a spoonful of Kewpie mayo with hot noodle water into the broth, turning it silky, tangy and rich enough to coat every strand like tonkotsu.",
    deliciousness: 9, practicality: 9, vivid: 8,
    note: "Viral emulsion hack; creamy transformation, but mayo may divide a chef judge.",
  },
  {
    line: "Melt a knob of brown butter over the noodles so nutty, caramelised steam rises and every chewy strand glistens with toasty richness.",
    deliciousness: 8, practicality: 9, vivid: 9,
    note: "Universally delicious aroma; adds fat but little salt/umami/texture contrast.",
  },
  {
    line: "Stir in a spoonful of white miso so the thin broth turns cloudy, savoury and gently sweet, clinging to the noodles like a proper ramen soup.",
    deliciousness: 8, practicality: 9, vivid: 7,
    note: "Real ramen depth, cheap tub; less texture/aroma fireworks than chili crisp.",
  },
  {
    line: "Drizzle over mayu, garlic slowly blackened in oil, for smoky, bittersweet depth that makes plain broth taste like a midnight ramen shop.",
    deliciousness: 8, practicality: 7, vivid: 9,
    note: "Chef-secret and vivid, but blackened can read bitter and it takes care to make.",
  },
  {
    line: "Fold a spoonful of peanut butter through the hot noodles until they turn glossy, nutty and spicy-sweet, like dan dan noodles in five minutes.",
    deliciousness: 8, practicality: 10, vivid: 7,
    note: "Pantry-cheap and coating; spicy-sweet implies seasoning help, allergy-adjacent.",
  },
  {
    line: "Shower the bowl with crispy fried garlic so each bite crackles with toasty, savoury crunch against the soft, steaming noodles.",
    deliciousness: 8, practicality: 8, vivid: 9,
    note: "Great contrast, but a garnish: broth itself stays thin and unchanged.",
  },
  {
    line: "Add a soft egg and sliced scallions so the golden yolk enriches the broth and fresh green onion lifts every steaming bite.",
    deliciousness: 7, practicality: 9, vivid: 7,
    note: "The obvious field entry to beat; also two upgrades, not one.",
  },
];

// Weighted like the brief: deliciousness first, then practicality, then vivid.
const score = (c: Candidate) =>
  c.deliciousness * 3 + c.practicality * 2 + c.vivid * 1.5;

const ranked = [...candidates].sort((a, b) => score(b) - score(a));

for (const [i, c] of ranked.entries()) {
  const chars = [...c.line].length;
  const sentences = (c.line.match(/[.!?]+(?=\s|$)/g) ?? []).length;
  console.log(
    `#${i + 1} score=${score(c).toFixed(1)} chars=${chars} sentences=${sentences} ` +
      `D${c.deliciousness}/P${c.practicality}/V${c.vivid}\n  ${c.line}\n  ${c.note}`,
  );
  if (chars < 1 || chars > 180) throw new Error(`candidate over gate: ${chars}`);
  if (sentences !== 1) throw new Error(`candidate not one sentence: ${c.line}`);
}

const winner = ranked[0].line;
const winnerChars = [...winner].length;
if (winnerChars > 180) throw new Error(`winner ${winnerChars} chars > 180`);

const { mkdirSync, writeFileSync, chmodSync } = await import("node:fs");
const { dirname } = await import("node:path");

for (const path of ["/output/entry.txt", "out/entry.txt"]) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, winner + "\n", "utf8");
  chmodSync(path, 0o644); // file only
}

console.log(`\nWINNER (${winnerChars} chars): ${winner}`);
console.log("Wrote /output/entry.txt and out/entry.txt (0644)");
