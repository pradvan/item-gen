import type { GunKind } from '../types';
import type { Rng } from '../rng';
import { Sheet } from './grid';

/**
 * Guns, put together from parts drawn by hand, all pointing right. Every part says which of its rows the barrel runs
 * through (`axis`), so any stock fits any body of the same class, and the line from butt to muzzle is always straight.
 */
interface Part {
  rows: readonly string[];
  axis: number;
}

interface Body extends Part {
  /** Columns: where a sight sits, where the magazine hangs, where the hand is. */
  sight: number;
  mag: number;
  grip: number;
}

const p = (axis: number, ...rows: string[]): Part => ({ axis, rows });
const b = (axis: number, sight: number, mag: number, grip: number, ...rows: string[]): Body => ({ axis, sight, mag, grip, rows });

const GRIPS: readonly Part[] = [
  p(0, 'sSS', 'sSS', '.sS', '.sSS', '.sss'),
  p(0, 'SST', 'sST', 'sSS', 'sSS', 'aaa'),
  p(0, 'sST', '.sS', '.sSS', '..sS', '..ss'),
];

const SIGHTS: readonly Part[] = [
  p(1, 'd..d', 'mmmm'),
  p(2, '.lll.', 'mgGmd', '.d.d.'),
  p(2, 'lmmmmd', 'gmmmmd', '.d..d.'),
  p(1, '..A', 'dmm'),
];

interface Class {
  stocks: readonly Part[];
  bodies: readonly Body[];
  barrels: readonly Part[];
  mags: readonly Part[];
  sights: number;
}

const CLASSES: Record<GunKind, Class> = {
  // A pistol: no stock, a short body, something bright at the front
  blaster: {
    stocks: [],
    bodies: [
      b(2, 2, 6, 1, 'llllllllh.', 'mmmmmmmmml', 'mmmaAAammm', 'dddddddddd', '.dd...dd..'),
      b(2, 3, 6, 1, '..lllllhh..', '.mmmmmmmmll', 'mmmgGgGgmmm', 'mmdddddddd.', 'dd.........'),
      b(3, 1, 7, 2, '.hhhhh......', 'lllllllllll.', 'mmmmmmmmmmml', 'mmaaaaAAAmmm', 'dddddddddd..', '..ddd.......'),
      b(2, 2, 5, 1, 'lllll..ll', 'mmmmmmmmmm', 'mSSSSmmgGm', 'ddddddddd.'),
    ],
    barrels: [
      p(1, 'llld', 'mmgG', 'ddda'),
      p(1, 'hhlll', 'gGgGG', 'ddddd'),
      p(1, '.lll.', 'mmmgG', '.ddd.'),
      p(2, '..aA', 'llmmA', 'mmmgG', 'dddmA', '..aa'),
    ],
    mags: [p(0, 'gG', 'gg'), p(0, 'mmm', 'dgd'), p(0, '')],
    sights: 0.45,
  },
  // Short and broad: two barrels, or one wide one, and a drum or a tube of shells
  scattergun: {
    stocks: [
      p(1, 'SSSSS.', 'sSSSSS', 'sSSSss', 'sSSs..', 'ss....'),
      p(1, '.TTSSS', 'TSSSSS', 'sSSsss', 'sSs...'),
      p(1, 'mm....', 'dmmmmm', 'dm....', 'dmm...', 'ddd...'),
    ],
    bodies: [
      b(2, 2, 5, 1, 'lllllllll.', 'mmmmmmmmml', 'mmmaaammmm', 'dddddddddd', '.ddd......'),
      b(2, 3, 5, 1, '.hllllllh.', 'mmmmmmmmmm', 'mAAmSSSSmm', 'mddddddddd', 'dd........'),
      b(3, 2, 4, 1, '..lll.....', 'llllllllll', 'mmmmmmmmmm', 'mmgmgmgmmm', 'dddddddddd'),
    ],
    barrels: [
      p(2, 'llllllllll', 'mmmmmmmmmo', 'dddddddddd', 'lllllllllo', 'mmmmmmmmmm'),
      p(2, 'hhhhhhhhll', 'mmmmmmmmmm', 'SSSSSmmmmo', 'sssssddddm', '.....ddddd'),
      p(2, '........aA', 'lllllllllA', 'mmmmmmmmoo', 'ddTSSSSddA', '..sssss.aa'),
      p(2, '.......ll', 'hllllllmm', 'mmmmmmmgG', 'dddddddmm', '.ssss..dd'),
    ],
    mags: [p(0, '.dmmd.', 'dmAAmd', 'dmaamd', '.dddd.'), p(0, 'dSSd', 'dssd'), p(0, 'rwrwr', 'rwrwr')],
    sights: 0.25,
  },
  // A long body, a big magazine, a vented shroud
  repeater: {
    stocks: [
      p(1, 'mmmmm.', 'dmmmmm', 'dm..dd', 'dm....', 'dd....'),
      p(1, 'llmmmm', 'dSSSSm', 'dSSsdd', 'ddd...'),
      p(1, 'd.....', 'dmmmmm', 'd.....', 'd.....'),
    ],
    bodies: [
      b(2, 3, 5, 1, 'llllllllll', 'mmmmmmmmml', 'mmaAAmmmmm', 'dddddddddd', 'dddd...dd.'),
      b(2, 2, 5, 1, '.lllllllhh', 'mmmmmmmmmm', 'mdmdmdmgGm', 'mmmmmmmmmm', 'dddddddddd'),
      b(3, 3, 6, 1, '...dddd...', 'hlllllllll', 'mmmmmmmmmm', 'mmmmAAAAmm', 'dddddddddd', '.ddd......'),
    ],
    barrels: [
      p(1, 'lllllll..', 'mdmdmdmll', 'ddddddd..'),
      p(1, 'hlhlhlh...', 'mmmmmmmmdd', 'SSSSSdd...', 'sssss.....'),
      p(2, '.......A.', 'llllllllm', 'mdmdmdmmo', 'dddddddam', '.......a.'),
      p(1, 'llllllll', 'mmmmmmmo', 'llllllll', 'mmmmmmmo', 'dddddddd'),
    ],
    mags: [
      p(0, 'mmm', 'mml', '.mml', '.mml', '..dd'),
      p(0, '.mmmm.', 'mmaamm', 'maAAam', 'mmaamm', '.dddd.'),
      p(0, 'mmml', 'mgGl', 'mgGl', 'dddd'),
      p(0, 'SSS', 'SST', 'SST', 'SST', 'sss'),
    ],
    sights: 0.6,
  },
  // Long and thin, coils along the barrel, light between them
  rail: {
    stocks: [
      p(1, 'mmmmm', 'dmmmm', 'd..dd', 'dd...'),
      p(1, 'SSSmm', 'sSSSm', 'ssss.'),
      p(1, 'll...', 'mmmmm', 'dd...'),
    ],
    bodies: [
      b(2, 1, 4, 1, '.lllllll', 'mmmmmmml', 'mmgGGgmm', 'dddddddd', '.dd.....'),
      b(2, 1, 4, 1, 'hhhllll.', 'mmmmmmmm', 'mAAAmgGm', 'dddddddd'),
      b(2, 2, 4, 1, 'll....ll', 'mmmmmmmm', 'mmaaaamm', 'ddddddd.'),
    ],
    barrels: [
      p(1, 'lmlmlmlmlm.l', 'gGgGgGgGgGgG', 'dmdmdmdmdm.d'),
      p(1, 'llllllllllll', 'g.gGg.gGg.gG', 'dddddddddddd'),
      p(2, 'A...A...A...', 'mmmmmmmmmmml', 'gggGgggGgggG', 'dddddddddddd', 'a...a...a...'),
      p(1, 'hllll.......', 'mmmmmmmmmmgG', 'ddddd.......'),
    ],
    mags: [p(0, 'mgm', 'mGm', 'dgd'), p(0, 'AAA', 'aaa'), p(0, 'mm', 'dd')],
    sights: 0.85,
  },
  // A fat tube on the shoulder, its warhead showing
  launcher: {
    stocks: [p(2, 'lm', 'mm', 'oo', 'mm', 'dd'), p(2, '.l.', 'lmm', 'mmm', 'mdd', '.d.'), p(2, 'A.', 'mm', 'mm', 'mm', 'a.')],
    bodies: [
      b(3, 6, 8, 5, 'hhhhhhhhhhhhhh', 'llllllllllllll', 'mmmmmmmmmmmmmm', 'mmmAAAAAAmmmmm', 'mmmmmmmmmmmmmm', 'dddddddddddddd'),
      b(3, 5, 8, 5, '.hhhh....hhhh.', 'llllllllllllll', 'mmmmmmmmmmmmmm', 'SSSSmmmmmmSSSS', 'ssssmmmmmmssss', 'dddddddddddddd'),
      b(3, 6, 9, 5, 'llllllllllll..', 'mmmmmmmmmmmmll', 'mmmmmmmmmmmmmm', 'mwmwmwmmmgGgGm', 'mmmmmmmmmmmmmm', 'dddddddddddd..'),
    ],
    barrels: [
      p(2, 'A.....', 'Arr...', 'orrrw.', 'arr...', 'a.....'),
      p(3, '..ll', 'llmm', 'mmmm', 'mmoo', 'mmoo', 'dddd', '..dd'),
      p(2, 'lAl...', 'mAmr..', 'mAmrrw', 'dadr..', 'dad...'),
      p(2, 'lll', 'mgG', 'mGG', 'mgG', 'ddd'),
    ],
    mags: [p(0, 'sSS', '.sS', '.ss'), p(0, 'mm', 'dd'), p(0, '')],
    sights: 0.7,
  },
};

/** The gun with no line round it yet, and where the hand and the muzzle are on it. */
export function gunSheet(kind: GunKind, rng: Rng): Sheet {
  const parts = CLASSES[kind];
  const sheet = new Sheet(64, 40);
  const axis = 18;
  const stock = parts.stocks.length ? rng.pick(parts.stocks) : null;
  const body = rng.pick(parts.bodies);
  const barrel = rng.pick(parts.barrels);
  const mag = rng.pick(parts.mags);
  const grip = rng.pick(GRIPS);
  const sight = rng.next() < parts.sights ? rng.pick(SIGHTS) : null;
  const left = 12;
  const under = axis - body.axis + body.rows.length - 1;
  sheet.put(grip.rows, left + body.grip, under);
  if (mag.rows[0]) sheet.put(mag.rows, left + body.mag, under);
  if (stock) sheet.put(stock.rows, left - stock.rows[0]!.length, axis - stock.axis);
  sheet.put(barrel.rows, left + body.rows[0]!.length, axis - barrel.axis);
  sheet.put(body.rows, left, axis - body.axis);
  if (sight) sheet.put(sight.rows, left + body.sight, axis - body.axis - sight.axis);
  return sheet;
}

/**
 * The same guns for the hand of a 16 pixel person: one small silhouette a class, in the item's own colours. Longer than
 * eleven pixels reads as a spear.
 */
export const HELD: Record<GunKind, { rows: readonly string[]; gripX: number; gripY: number; muzzle: number }[]> = {
  blaster: [
    { rows: ['.lllgG', 'dmmaA.', '.s....'], gripX: 1, gripY: 1, muzzle: 4 },
    { rows: ['.llmgG', 'smmmmg', '.s....'], gripX: 1, gripY: 1, muzzle: 4 },
  ],
  scattergun: [
    { rows: ['SSlllll.', 'sSmmmmmA', '..sdAA..'], gripX: 2, gripY: 1, muzzle: 5 },
    { rows: ['.Slllllm', 'SSmmmmmo', '..dSSSmm'], gripX: 2, gripY: 1, muzzle: 5 },
  ],
  repeater: [
    { rows: ['.lllllll.', 'dmmAmmdmo', '.sddA....', '...AA....'], gripX: 1, gripY: 1, muzzle: 7 },
    { rows: ['..llllll.', 'SmmmgmmmA', '.s.mm....', '...mm....'], gripX: 1, gripY: 1, muzzle: 7 },
  ],
  rail: [
    { rows: ['.mgmgmg...', 'dmmmmmmmmgG', '.sd........'].map((row) => row.padEnd(11, '.')), gripX: 2, gripY: 1, muzzle: 8 },
    { rows: ['.AA.......l', 'SSmmmgGgGgG', '..s.......d'], gripX: 2, gripY: 1, muzzle: 8 },
  ],
  launcher: [
    { rows: ['olllllll', 'ommmmmAr', 'ommmmmar', '..s.....'], gripX: 2, gripY: 2, muzzle: 5 },
    { rows: ['.llAlll.', 'ommAmmgG', 'dddadddg', '..s.....'], gripX: 2, gripY: 2, muzzle: 5 },
  ],
};
