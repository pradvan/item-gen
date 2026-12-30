import { KINDS, MAX_LEVEL, RARITIES, SIDES } from './data';
import type { ItemSpec } from './types';

/**
 * An item as one short word: `1.repeater.12.rare.corp.k3f9x2`. The first number is the generation. When a change would
 * make old codes give something else, the change goes into a new generation and generation 1 keeps what it gives.
 */
export const GENERATION = 1;

export function toCode(spec: ItemSpec): string {
  return [GENERATION, spec.kind, spec.level, spec.rarity, spec.side, (spec.seed >>> 0).toString(36)].join('.');
}

/** The spec of a code, or null when it is not one: for codes that come from outside. */
export function readCode(code: unknown): ItemSpec | null {
  if (typeof code !== 'string' || code.length > 64) return null;
  const parts = code.split('.');
  if (parts.length !== 6) return null;
  const [generation, kind, level, rarity, side, seed] = parts as [string, string, string, string, string, string];
  const number = parseInt(seed, 36);
  const spec = { kind, level: Number(level), rarity, side, seed: number } as ItemSpec;
  const known =
    generation === String(GENERATION) && (KINDS as readonly string[]).includes(kind) && (RARITIES as readonly string[]).includes(rarity) && (SIDES as readonly string[]).includes(side) &&
    Number.isInteger(spec.level) && spec.level >= 1 && spec.level <= MAX_LEVEL && Number.isInteger(number) && number >= 0 && number <= 0xffffffff;
  // (one item, one code: "01" for a level or a seed in capitals is not it)
  return known && toCode(spec) === code ? spec : null;
}

export function fromCode(code: string): ItemSpec {
  const spec = readCode(code);
  if (!spec) throw new Error(`item-gen: "${String(code).slice(0, 80)}" is not an item`);
  return spec;
}
