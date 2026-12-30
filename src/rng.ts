/** Seeded numbers: the same seed gives the same item everywhere. Never Math.random, never the clock. */
export class Rng {
  private a: number;

  constructor(seed: number) {
    this.a = seed >>> 0;
  }

  /** 0 to 1, 1 left out. */
  next(): number {
    this.a = (this.a + 0x6d2b79f5) >>> 0;
    let t = this.a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  range(min: number, max: number): number {
    return min + this.next() * (max - min);
  }

  /** A whole number, both ends included. */
  int(min: number, max: number): number {
    return min + Math.floor(this.next() * (max - min + 1));
  }

  chance(p: number): boolean {
    return this.next() < p;
  }

  pick<T>(list: readonly T[]): T {
    return list[Math.floor(this.next() * list.length)]!;
  }

  /** One key of a table of weights. */
  weighted<K extends string>(table: Readonly<Partial<Record<K, number>>>): K {
    const keys = Object.keys(table) as K[];
    let at = this.next() * keys.reduce((sum, key) => sum + table[key]!, 0);
    for (const key of keys) {
      at -= table[key]!;
      if (at < 0) return key;
    }
    return keys[keys.length - 1]!;
  }
}

/** A seed from words (FNV-1a), so "what it looks like" and "what it can do" draw from different streams. */
export function hash(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 0x01000193);
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b);
  return (h ^ (h >>> 13)) >>> 0;
}

/** The stream of one item for one purpose. A new purpose gets a new word: old items keep what they were. */
export function stream(seed: number, purpose: string): Rng {
  return new Rng(hash(`${seed >>> 0}/${purpose}`));
}
