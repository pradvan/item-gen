# item-gen

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**A pixel art procedural generator for game items.** Guns, helmets, armor, boots, shields and pocket things: every one is put together from parts hand-crafted pixel by pixel, with a name, a maker, numbers, a rarity and traits, all from a seed. One file, no dependencies.

![Thirty-nine items: every kind, by six makers' styles, with their rarity as a coloured line](docs/hero.png)

**[Try it in your browser](https://radvangames.com/tools/item-gen/lab?utm_source=github&utm_medium=referral&utm_campaign=item-gen-readme)**: the Item Studio, no install. Roll an item, pick its kind, maker, level and rarity, dress a person, stock a shop, and download a PNG.

**Use it**: copy [`bundle/item-gen.js`](bundle/item-gen.js) into your game. Nothing to install, MIT.

```js
import { roll, picture, draw } from './item-gen.js';

const loot = roll({ seed: 1234, level: 8 });   // name, line, stats, traits, power, price
draw(ctx, picture(loot), 0, 0, 4);             // 32 x 32 pixels, here at 4 times
save(loot.code);                               // "1.repeater.8.rare.corp.k3f9x2": the whole item in one short word
```

One of my pixel art kits: [avatar-gen](https://github.com/pradvan/avatar-gen) draws the people who carry these, [ship-gen](https://github.com/pradvan/ship-gen) the ships they come on and [cockpit-gen](https://github.com/pradvan/cockpit-gen) the cockpits they fly from. All of them are on [radvangames.com/tools](https://radvangames.com/tools?utm_source=github&utm_medium=referral&utm_campaign=item-gen-readme).

## What it makes

**Guns.** Five classes: blaster, scattergun, repeater, rail and launcher. A stock, a body, a barrel, a magazine, a grip and a sight are picked by the seed and always line up.

![Sixty guns, no two alike](docs/guns.png)

**What you wear and what you carry.** Helmets, armor, boots and shields, then med packs, stims, shield cells and grenades.

![Forty-eight pieces of gear](docs/gear.png)

**Small ones for the hand.** `held(item)` gives the gun as a 16 pixel person holds it, at most eleven pixels long, with its grip and its muzzle. It is the shape avatar-gen's `HeldItem` draws in 16 directions.

**Numbers that mean something.** Level and rarity raise the main number. The item's own roll takes a little from one number and gives it to another, so two repeaters of one level feel different. A trait is a named push on one number, already counted in what you see.

**What people carry.** `kitFor({ seed, role, side, level })` equips a guard, a keeper, a raider or a boss from their own seed. The same person has the same things on every visit, and you store nothing.

![A row for each of five people: a guard, a raider, a keeper, a soldier and a boss](docs/people.png)

**What a shop sells.** `stockOf({ seed, day, level, side, kinds, count })` fills a shelf: the same one for everybody all day, another tomorrow.

## Try it

```
git clone https://github.com/pradvan/item-gen.git
cd item-gen
npm install
npm run dev
```

The Item Studio opens in your browser: roll, choose a kind, a maker, a level and a rarity, equip a person, look in a shop, download a picture. The address holds the item, so a link shows it to somebody else.

## Use it in a game

| Call | Gives |
|---|---|
| `roll({ seed, kind, level, rarity, side, luck })` | A new item. Only `seed` is needed |
| `item(code)` | The item of a code: save the code, not the item |
| `readCode(code)` | What the code says, or `null` if it is not one: use it on anything that comes from outside |
| `picture(item)`, `held(item)`, `worn(item)` | Art as rows and a palette, or the colours of a worn piece |
| `draw(ctx, art, x, y, scale, dim)` | Puts art on any canvas |
| `compare(next, worn)` | What gets better and what gets worse, number by number |
| `kitFor(person)`, `levelOf(seed, rough)`, `stockOf(shop)` | People, places and shops |

Your game has its own balance? Every stat carries `times`, how it stands against a plain level 1 item. Multiply your own table by it.

In a multiplayer game, let the server roll. The page only needs the code.

## Rules it keeps

- **The same code gives the same item, forever.** Items on record are checked by a test. A change that would alter them goes into a new generation, and old codes stay what they were.
- **Whole pixels.** Light from the top left, one dark line round everything, never a turned or smoothed picture.
- **No clock and no `Math.random`.** The same seed gives the same item on every machine.
- **No dependencies**, and no canvas until you draw.

## Games made with item-gen

These are my own games. Play one to see what the kit does in a real game.

| Game | What item-gen does in it | Play |
|---|---|---|
| **[Deckfire](https://multipirates.com/deckfire/about?utm_source=github&utm_medium=referral&utm_campaign=item-gen-readme)** | Every gun, helmet, armor, shield and pocket item in a match, and what falls after it | Free, in the browser |
| **[MultiPirates](https://multipirates.com/canopy-down?utm_source=github&utm_medium=referral&utm_campaign=item-gen-readme)** | What the people on the street and the crew at the dock wear and carry | Free, in the browser |

## Why this exists

My games needed loot: something to find, compare, equip and sell, that looks like it was drawn for that game. I make it myself, and Claude helps me build it faster. Several of my games want the same guns, so here it is on its own. Use it, take it apart, tell me what is missing.

## Roadmap

- Ship parts: guns, engines, plating.
- Blades and tools.
- Makers of your own.

Ideas beyond these are welcome: open an issue.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Issues, ideas and pull requests are all welcome.

## If you use it

It is free, for any game or app, free or paid. If item-gen ends up in yours, I would love a shout-out and a link back:

```
Items by item-gen (https://github.com/pradvan/item-gen), by Philip Radvan, Rad Van Games (https://radvangames.com)
```

The licence does not make you do it (it only asks you to keep the copyright notice), but it helps other game makers find the kit. And please show me what you make: open an issue with a screenshot, or tag [@aiwithphil](https://x.com/aiwithphil) on X.

## Who makes this

I'm Philip Radvan. [Rad Van Games](https://radvangames.com/?utm_source=github&utm_medium=referral&utm_campaign=item-gen-readme) is my game studio, and [MultiPirates](https://multipirates.com/?utm_source=github&utm_medium=referral&utm_campaign=item-gen-readme) is the universe most of my games share. I make item-gen for my own games and give it away.

## Licence

[MIT](LICENSE), by Philip Radvan. Use it in anything, free or commercial; keep the copyright notice.
