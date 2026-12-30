import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import * as G from '../src/index';

const seeds = Array.from({ length: 300 }, (_, i) => G.hash(`test ${i}`));
const every = G.KINDS.flatMap((kind) => G.SIDES.map((side) => ({ kind, side })));

describe('an item', () => {
  it('is the same item for the same code, and its code gives it back', () => {
    seeds.forEach((seed, i) => {
      const a = G.roll({ seed, level: 1 + (i % 30) });
      expect(G.item(a.code)).toEqual(a);
      expect(G.picture(a.code)).toEqual(G.picture(a));
    });
  });

  it('never changes: items on record still come out as they did', () => {
    // (written by scripts/record.mjs. A failure here means saved items in somebody's game would change: do not rewrite
    //  the file, put the change in a new generation or in a stream of its own)
    const record = JSON.parse(readFileSync(new URL('./record.json', import.meta.url), 'utf8')) as { code: string; print: number }[];
    expect(record.length).toBeGreaterThan(100);
    record.forEach(({ code, print }) => expect(G.hash(JSON.stringify([G.item(code), G.picture(code), G.held(code)])), code).toBe(print));
  });

  it('turns away what is not a code', () => {
    ['', 'x', '1.repeater.12.rare.corp', '2.repeater.12.rare.corp.a', '1.repeater.31.rare.corp.a', '1.repeater.0.rare.corp.a', '1.repeater.01.rare.corp.a', '1.sword.1.rare.corp.a', '1.repeater.1.rare.corp.A', '1.repeater.1.rare.corp.zzzzzzzz', '1.repeater.1.constructor.corp.a', null, 7, {}].forEach((code) => expect(G.readCode(code)).toBeNull());
    expect(() => G.item('nonsense')).toThrow(/not an item/);
  });

  it('gets better with level and with rarity', () => {
    G.KINDS.forEach((kind) => {
      const main = (level: number, rarity: G.Rarity) => { let sum = 0; for (const seed of seeds.slice(0, 60)) sum += G.item({ kind, seed, level, rarity, side: 'corp' }).stats[0]!.value; return sum; };
      expect(main(30, 'common')).toBeGreaterThan(main(1, 'common') * 1.15);
      if (kind !== 'stim') expect(main(10, 'legendary')).toBeGreaterThan(main(10, 'common') * 1.15);
      const power = G.RARITIES.map((rarity) => G.item({ kind, seed: 5, level: 10, rarity, side: 'corp' }).power);
      expect([...power].sort((a, b) => a - b)).toEqual(power);
    });
  });

  it('sells for less than it costs, and has the traits its rarity says', () => {
    seeds.forEach((seed) => {
      const a = G.roll({ seed, level: 1 + (seed % 30), luck: 5 });
      expect(a.sells).toBeLessThan(a.price);
      if (G.isPocket(a.kind)) expect(['common', 'uncommon', 'rare']).toContain(a.rarity);
      else expect(a.traits).toHaveLength(Math.min(G.RARITY[a.rarity].traits, G.TRAITS.filter((trait) => trait.slots.includes(a.slot)).length));
      a.stats.forEach((stat) => expect(Number.isFinite(stat.value) && stat.value !== 0, `${a.code} ${stat.id}`).toBe(true));
      expect(a.words + a.name).not.toMatch(/\u2014/);
    });
  });

  it('falls by its weights: most are common, a legendary is rare', () => {
    const count: Record<string, number> = {};
    for (let i = 0; i < 6000; i++) { const { rarity } = G.roll({ seed: i, kind: 'repeater' }); count[rarity] = (count[rarity] ?? 0) + 1; }
    expect(count.common! / 6000).toBeGreaterThan(0.56);
    expect(count.common! / 6000).toBeLessThan(0.64);
    expect(count.legendary! / 6000).toBeGreaterThan(0.005);
    expect(count.legendary! / 6000).toBeLessThan(0.016);
  });

  it('says what is better and what is worse than what you wear', () => {
    const plain = G.item({ kind: 'repeater', seed: 9, level: 1, rarity: 'common', side: 'corp' });
    const better = G.item({ kind: 'repeater', seed: 9, level: 20, rarity: 'common', side: 'corp' });
    expect(G.compare(better, plain).find(({ id }) => id === 'damage')).toMatchObject({ verdict: 1 });
    expect(G.compare(plain, better).find(({ id }) => id === 'damage')).toMatchObject({ verdict: -1 });
    expect(G.compare(plain, plain).every(({ verdict }) => verdict === 0)).toBe(true);
    const quick = { ...plain, stats: plain.stats.map((stat) => (stat.id === 'reload' ? { ...stat, value: 0.5 } : stat)) };
    expect(G.compare(quick, plain).find(({ id }) => id === 'reload')!.verdict).toBe(1);
  });
});

describe('the pictures', () => {
  it('are 32 square, whole, lined all round and never cut at the edge', () => {
    every.forEach(({ kind, side }) =>
      seeds.slice(0, 40).forEach((seed) => {
        const art = G.picture({ kind, side, seed, level: 1, rarity: 'common' });
        expect(art.rows).toHaveLength(32);
        const line = art.pal.indexOf('#0b0d10').toString(36);
        let filled = 0;
        art.rows.forEach((row, y) => {
          expect(row).toHaveLength(32);
          Array.from(row).forEach((key, x) => {
            if (key === '.') return;
            filled++;
            expect(Number.parseInt(key, 36)).toBeLessThan(art.pal.length);
            // what touches the clear is the line, and what is at the edge is too
            if (key !== line) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) expect(art.rows[y + dy]?.[x + dx] ?? '.', `${kind} ${side} ${seed}`).not.toBe('.');
          });
        });
        expect(filled).toBeGreaterThan(60);
      }),
    );
  });

  it('differ: a kind has many shapes', () => {
    G.KINDS.forEach((kind) => {
      const shapes = new Set(seeds.map((seed) => G.picture({ kind, seed, side: 'corp', level: 1, rarity: 'common' }).rows.join().replace(/[0-9a-z]/g, '#')));
      expect(shapes.size, kind).toBeGreaterThan(G.isGun(kind) ? 40 : 1);
    });
  });

  it('a gun in the hand is short, sound, and gripped inside its art', () => {
    G.GUNS.forEach((kind) =>
      seeds.slice(0, 30).forEach((seed) => {
        const art = G.held({ kind, seed, side: 'nomads', level: 1, rarity: 'common' })!;
        expect(new Set(art.rows.map((row) => row.length)).size).toBe(1);
        expect(art.rows[0]!.length).toBeLessThanOrEqual(11);
        expect(art.gripX).toBeLessThan(art.rows[0]!.length);
        expect(art.gripY).toBeLessThan(art.rows.length);
      }),
    );
    expect(G.held({ kind: 'armor', seed: 1, side: 'corp', level: 1, rarity: 'common' })).toBeNull();
    expect(G.worn({ kind: 'armor', seed: 1, side: 'corp', level: 1, rarity: 'common' })!.main).toMatch(/^#/);
  });
});

describe('people and places', () => {
  it('the same person carries the same things, each in its place', () => {
    G.ROLES.forEach((role) =>
      seeds.slice(0, 40).forEach((seed) => {
        const who = { seed, role, side: 'pirates' as const, level: 9 };
        const kit = G.kitFor(who);
        expect(G.kitFor(who)).toEqual(kit);
        Object.entries(kit).forEach(([slot, it]) => { expect(it.slot).toBe(slot); expect(it.level).toBeGreaterThanOrEqual(4); expect(it.level).toBeLessThanOrEqual(16); });
      }),
    );
  });

  it('a soldier is armed, a civilian mostly is not, and a boss has the best', () => {
    const kits = (role: G.Role) => seeds.map((seed) => G.kitFor({ seed, role, side: 'corp', level: 10 }));
    const mean = (list: G.Kit[]) => list.reduce((sum, kit) => sum + (kit.main?.power ?? 0), 0) / list.length;
    expect(kits('soldier').every((kit) => kit.main && kit.body)).toBe(true);
    expect(kits('civilian').filter((kit) => kit.side).length).toBeLessThan(seeds.length / 3);
    expect(kits('civilian').some((kit) => kit.main)).toBe(false);
    expect(mean(kits('boss'))).toBeGreaterThan(mean(kits('soldier')));
  });

  it('a rough place is a higher level than a quiet one, always the same one', () => {
    seeds.forEach((seed) => { expect(G.levelOf(seed, 1)).toBeGreaterThan(G.levelOf(seed, 0.2)); expect(G.levelOf(seed, 0.5)).toBe(G.levelOf(seed, 0.5)); });
  });

  it('a shop has the same shelf all day and another the next', () => {
    const shelf = (day: number) => G.stockOf({ seed: 7, day, level: 5, side: 'nomads', kinds: G.GUNS, count: 8 }).map(({ code }) => code);
    expect(shelf(1)).toEqual(shelf(1));
    expect(shelf(1)).not.toEqual(shelf(2));
  });
});
