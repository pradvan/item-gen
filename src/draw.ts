import { gearSheet } from './art/gear';
import { gunSheet, HELD } from './art/guns';
import { LINE, Sheet, type Palette } from './art/grid';
import { fromCode } from './code';
import { isGun, lookOf } from './item';
import { stream } from './rng';
import type { Art, HeldArt, ItemSpec, WornKind, WornLook, PocketKind } from './types';

/** Every picture is this many pixels square, so any item fits any place in a bag. */
export const PICTURE = 32;

function paletteOf(spec: ItemSpec): Palette {
  const { metal, soft, accent, glow } = lookOf(spec);
  return {
    d: metal[0], m: metal[1], l: metal[2], h: metal[3], s: soft[0], S: soft[1], T: soft[2], a: accent[0], A: accent[1], g: glow[0], G: glow[1],
    o: LINE, w: '#e8eef4', x: '#aab4c0', r: '#d8323e',
  };
}

const specOf = (from: ItemSpec | string): ItemSpec => (typeof from === 'string' ? fromCode(from) : from);

/** The picture for a bag or a card: 32 x 32, clear behind. */
export function picture(from: ItemSpec | string): Art {
  const spec = specOf(from);
  const rng = stream(spec.seed, 'shape');
  const drawn = isGun(spec.kind) ? gunSheet(spec.kind, rng) : gearSheet(spec.kind as WornKind | PocketKind, rng);
  const box = drawn.box();
  // (room for the line round it)
  const sheet = new Sheet(box[2] + 2, box[3] + 2);
  for (let y = 0; y < box[3]; y++) for (let x = 0; x < box[2]; x++) sheet.set(x + 1, y + 1, drawn.get(box[0] + x, box[1] + y));
  sheet.outline();
  return sheet.centred(PICTURE, PICTURE).art(paletteOf(spec));
}

/** The gun in the hand of a 16 pixel person, or null for what is not a gun. */
export function held(from: ItemSpec | string): HeldArt | null {
  const spec = specOf(from);
  if (!isGun(spec.kind)) return null;
  const shape = stream(spec.seed, 'held').pick(HELD[spec.kind]);
  const [w, h] = [Math.max(...shape.rows.map((row) => row.length)), shape.rows.length];
  const sheet = new Sheet(w, h);
  sheet.put(shape.rows, 0, 0);
  return { ...sheet.art(paletteOf(spec)), gripX: shape.gripX, gripY: shape.gripY, muzzle: shape.muzzle };
}

/** The colours a worn piece gives the person in it, or null for what is not worn. */
export function worn(from: ItemSpec | string): WornLook | null {
  const spec = specOf(from);
  if (!['helmet', 'armor', 'boots', 'shield'].includes(spec.kind)) return null;
  const { metal, accent, glow } = lookOf(spec);
  return { dark: metal[0], main: metal[1], light: metal[2], accent: spec.kind === 'shield' ? glow[0] : accent[1] };
}

/** Put art on a canvas with its top left at (x, y), each pixel `scale` canvas pixels. `dim` paints it all one colour. */
export function draw(ctx: CanvasRenderingContext2D, art: Art, x = 0, y = 0, scale = 1, dim?: string): void {
  art.rows.forEach((row, j) => {
    for (let i = 0; i < row.length; ) {
      let run = 1;
      while (i + run < row.length && row[i + run] === row[i]) run++;
      if (row[i] !== '.') {
        ctx.fillStyle = dim ?? art.pal[parseInt(row[i]!, 36)]!;
        ctx.fillRect(x + i * scale, y + j * scale, run * scale, scale);
      }
      i += run;
    }
  });
}

/** The art on a canvas of its own size. Needs a document. */
export function canvasOf(art: Art, scale = 1): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = art.rows[0]!.length * scale;
  canvas.height = art.rows.length * scale;
  draw(canvas.getContext('2d')!, art, 0, 0, scale);
  return canvas;
}
