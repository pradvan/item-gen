import { item, roll } from './item';
import { MAX_LEVEL } from './data';
import { stream } from './rng';
import type { GunKind, Item, Rarity, Side, Slot } from './types';

/**
 * What a person carries, from who they are. A keeper, a guard, a raider: give their own seed, what they do, their side
 * and how rough the place is, and they have the same things on every visit and in every game. Nothing is stored.
 */
export type Role = 'civilian' | 'keeper' | 'medic' | 'trader' | 'guard' | 'soldier' | 'raider' | 'boss';

interface Habit {
  /** How likely each slot is filled. */
  has: Partial<Record<Slot, number>>;
  main: Partial<Record<GunKind, number>>;
  /** Their gear against the level of the place. */
  above: number;
  luck: number;
}

const HABITS: Record<Role, Habit> = {
  civilian: { has: { side: 0.15, feet: 0.4, pocket: 0.3 }, main: {}, above: -2, luck: 0.4 },
  keeper: { has: { main: 0.35, side: 0.7, body: 0.25, pocket: 0.6 }, main: { scattergun: 6, repeater: 1 }, above: 0, luck: 1 },
  medic: { has: { side: 0.5, head: 0.2, body: 0.4, feet: 0.6, pocket: 1 }, main: {}, above: 0, luck: 0.8 },
  trader: { has: { main: 0.15, side: 0.8, body: 0.3, feet: 0.7, shield: 0.3, pocket: 0.8 }, main: { scattergun: 2, repeater: 2, rail: 1 }, above: 1, luck: 1.6 },
  guard: { has: { main: 0.75, side: 1, head: 0.8, body: 0.95, feet: 0.9, shield: 0.25, pocket: 0.4 }, main: { repeater: 5, scattergun: 3, rail: 1 }, above: 1, luck: 0.8 },
  soldier: { has: { main: 1, side: 0.8, head: 1, body: 1, feet: 1, shield: 0.4, pocket: 0.7 }, main: { repeater: 6, rail: 2, scattergun: 1, launcher: 1 }, above: 2, luck: 1 },
  raider: { has: { main: 0.7, side: 1, head: 0.4, body: 0.6, feet: 0.7, shield: 0.15, pocket: 0.5 }, main: { scattergun: 5, repeater: 3, launcher: 1 }, above: 1, luck: 1.2 },
  boss: { has: { main: 1, side: 1, head: 0.8, body: 1, feet: 1, shield: 1, pocket: 1 }, main: { launcher: 3, rail: 3, repeater: 3, scattergun: 2 }, above: 4, luck: 6 },
};

export const ROLES = Object.keys(HABITS) as Role[];
const ORDER: readonly Slot[] = ['main', 'side', 'head', 'body', 'feet', 'shield', 'pocket'];

export interface Person {
  /** Their own seed: the address of the house and their place in it, their face's seed, anything that never changes. */
  seed: number;
  role: Role;
  side: Side;
  /** How rough the place is, 1 to 30: `levelOf` gives one for a place. */
  level: number;
}

export type Kit = Partial<Record<Slot, Item>>;

export function kitFor(person: Person): Kit {
  const habit = HABITS[person.role];
  const kit: Kit = {};
  for (const slot of ORDER) {
    // (each slot from its own stream: a change to one never changes what is in another)
    const rng = stream(person.seed, `kit/${slot}`);
    if (!rng.chance(habit.has[slot] ?? 0)) continue;
    const seed = Math.floor(rng.next() * 0x100000000);
    const level = Math.max(1, Math.min(MAX_LEVEL, Math.round(person.level + habit.above + rng.range(-1.5, 1.5))));
    // Four in five things are of their own side's make
    const side = rng.chance(0.8) ? person.side : undefined;
    const kind = slot === 'main' ? rng.weighted(habit.main) : slot === 'side' ? 'blaster' : slot === 'head' ? 'helmet' : slot === 'body' ? 'armor' : slot === 'feet' ? 'boots' : slot === 'shield' ? 'shield' : rng.pick(person.role === 'medic' ? (['medkit', 'stim'] as const) : (['medkit', 'stim', 'cell', 'grenade'] as const));
    kit[slot] = roll({ seed, kind, level, luck: habit.luck, ...(side ? { side } : {}) });
  }
  return kit;
}

/** The level of a place from its seed and how rough it is (0 a quiet town, 1 a war). Neighbours differ, a place never does. */
export function levelOf(seed: number, rough: number): number {
  const own = stream(seed, 'place').range(-2, 2);
  return Math.max(1, Math.min(MAX_LEVEL, Math.round(1 + Math.max(0, Math.min(1, rough)) * (MAX_LEVEL - 3) + own)));
}

/** What a shop has on its shelves: `day` changes the stock, the same day gives the same shelf to everybody. */
export function stockOf(shop: { seed: number; day: number; level: number; side: Side; kinds: readonly Item['kind'][]; count: number; rarity?: Rarity }): Item[] {
  return Array.from({ length: shop.count }, (_, i) => {
    const rng = stream(shop.seed, `shelf/${shop.day}/${i}`);
    const seed = Math.floor(rng.next() * 0x100000000);
    const level = Math.max(1, Math.min(MAX_LEVEL, shop.level + rng.int(-1, 1)));
    return roll({ seed, kind: shop.kinds, level, ...(rng.chance(0.6) ? { side: shop.side } : {}), ...(shop.rarity ? { rarity: shop.rarity } : {}) });
  });
}
