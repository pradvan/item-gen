import type { PocketKind, WornKind } from '../types';
import type { Rng } from '../rng';
import { Sheet } from './grid';

/**
 * What is worn and what goes in a pocket. Most of it is the same on both sides, so only the left half is drawn (the
 * last column is the middle) and the right half is its mirror, one step darker: the light comes from the left.
 */
const SHADE = { h: 'l', l: 'm', m: 'd', T: 'S', S: 's', A: 'a' } as const;
const C = 15;

const SHELLS: readonly (readonly string[])[] = [
  // A round dome
  ['.......hhh', '.....hhlll', '...hhlllll', '..hlllllmm', '..llllmmmm', '.hlllmmmmm', '.llmmmmmmm', '.llmmmmmmm', '.lmmmmmmmm', '.lmmmmmmmm', '.lmmmmmmmm', '.mmmmmmmmm', '.mmmmmmmmm', '..mmmmmmmm', '..dmmmmmmm', '...ddddddd'],
  // Flat on top, a neck guard
  ['....hhhhhh', '...hllllll', '..hlllllll', '..llllmmmm', '..llmmmmmm', '..lmmmmmmm', '..lmmmmmmm', '..lmmmmmmm', '..mmmmmmmm', '..mmmmmmmm', '.lmmmmmmmm', '.lmmmmmmmm', '.mmmmmmmmm', '.ddmmmmmmm', '..ddmmmmmm', '....dddddd'],
  // An open hood of cloth
  ['.......TTT', '.....TTSSS', '...TTSSSSS', '..TSSSSSSS', '..TSSSssss', '.TSSSsmmmm', '.TSSsmmmmm', '.TSSsmmmmm', '.TSSsmmmmm', '.SSSsmmmmm', '.SSSsmmmmm', '.SSSSsmmmm', 'TSSSSssmmm', 'SSSSSSssss', '.SSSSSSSSS', '..ssssssss'],
  // Ears and a ridge
  ['........hA', '......hhlA', '....hhlllA', '...hlllmmA', '..hllmmmmA', '..llmmmmmm', '.hlmmmmmmm', 'dllmmmmmmm', 'ddlmmmmmmm', 'ddlmmmmmmm', 'dllmmmmmmm', '.lmmmmmmmm', '.mmmmmmmmm', '..mmmmmmmm', '...ddmmmmm', '.....ddddd'],
];

const VISORS: readonly (readonly string[])[] = [
  ['oooooooo', 'ogGGgggg', 'oggggggg', 'oooooooo'],
  ['..ooooo.', '.ogGgggg', 'oggggggg', '.ogggggg', '..oooooo'],
  ['oooooooo', 'ooogGGGg', 'oooooooo'],
  ['.oooo...', 'ogGggo..', 'oggggo..', '.oooo...'],
  ['oooooooo', 'ogoGoGoG', 'oooooooo'],
];

const JAWS: readonly (readonly string[])[] = [
  ['.dododo', '.dddddd'],
  ['.aAAAAA', '..aaaaa'],
  ['...SSSS', '..sSoSo', '...ssss'],
  ['......d'],
];

const TORSOS: readonly (readonly string[])[] = [
  // Plate over padding
  ['....SS......', '...SSSs.....', '..hhlSSs....', '.hllllSSsooo', '.lllmmlSSSSS', 'hllmmhhllSSS', 'llmdhllllhhh', 'lmd.llllllll', 'mmd.llmmmmmm', 'dd..lmmmmmmm', '.S..lmmmmmmm', '.S..mmmmmmmm', '.s..ddmmmmmm', '....SSdddddd', '....SSSSSSSS', '....sSSSSSSS', '....llmmSSSS', '....mmmmssss', '....dddd....'],
  // A long coat of cloth with a chest plate
  ['.....TT.....', '....TSSS....', '..TTSSSSo...', '.TSSSSSSSooo', '.TSSSShhhlll', 'TSSSShllllll', 'TSSsSlllllll', 'SSs.Slmmmmmm', 'SSs.Smmmmmmm', 'Ss..Sddmmmmm', 'Ss..TSSddddd', 'll..TSSSSSSS', 'dd..aAAAAAAA', '....TSSSSSSo', '....TSSSSSSo', '....TSSSSSso', '....SSSSSSso', '....SSSSSsso', '....ssssss..'],
  // Heavy, with round shoulders
  ['..hhhl......', '.hlllll.....', 'hllllllm....', 'lllmmmmmdooo', 'llmmmmmmdlll', 'lmmmmmmdhlll', 'mmmmmmdhllll', 'ddmmmd.lllmm', '.dddd..llmmm', '.SS....lmmmm', '.SS....mmmmm', '.ll....mmmmm', 'lmmd...dmmmm', 'mmmd...SdddS', 'ddd...hllSSS', '......lmmlSS', '......mmmmdS', '......dddd..'].map((row) => row.padEnd(12, '.')),
  // A light vest with pockets
  ['....TT......', '....TSs.....', '...TSSSs....', '...TSSSSsooo', '...SSSSSSSSS', '..TSSSSSSSSS', '..SSSSSSSSSS', '..s.TSSSSSSS', '....TllllSSS', '....SlmmmSSS', '....SmmmdSSS', '....SSSSSSSS', '....aAAAAAAA', '....TllSllSS', '....SmmSmmSS', '....SddSddSS', '....SSSSSSSS', '....ssssssss'],
];

const EMBLEMS: readonly (readonly string[])[] = [
  ['.A', 'Ag', '.a'],
  ['gG', 'gg'],
  ['AAA', 'aaa'],
  ['A.', 'aA', '.a'],
  ['.gG', 'gGG', '.gg'],
  [''],
];

const BOOTS: readonly (readonly string[])[] = [
  ['.lllll...', '.lmmmm...', '.TSSSs...', '.TSSSs...', '.lmmmd...', '.TSSSs...', '.TSSSss..', '.TSSSSss.', '.llmmmmmd', 'lmmmmmmmd', 'ddddddddd', 'aAAAAAAAa'],
  ['hllll....', 'lmmmm....', 'lmAmm....', 'lmAmm....', 'lmmmd....', '.lmmd....', '.lmmmd...', 'hllmmmmd.', 'lmmmmmmmd', 'mmmmmmmmd', 'ooooooooo', 'gGg..gGg.'],
  ['.TTSS....', '.TSSSs...', '.aAAAa...', '.TSSSs...', '.TSSSs...', '.TSSSs...', '.aAAAas..', '.TSSSSSs.', '.TSSSSSSs', '.ssssssss', '.dddddddd'],
];

const FIELDS: readonly (readonly string[])[] = [
  // A round field coming off a hub
  ['.......gggg', '.....gg....', '...gg......', '..g......mm', '..g....mmll', '.g....mlldd', '.g....mldgg', 'g....mlldgG', 'g....mlldGG', '.g....mldgg', '.g....mlldd', '..g....mmll', '..g......mm', '...gg......', '.....gg....', '.......gggg'],
  // A shield of plate with a lit rim
  ['ggGGGgggggg', 'gllllllllhh', 'gllllllllll', 'glmmmmmmmmm', 'glmmmmmmaAA', 'glmmmmmaAAA', 'glmmmmmaAAg', 'glmmmmmaAgG', 'glmmmmmaAgG', '.gmmmmmmaAg', '.gmmmmmmmaA', '..gmmmmmmmm', '..gdmmmmmmm', '...gddmmmmm', '....gddmmmm', '.....ggdddd', '.......gggg'],
  // A hexagon of light between two posts
  ['....ggggggg', '...gG......', '..gG...gggg', '.gG...gG...', 'll...gG..mm', 'lmm.gG..mll', 'lmd.g...mlG', 'lmd.g...mGG', 'lmd.g...mlG', 'lmm.gg..mll', 'ld...gg..dd', '.gg...gg...', '..gg...gggg', '...gg......', '....ggggggg'],
];

const POCKETS: Record<PocketKind, readonly (readonly string[])[]> = {
  medkit: [
    ['.......xxx', '......xx..', '.xwwwwwwww', '.wwwwwwwww', '.wwwwwwwrr', '.wwwwwwwrr', '.wwwwrrrrr', '.wwwwrrrrr', '.wwwwwwwrr', '.wwwwwwwrr', '.xxxxxxxxx', '.AAAAAAAAA', '.aaaaaaaaa'],
    ['....SSSSSS', '..TTTTTTTT', '..TSSSSSSS', '..TSSwwwww', '..TSSwwwrr', '..TSSwrrrr', '..TSSwwwrr', '..TSSwwwww', '..TSSSSSSS', '..ssssssss', '..dd....mm'],
  ],
  stim: [
    ['.....mmm', '......ml', '......ml', '...hllll', '....xwww', '....xgGg', '....xgGg', '....xggg', '....xgGg', '....xggg', '....dddd', '.....mmm', '......ml', '......xw', '.......w', '.......w'],
    ['....aAAA', '....aAAA', '.....mml', '....xwww', '...xwggG', '...xggGg', '...xgggg', '...xgGgg', '...xgggg', '...xwggg', '....xxxx', '....dddd'],
  ],
  cell: [
    ['....hlll', '....mmmm', '..llllll', '..lmmmmm', '..lgGGgg', '..lgGggg', '..lmmmmm', '..lgGGgg', '..lgGggg', '..lmmmmm', '..lgGGgg', '..lgGggg', '..dddddd', '....aAAA'],
    ['......hh', '....hlll', '..hlldgG', '..lldgGG', '.lldgGGg', '.lmdgGgg', '.lmdgggg', '..mmdggg', '..dmmdgg', '....dmmm', '......dd'],
  ],
  grenade: [
    ['.....mml', '..xxxmml', '.x....mm', '.x..llll', '...lmmmm', '..lmAAAA', '..lmmmmm', '..lmmmmm', '..lmaaaa', '..dmmmmm', '...ddddd'],
    ['.....hll', '.....mmm', '....llll', '....lmmm', '....lgGg', '....lmmm', '....lgGg', '....lmmm', '....lgGg', '....dmmm', '....dddd'],
    ['.......A', '.....mml', '...llmmm', '..lmmmmm', '..mmgGGg', '..mmgGGg', '..dmmmmm', '...ddmmm', '.....dda'],
  ],
};

export function gearSheet(kind: WornKind | PocketKind, rng: Rng): Sheet {
  const sheet = new Sheet(40, 40);
  if (kind === 'helmet') {
    const shell = rng.pick(SHELLS);
    const jaw = rng.pick(JAWS);
    sheet.mirror(shell, C, 4, SHADE);
    sheet.mirror(rng.pick(VISORS), C, 10);
    sheet.mirror(jaw, C, 16);
    if (rng.chance(0.3)) sheet.put(['A', 'A', 'm', 'm'], C - 8, 4);
  } else if (kind === 'armor') {
    sheet.mirror(rng.pick(TORSOS), C, 4, SHADE);
    sheet.put(rng.pick(EMBLEMS), C - 5, 11);
  } else if (kind === 'boots') {
    const boot = rng.pick(BOOTS);
    sheet.put(boot.map((row) => row.replace(/[hlmTSAG]/g, (key) => ({ h: 'm', l: 'm', m: 'd', T: 'S', S: 's', A: 'a', G: 'g' })[key]!)), C + 1, 5);
    sheet.put(boot, C - 9, 8);
  } else if (kind === 'shield') {
    sheet.mirror(rng.pick(FIELDS), C, 4, { h: 'l', l: 'm', A: 'a' });
  } else {
    sheet.mirror(rng.pick(POCKETS[kind]), C, 6, { h: 'l', l: 'm', m: 'd', T: 'S', S: 's', A: 'a', w: 'x' });
  }
  return sheet;
}
