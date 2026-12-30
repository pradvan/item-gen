import type { Art } from '../types';

/**
 * A sheet of palette keys. Parts are drawn by hand as rows of keys:
 *   d m l h   the metal: dark, middle, light, highlight
 *   s S T     the second material: grips, cloth, padding
 *   a A       the maker's accent, dark and bright
 *   g G       what glows, and its hot middle
 *   o         the dark line round the whole thing, put on last
 *   w x r     fixed colours: white, grey, red (a cross, a warning, a warhead)
 */
export type Palette = Record<string, string>;
export const CLEAR = '.';
export const LINE = '#0b0d10';

export class Sheet {
  readonly w: number;
  readonly h: number;
  private cells: string[];

  constructor(w: number, h: number) {
    this.w = w;
    this.h = h;
    this.cells = new Array<string>(w * h).fill(CLEAR);
  }

  get(x: number, y: number): string {
    return x < 0 || y < 0 || x >= this.w || y >= this.h ? CLEAR : this.cells[y * this.w + x]!;
  }

  set(x: number, y: number, key: string): void {
    if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.cells[y * this.w + x] = key;
  }

  /** Lay a part down with its top left at (x, y). Clear pixels leave what is under them. */
  put(rows: readonly string[], x: number, y: number): void {
    rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) if (row[i] !== CLEAR) this.set(x + i, y + j, row[i]!);
    });
  }

  /** The part and its mirror: `rows` is the left half, the middle line is not doubled. */
  mirror(rows: readonly string[], middle: number, y: number, shade: Readonly<Record<string, string>> = {}): void {
    rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) {
        const key = row[i]!;
        if (key === CLEAR) continue;
        const far = row.length - 1 - i;
        this.set(middle - far, y + j, key);
        if (far > 0) this.set(middle + 1 + far - 1, y + j, far >= 2 && shade[key] ? shade[key]! : key);
      }
    });
  }

  /** The dark line round everything drawn so far. */
  outline(): void {
    const at: number[] = [];
    for (let y = 0; y < this.h; y++) {
      for (let x = 0; x < this.w; x++) {
        if (this.get(x, y) === CLEAR && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => ![CLEAR, 'o'].includes(this.get(x + dx!, y + dy!)))) at.push(y * this.w + x);
      }
    }
    at.forEach((i) => (this.cells[i] = 'o'));
  }

  /** The box round what is drawn: left, top, width, height (all 0 when nothing is). */
  box(): [number, number, number, number] {
    let [left, top, right, bottom] = [this.w, this.h, -1, -1];
    this.cells.forEach((key, i) => {
      if (key === CLEAR) return;
      const [x, y] = [i % this.w, Math.floor(i / this.w)];
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
    });
    return right < 0 ? [0, 0, 0, 0] : [left, top, right - left + 1, bottom - top + 1];
  }

  /** A new sheet of this size with what is drawn in its middle. */
  centred(w: number, h: number): Sheet {
    const [left, top, width, height] = this.box();
    if (width > w || height > h) throw new Error(`item-gen: ${width} x ${height} does not fit in ${w} x ${h}`);
    const out = new Sheet(w, h);
    const [ox, oy] = [Math.floor((w - width) / 2), Math.floor((h - height) / 2)];
    for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) out.set(ox + x, oy + y, this.get(left + x, top + y));
    return out;
  }

  rows(): string[] {
    const out: string[] = [];
    for (let y = 0; y < this.h; y++) out.push(this.cells.slice(y * this.w, (y + 1) * this.w).join(''));
    return out;
  }

  /** The colours it uses and its rows as indexes into them. */
  art(palette: Palette): Art {
    const pal: string[] = [];
    const at = new Map<string, string>();
    const rows = this.rows().map((row) =>
      Array.from(row, (key) => {
        if (key === CLEAR) return CLEAR;
        if (!at.has(key)) {
          if (!palette[key]) throw new Error(`item-gen: "${key}" is not in the palette`);
          at.set(key, '0123456789abcdefghijklmnopqrstuvwxyz'[pal.length]!);
          pal.push(palette[key]!);
        }
        return at.get(key)!;
      }).join(''),
    );
    return { pal, rows };
  }
}
