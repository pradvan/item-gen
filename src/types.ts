/** What a thing is. Guns first, then what is worn, then what goes in a pocket. */
export type GunKind = 'blaster' | 'scattergun' | 'repeater' | 'rail' | 'launcher';
export type WornKind = 'helmet' | 'armor' | 'boots' | 'shield';
export type PocketKind = 'medkit' | 'stim' | 'cell' | 'grenade';
export type Kind = GunKind | WornKind | PocketKind;

/** Where a pilot wears or carries it. */
export type Slot = 'main' | 'side' | 'head' | 'body' | 'feet' | 'shield' | 'pocket';

export type Rarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';

/** The six sides of the shared list; each has its own makers, colours and habits. */
export type Side = 'settlers' | 'corp' | 'pirates' | 'cult' | 'nomads' | 'independent';

/** What an item is made from. This, or its code, is all a game has to save. */
export interface ItemSpec {
  kind: Kind;
  seed: number;
  level: number;
  rarity: Rarity;
  side: Side;
}

/** One number of an item, ready to show. */
export interface Stat {
  id: string;
  label: string;
  value: number;
  unit: string;
  /** False when a smaller number is better (a reload). */
  more: boolean;
  /** Against a level 1 common of the same kind: 1.2 is a fifth more. A game multiplies its own table by this. */
  times: number;
}

export interface Trait {
  id: string;
  name: string;
  text: string;
}

/** Pixel art kept as data: '.' is clear, any other character an index into `pal` (0 to 9, then a to z). */
export interface Art {
  pal: string[];
  rows: string[];
}

/** Small art for the hand of a pixel person, pointing right. The shape avatar-gen's HeldItem draws. */
export interface HeldArt extends Art {
  gripX: number;
  gripY: number;
  /** Where the shot leaves, in pixels from the grip along the barrel. */
  muzzle: number;
}

/** What a worn piece paints on a pixel person. */
export interface WornLook {
  main: string;
  dark: string;
  light: string;
  accent: string;
}

export interface Item extends ItemSpec {
  code: string;
  slot: Slot;
  /** "Halden HR-12", or a name of its own for an epic or a legendary. */
  name: string;
  /** "Rare repeater, level 12". */
  line: string;
  maker: string;
  /** One sentence. */
  words: string;
  stats: Stat[];
  traits: Trait[];
  /** One number to sort by and to match players with. */
  power: number;
  /** What a shop asks and what it gives, in the game's money. */
  price: number;
  sells: number;
  /** How many fit in one place of a bag. */
  stack: number;
}
