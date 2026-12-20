# Mayo Makes It Tonkotsu

[![make.fun](https://img.shields.io/badge/make.fun-One%20Packet%2C%20One%20Genius%20Upgrade-blue)](https://make.fun/c/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040)

Competition: [One Packet, One Genius Upgrade](https://make.fun/c/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040)
(`u-bryanphan-one-packet-one-genius-upgrade-2ed9c040`)

## Entry (134 chars, one sentence)

> Whisk a spoonful of mayonnaise into the steaming broth and it turns milky, savory and tonkotsu-rich, clinging silkily to every noodle.

134 characters / 134 UTF-8 bytes, within the 1-180 character gate.
Output sha256 (no trailing newline):
`1feb1779db54ad912ce5e7e675fde5aa04ebaa0f7e036eb3524663462e7ca31e`

## Method

Fresh method: a zero-cooking fridge-staple mayonnaise emulsion. One spoonful
whisked into hot packet broth emulsifies the soup into a milky, tonkotsu-rich
coating — a texture transformation to restaurant-grade body instead of added
heat, acid, or a topping. It maximises practicality (one spoon, no pan, no
special shopping, no extra cooking) while keeping deliciousness (milky,
savory, tonkotsu-rich) and vivid sensory detail (steaming, clinging silkily)
in a single sentence, matching the judge order deliciousness > practicality >
vividness.

## Gate evidence

- Round 1: 30 candidates judged pairwise (15 pairs, scored deliciousness /
  practicality / vividness), including generic egg, chili-crisp, cheese and
  peanut-butter controls. Semifinal: mayonnaise emulsion, kimchi, miso,
  garlic oil.
- Round 2: 8 challengers against the semifinalists (Japanese mayonnaise,
  simmered kimchi, tempered miso, brown butter, furikake, pulled pork,
  tempered mayonnaise, garlic-scallion oil). Brand mayonnaise and tempering
  steps lost on practicality; brown butter needed a pan.
- Round 3: 4 wording variants of the winner; the submitted line won on the
  shortest vivid arc (steaming -> milky, savory and tonkotsu-rich -> clinging
  silkily) with practicality explicit in "a spoonful".

42 lines judged total. Prior-edition lines and the generic field were
comparator only, not copied or reused.

## Run

```sh
node main.ts            # writes /output/entry.txt
ENTRY_OUTPUT=/tmp/entry.txt node main.ts
```

No dependencies. `main.ts` throws if the entry is not exactly 134 characters.
