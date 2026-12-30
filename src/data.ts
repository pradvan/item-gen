import type { GunKind, Kind, PocketKind, Rarity, Side, Slot, WornKind } from './types';

export const GUNS: readonly GunKind[] = ['blaster', 'scattergun', 'repeater', 'rail', 'launcher'];
export const WORN: readonly WornKind[] = ['helmet', 'armor', 'boots', 'shield'];
export const POCKET: readonly PocketKind[] = ['medkit', 'stim', 'cell', 'grenade'];
export const KINDS: readonly Kind[] = [...GUNS, ...WORN, ...POCKET];
export const RARITIES: readonly Rarity[] = ['common', 'uncommon', 'rare', 'epic', 'legendary'];
export const SIDES: readonly Side[] = ['settlers', 'corp', 'pirates', 'cult', 'nomads', 'independent'];
export const MAX_LEVEL = 30;

export const SLOT_OF: Record<Kind, Slot> = {
  blaster: 'side', scattergun: 'main', repeater: 'main', rail: 'main', launcher: 'main',
  helmet: 'head', armor: 'body', boots: 'feet', shield: 'shield',
  medkit: 'pocket', stim: 'pocket', cell: 'pocket', grenade: 'pocket',
};

export const KIND_NAME: Record<Kind, string> = {
  blaster: 'Blaster', scattergun: 'Scattergun', repeater: 'Repeater', rail: 'Rail', launcher: 'Launcher',
  helmet: 'Helmet', armor: 'Armor', boots: 'Boots', shield: 'Shield',
  medkit: 'Med pack', stim: 'Stim', cell: 'Shield cell', grenade: 'Grenade',
};

/** Colour on a card, how much better the item is, how many traits it has, and how often it falls. */
export const RARITY: Record<Rarity, { name: string; colour: string; times: number; traits: number; weight: number; price: number }> = {
  common: { name: 'Common', colour: '#9aa5b3', times: 1, traits: 0, weight: 60, price: 1 },
  uncommon: { name: 'Uncommon', colour: '#6ecf7a', times: 1.07, traits: 1, weight: 25, price: 1.8 },
  rare: { name: 'Rare', colour: '#4aa3ff', times: 1.15, traits: 2, weight: 10, price: 3.5 },
  epic: { name: 'Epic', colour: '#b46bff', times: 1.24, traits: 2, weight: 4, price: 7 },
  legendary: { name: 'Legendary', colour: '#ffb23c', times: 1.35, traits: 3, weight: 1, price: 15 },
};

/** How much better a level makes an item: level 1 is 1, level 30 a little over double. */
export function levelTimes(level: number): number {
  return 1 + 0.038 * (Math.max(1, Math.min(MAX_LEVEL, level)) - 1);
}

/**
 * Who makes it: the paint of the metal (dark, middle, light, highlight), the second material (grips, cloth, padding),
 * the accent, what glows, and the names on the plate. The accent colours are the sides' own from the shared list.
 */
export interface MakerLook {
  metal: readonly [string, string, string, string];
  soft: readonly [string, string, string];
  accent: readonly [string, string];
  glow: readonly [string, string];
}

export const LOOKS: Record<Side, readonly MakerLook[]> = {
  settlers: [
    { metal: ['#39463c', '#5f7361', '#8ba08a', '#c2d2bd'], soft: ['#4a3524', '#76563a', '#a17c55'], accent: ['#3f8a4a', '#6ecf7a'], glow: ['#b8f07a', '#f0ffd0'] },
    { metal: ['#4b4437', '#7a7059', '#a89c7e', '#d9cfb0'], soft: ['#33402f', '#50634a', '#789070'], accent: ['#3f8a4a', '#6ecf7a'], glow: ['#ffd66b', '#fff4cf'] },
  ],
  corp: [
    { metal: ['#5a6573', '#8e9aa9', '#c0cad6', '#f1f6fb'], soft: ['#1d2632', '#323f50', '#4e6078'], accent: ['#25609c', '#3d8fd4'], glow: ['#6fd6ff', '#e2f8ff'] },
    { metal: ['#1f2937', '#36465b', '#5a7190', '#93afcf'], soft: ['#6b7582', '#9ba6b4', '#ccd5df'], accent: ['#25609c', '#3d8fd4'], glow: ['#6fd6ff', '#e2f8ff'] },
  ],
  pirates: [
    { metal: ['#38302e', '#5f504b', '#8f7a70', '#c4ab9a'], soft: ['#3b2118', '#653a27', '#90583a'], accent: ['#7e2230', '#c83a48'], glow: ['#ff7a4a', '#ffe0c0'] },
    { metal: ['#2a2c33', '#484c57', '#737987', '#a9b0be'], soft: ['#4a1b22', '#742c36', '#a04450'], accent: ['#96702a', '#d8a83a'], glow: ['#ff5a4f', '#ffd0c8'] },
  ],
  cult: [
    { metal: ['#2b2338', '#463a5c', '#6d5b8c', '#a893cc'], soft: ['#5a4a30', '#8d7548', '#c2a56a'], accent: ['#5c2f8c', '#8a4ec8'], glow: ['#d58aff', '#f8e4ff'] },
    { metal: ['#57503f', '#8a7f62', '#bfb189', '#efe4bd'], soft: ['#2e1f42', '#4b3269', '#6f4d97'], accent: ['#5c2f8c', '#8a4ec8'], glow: ['#8affd8', '#e4fff6'] },
  ],
  nomads: [
    { metal: ['#54402b', '#876644', '#b98f62', '#e6c597'], soft: ['#2f3c44', '#4a5f6b', '#6f8a98'], accent: ['#96581c', '#d4893a'], glow: ['#ffc85a', '#fff0c8'] },
    { metal: ['#3e4348', '#666d73', '#959ca2', '#ccd2d6'], soft: ['#6a4322', '#9c6735', '#cc9152'], accent: ['#96581c', '#d4893a'], glow: ['#6be0c8', '#dcfff6'] },
  ],
  independent: [
    { metal: ['#30363e', '#525b66', '#808b98', '#b9c3ce'], soft: ['#26282c', '#3d4147', '#5a6069'], accent: ['#8c7a28', '#d8c23a'], glow: ['#ffb23c', '#fff0cc'] },
    { metal: ['#3a3f33', '#5f6853', '#8b967a', '#bfcaaa'], soft: ['#3a2f26', '#5c4b3c', '#836d58'], accent: ['#8a3f1e', '#cf6a34'], glow: ['#ff6a4a', '#ffd9c8'] },
  ],
};

/** Three makers a side. `mark` starts a model number. */
export const MAKERS: Record<Side, readonly { name: string; mark: string }[]> = {
  settlers: [{ name: 'Homestead', mark: 'HS' }, { name: 'Greenfield', mark: 'GF' }, { name: 'Plough & Sons', mark: 'PS' }],
  corp: [{ name: 'Halden', mark: 'HR' }, { name: 'Axiom', mark: 'AX' }, { name: 'Meridian', mark: 'MD' }],
  pirates: [{ name: 'Redhand', mark: 'RH' }, { name: 'Gallows', mark: 'GW' }, { name: 'Bilge Works', mark: 'BW' }],
  cult: [{ name: 'Vesper', mark: 'VS' }, { name: 'Ninth Bell', mark: 'NB' }, { name: 'Censer', mark: 'CN' }],
  nomads: [{ name: 'Longroad', mark: 'LR' }, { name: 'Dunewright', mark: 'DW' }, { name: 'Caravel', mark: 'CV' }],
  independent: [{ name: 'Freeport Arms', mark: 'FA' }, { name: 'Karsk', mark: 'KK' }, { name: 'Dockside', mark: 'DK' }],
};
