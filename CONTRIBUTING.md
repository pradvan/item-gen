# Contributing to item-gen

Thank you for wanting to help. Bug reports, ideas, new parts and pull requests are all welcome.

## Getting set up

```
npm install
npm run dev        # the Item Studio
npm test           # run npm run bundle first after changing src/
npm run images     # redraw the README pictures in docs/
```

## How the code is laid out

- `src/art/guns.ts` holds the gun parts, `src/art/gear.ts` the rest: rows of letters, one a pixel. `src/art/grid.ts` says what each letter paints.
- `src/data.ts` holds the kinds, rarities, makers and their paint. `src/stats.ts` holds the numbers and the traits.
- `src/item.ts` puts an item together, `src/draw.ts` its pictures, `src/kit.ts` people and shops.

## The rules that keep it working

- **Old items never change.** People have them saved. `test/record.json` holds items as they came out; if your change breaks that test, do not rewrite the file. A new part in a list changes what old seeds pick, so new parts go in with a new generation (`src/code.ts`).
- **Determinism.** Use a `stream` with a word of its own for each new choice. Never `Math.random` or the clock.
- **The pixel style.** Whole pixels, light from the top left. Do not draw the dark outline: it is put on last.
- A new kind goes on record with `node scripts/record.mjs`, which only adds.
- Look at what you changed: `npm run images` and check it by eye.
