import { levelTimes, RARITY, SLOT_OF } from './data';
import { stream } from './rng';
import type { ItemSpec, Kind, Stat, Trait } from './types';

/**
 * What an item can do. A kind has a few numbers. Level and rarity raise the main ones; the item's own roll then takes a
 * little from one and gives it to another, so two of a kind at one level feel different and neither is simply better.
 */
interface Line {
  id: string;
  label: string;
  unit: string;
  base: number;
  /** How much of the item's strength goes into this number (0: it only moves with the roll). */
  grows: number;
  /** False when less is better: strength makes it smaller. */
  more?: boolean;
  /** Decimals shown. */
  fine?: number;
}

const line = (id: string, label: string, unit: string, base: number, grows: number, more = true, fine = 0): Line => ({ id, label, unit, base, grows, more, fine });

const gun = (damage: number, shots: number, mag: number, reload: number, range: number): Line[] => [
  line('damage', 'Damage', '', damage, 1),
  line('rate', 'Shots a second', '', shots, 0, true, 1),
  line('mag', 'Magazine', '', mag, 0),
  line('reload', 'Reload', 's', reload, 0, false, 1),
  line('range', 'Range', 'm', range, 0),
];

/** The base table: a level 1 common. The guns are Deckfire's five. */
export const BASE: Record<Kind, readonly Line[]> = {
  blaster: gun(13, 6, 14, 0.9, 26),
  scattergun: gun(98, 1.3, 5, 1.5, 10),
  repeater: gun(12, 9, 32, 1.6, 24),
  rail: gun(90, 1, 3, 1.9, 45),
  launcher: gun(85, 0.9, 3, 2.2, 30),
  helmet: [line('armor', 'Armor', '', 10, 1), line('headshot', 'Head shots hurt less', '%', 10, 0.5)],
  armor: [line('armor', 'Armor', '', 26, 1), line('speed', 'Speed', '%', -4, 0)],
  boots: [line('armor', 'Armor', '', 6, 1), line('speed', 'Speed', '%', 4, 0.5)],
  shield: [line('shield', 'Shield', '', 25, 1), line('recharge', 'Recharge a second', '', 5, 0.5, true, 1), line('delay', 'Starts after', 's', 4, 0, false, 1)],
  medkit: [line('heal', 'Heals', '', 40, 1)],
  stim: [line('speed', 'Speed', '%', 25, 0.4), line('time', 'Lasts', 's', 6, 0.4, true, 1)],
  cell: [line('shield', 'Shield', '', 40, 1)],
  grenade: [line('damage', 'Damage', '', 70, 1), line('blast', 'Blast', 'm', 3, 0.2, true, 1)],
};

/** A trait is a named push on one number, already counted in the number shown. */
interface TraitRule extends Trait {
  on: string;
  times: number;
  /** Only for these slots. */
  slots: readonly string[];
}

const guns = ['main', 'side'] as const;
export const TRAITS: readonly TraitRule[] = [
  { id: 'quickhands', name: 'Quick hands', text: 'Reloads a quarter faster', on: 'reload', times: 0.75, slots: guns },
  { id: 'deepmag', name: 'Deep magazine', text: 'A third more shots', on: 'mag', times: 1.34, slots: guns },
  { id: 'longbore', name: 'Long bore', text: 'Reaches a quarter farther', on: 'range', times: 1.25, slots: guns },
  { id: 'hotload', name: 'Hot load', text: 'Hits a tenth harder', on: 'damage', times: 1.1, slots: guns },
  { id: 'lighttrigger', name: 'Light trigger', text: 'Fires a tenth faster', on: 'rate', times: 1.1, slots: guns },
  { id: 'layered', name: 'Layered', text: 'An eighth more armor', on: 'armor', times: 1.125, slots: ['head', 'body', 'feet'] },
  { id: 'padded', name: 'Padded crown', text: 'Head shots hurt a third less again', on: 'headshot', times: 1.34, slots: ['head'] },
  { id: 'featherweight', name: 'Featherweight', text: 'Half the weight', on: 'speed', times: 0.5, slots: ['body'] },
  { id: 'springsole', name: 'Spring sole', text: 'Half as fast again', on: 'speed', times: 1.5, slots: ['feet'] },
  { id: 'deepwell', name: 'Deep well', text: 'A fifth more shield', on: 'shield', times: 1.2, slots: ['shield'] },
  { id: 'quickcoil', name: 'Quick coil', text: 'Recharges a third faster', on: 'recharge', times: 1.34, slots: ['shield'] },
  { id: 'eager', name: 'Eager', text: 'Starts again a quarter sooner', on: 'delay', times: 0.75, slots: ['shield'] },
];

const tidy = (value: number, fine: number) => Number(value.toFixed(fine));

export function numbers(spec: ItemSpec): { stats: Stat[]; traits: TraitRule[]; times: number } {
  const lines = BASE[spec.kind];
  const strength = levelTimes(spec.level) * RARITY[spec.rarity].times;
  const slot = SLOT_OF[spec.kind];

  const picks = stream(spec.seed, 'traits');
  const pool = TRAITS.filter((trait) => trait.slots.includes(slot));
  const traits: TraitRule[] = [];
  while (pool.length && traits.length < RARITY[spec.rarity].traits) traits.push(pool.splice(Math.floor(picks.next() * pool.length), 1)[0]!);

  // The roll: a share up to a tenth, given to one number and taken from the next one along
  const rng = stream(spec.seed, 'numbers');
  const push = lines.map(() => 1);
  if (lines.length > 1) {
    const from = rng.int(0, lines.length - 1);
    const to = (from + rng.int(1, lines.length - 1)) % lines.length;
    const share = rng.range(0, 0.1);
    push[from] = 1 - share;
    push[to] = 1 + share;
  }

  const stats = lines.map((row, i): Stat => {
    const better = (1 + (strength - 1) * row.grows) * push[i]!;
    let times = row.more === false || row.base < 0 ? 1 / better : better;
    traits.forEach((trait) => trait.on === row.id && (times *= trait.times));
    const value = tidy(row.base * times, row.fine ?? 0);
    return { id: row.id, label: row.label, value, unit: row.unit, more: row.more !== false, times: tidy(times, 3) };
  });
  return { stats, traits, times: 1 + traits.length * 0.03 };
}
