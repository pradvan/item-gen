/** item-gen: guns, armor, shields and pocket things from a seed. Copy bundle/item-gen.js into a project. */
export { item, roll, compare, isGun, isPocket, lookOf, type RollWish, type Difference } from './item';
export { toCode, readCode, fromCode, GENERATION } from './code';
export { picture, held, worn, draw, canvasOf, PICTURE } from './draw';
export { kitFor, levelOf, stockOf, ROLES, type Role, type Person, type Kit } from './kit';
export { BASE, TRAITS } from './stats';
export { GUNS, WORN, POCKET, KINDS, KIND_NAME, RARITIES, RARITY, SIDES, SLOT_OF, MAKERS, LOOKS, MAX_LEVEL, levelTimes } from './data';
export { Rng, hash, stream } from './rng';
export type { Art, GunKind, HeldArt, Item, ItemSpec, Kind, PocketKind, Rarity, Side, Slot, Stat, Trait, WornKind, WornLook } from './types';
