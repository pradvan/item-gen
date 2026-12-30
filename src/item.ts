import { GUNS, KIND_NAME, KINDS, LOOKS, MAKERS, MAX_LEVEL, RARITIES, RARITY, SIDES, SLOT_OF, levelTimes, type MakerLook } from './data';
import { fromCode, toCode } from './code';
import { numbers, TRAITS } from './stats';
import { OWN_NAMES, WORDS, type WordKind } from './words';
import { stream } from './rng';
import type { GunKind, Item, ItemSpec, Kind, Rarity, Side } from './types';

export const isGun = (kind: Kind): kind is GunKind => (GUNS as readonly Kind[]).includes(kind);
export const isPocket = (kind: Kind): boolean => SLOT_OF[kind] === 'pocket';

const clean = (spec: ItemSpec): ItemSpec => ({ ...spec, seed: spec.seed >>> 0, level: Math.max(1, Math.min(MAX_LEVEL, Math.round(spec.level) || 1)) });

/** The paint of an item: one of its maker's. */
export function lookOf(spec: ItemSpec): MakerLook {
  return stream(spec.seed, 'paint').pick(LOOKS[spec.side]);
}

/** The whole item from its spec or its code. The same one gives the same item, always. */
export function item(from: ItemSpec | string): Item {
  const spec = typeof from === 'string' ? fromCode(from) : clean(from);
  const { kind, seed, level, rarity, side } = spec;
  const rng = stream(seed, 'plate');
  const maker = rng.pick(MAKERS[side]);
  const model = `${maker.mark}-${rng.int(1, 9)}${rng.int(0, 9)}${rng.chance(0.3) ? rng.pick(['A', 'B', 'C', 'S', 'X']) : ''}`;
  const word: WordKind = isGun(kind) ? 'gun' : isPocket(kind) ? 'pocket' : 'worn';
  const own = (rarity === 'epic' || rarity === 'legendary') && !isPocket(kind);
  const name = own ? stream(seed, 'name').pick(OWN_NAMES[word === 'gun' ? 'gun' : 'worn']) : isPocket(kind) ? `${maker.name} ${KIND_NAME[kind].toLowerCase()}` : `${maker.name} ${model}`;
  const { stats, traits, times } = numbers(spec);
  const power = Math.round(10 * levelTimes(level) * RARITY[rarity].times * times);
  const price = Math.max(2, Math.round((isPocket(kind) ? 4 : 22) * levelTimes(level) ** 2 * RARITY[rarity].price));
  return {
    ...spec,
    code: toCode(spec),
    slot: SLOT_OF[kind],
    name,
    line: `${RARITY[rarity].name} ${KIND_NAME[kind].toLowerCase()}, level ${level}`,
    maker: maker.name,
    words: stream(seed, 'words').pick(WORDS[word]),
    stats,
    traits: traits.map(({ id, name: label, text }) => ({ id, name: label, text })),
    power,
    price,
    sells: Math.max(1, Math.floor(price / 4)),
    stack: isPocket(kind) ? 10 : 1,
  };
}

export interface RollWish {
  seed: number;
  /** One kind, or a list to choose from. Left out: anything. */
  kind?: Kind | readonly Kind[];
  level?: number;
  rarity?: Rarity;
  side?: Side;
  /** Above 1 rare things fall more often (a boss, a hard world). */
  luck?: number;
}

/** What falls: a new item for a seed. Everything not asked for is the seed's to say. */
export function roll(wish: RollWish): Item {
  const rng = stream(wish.seed, 'roll');
  const kinds = wish.kind === undefined ? KINDS : typeof wish.kind === 'string' ? [wish.kind] : wish.kind;
  const kind = rng.pick(kinds);
  const luck = Math.max(0, wish.luck ?? 1);
  const table = Object.fromEntries(RARITIES.map((id, i) => [id, RARITY[id].weight * (i ? luck : 1)])) as Record<Rarity, number>;
  const rolled = rng.weighted(table);
  const side = rng.pick(SIDES);
  const seed = Math.floor(rng.next() * 0x100000000);
  // (pocket things have no epics: a med pack is a med pack)
  const rarity = wish.rarity ?? (isPocket(kind) && RARITIES.indexOf(rolled) > 2 ? 'rare' : rolled);
  return item({ kind, seed, level: wish.level ?? 1, rarity, side: wish.side ?? side });
}

export interface Difference {
  id: string;
  label: string;
  unit: string;
  from: number;
  to: number;
  /** Better, worse or the same for whoever wears it. */
  verdict: 1 | 0 | -1;
}

/** What changes when `next` takes the place of `worn` (or of nothing). */
export function compare(next: Item, worn: Item | null): Difference[] {
  return next.stats.map((stat) => {
    const other = worn?.stats.find(({ id }) => id === stat.id);
    const from = other ? other.value : 0;
    const gain = stat.value === from ? 0 : stat.value > from === stat.more ? 1 : -1;
    return { id: stat.id, label: stat.label, unit: stat.unit, from, to: stat.value, verdict: gain as 1 | 0 | -1 };
  });
}

export { TRAITS };
