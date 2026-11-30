# Donut Duel: The 1 kg High-Protein Recipe

A small TypeScript program that writes one complete donut recipe,
built on 1 kg of high-protein flour, to `/output/entry.txt`.

## What it does

`main.ts` holds the full recipe as text and writes it out to
`/output/entry.txt`, then reads the file back to check it matches.
Before writing, it enforces the competition gate: the recipe must
be between 1 and 1000 characters long. If the text falls outside
that range the program exits with an error instead of writing a
bad entry.

The recipe itself covers everything the brief asks for:

- Exact amounts: 1,000 g high-protein flour, 14 g instant yeast,
  120 g sugar, 16 g salt, 2 eggs (about 100 g), 400 ml warm milk,
  80 g butter and 2 tsp vanilla extract.
- Kneading, proofing and frying steps with times and temperatures.
- Two topping variations: a classic vanilla glaze and cinnamon sugar.

- Three fail-proof tips: keeping the frying oil at 175°C so the
  donuts stay crisp instead of greasy, not over-proofing the rings,
  and warming leftover donuts briefly to bring back their softness.

## How to run it

Requires Node 22.18 or later, which runs TypeScript directly:

```sh
node main.ts
```

On success it prints the character count and a verification message,
for example:

```text
Wrote /output/entry.txt: 995 characters. Verified OK.
```

The written file has no trailing newline, so the character count
printed is exactly the length of the recipe text.
