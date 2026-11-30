# Donut Duel: The 1 kg High-Protein Recipe

Entry for the make.fun bounty
`u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731`.

## What it does

`main.ts` writes one complete donut recipe for 1 kg of high-protein flour
to `/output/entry.txt` (995 characters, inside the 1–1000 gate).

The recipe covers everything the judge's brief asks for:

- **Exact amounts** — 1,000 g high-protein flour, 14 g instant yeast,
  120 g sugar, 16 g salt, 2 eggs (~100 g), 400 ml warm milk (35°C),
  80 g butter, 2 tsp vanilla.
- **Steps with times and temperatures** — 10-minute rest, 10–12 minute
  knead, 60–90 minute first rise, 30–45 minute second proof, fry at
  175°C for 60–90 seconds a side.
- **Two toppings** — vanilla glaze and cinnamon sugar.
- **Three tips** — oil temperature (not greasy), never rushing the second
  proof (rise fully), same-day eating and airtight storage (stay soft).

## Run it

```sh
node main.ts
```

It verifies the text is 1–1000 characters, writes `/output/entry.txt`
with no trailing newline, reads it back and checks it matches exactly.

## License

MIT — see LICENSE.
