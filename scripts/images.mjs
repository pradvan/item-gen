/** The README's pictures, drawn by the kit itself. Usage: npm run images */
import { createCanvas } from 'canvas';
import { mkdirSync, writeFileSync } from 'node:fs';
import * as G from '../bundle/item-gen.js';

mkdirSync('docs', { recursive: true });
const sheet = (name, items, cols, scale = 3, gap = 6) => {
  const cell = G.PICTURE * scale + gap * 2;
  const canvas = createCanvas(cols * cell, Math.ceil(items.length / cols) * cell);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#090c11';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  items.forEach((it, i) => {
    const [x, y] = [(i % cols) * cell, Math.floor(i / cols) * cell];
    ctx.fillStyle = '#151a24';
    ctx.fillRect(x + 2, y + 2, cell - 4, cell - 4);
    if (!it) return;
    ctx.fillStyle = G.RARITY[it.rarity].colour;
    ctx.fillRect(x + 2, y + cell - 4, cell - 4, 2);
    G.draw(ctx, G.picture(it), x + gap, y + gap, scale);
  });
  writeFileSync(`docs/${name}.png`, canvas.toBuffer('image/png'));
};
const many = (kinds, n, name) => Array.from({ length: n }, (_, i) => G.roll({ seed: G.hash(`${name}/${i}`), kind: kinds[i % kinds.length], level: 1 + ((i * 7) % 30), side: G.SIDES[Math.floor(i / kinds.length) % 6], luck: 4 }));
sheet('hero', many(G.KINDS, 39, 'hero'), 13);
sheet('guns', many(G.GUNS, 60, 'guns'), 10);
sheet('gear', many([...G.WORN, ...G.POCKET], 48, 'gear'), 8);
// One person a row: what a guard, a raider, a keeper, a soldier and a boss carry
const order = ['main', 'side', 'head', 'body', 'feet', 'shield', 'pocket'];
const people = [['guard', 'corp'], ['raider', 'pirates'], ['keeper', 'settlers'], ['soldier', 'independent'], ['boss', 'cult']];
sheet('people', people.flatMap(([role, side], i) => { const kit = G.kitFor({ seed: 40 + i, role, side, level: 10 }); return order.map((slot) => kit[slot] ?? null); }), 7);
