/**
 * The moving pictures: node scripts/showcase.mjs <folder>   (needs ffmpeg). Each is 960 x 540 with a still beside it:
 *   hero   a wall of items, each cell rolling another now and then
 *   card   one item at a time, large, with its numbers
 *   turn   guns as a 16 pixel person holds them, turned through a circle
 */
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { once } from 'node:events';
import { createCanvas } from 'canvas';
import * as G from '../bundle/item-gen.js';

const [W, H, FPS] = [960, 540, 24];
const out = process.argv[2] ?? 'out';
mkdirSync(out, { recursive: true });
const ease = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));

async function film(name, seconds, still, paint) {
  const run = (...args) => spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgra', '-s', `${W}x${H}`, '-r', String(FPS), '-i', '-', ...args], { stdio: ['pipe', 'inherit', 'inherit'] });
  const movie = run('-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', '-preset', 'slow', '-movflags', '+faststart', '-an', `${out}/${name}.mp4`);
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext('2d');
  for (let i = 0; i < seconds * FPS; i++) {
    ctx.fillStyle = '#090c11';
    ctx.fillRect(0, 0, W, H);
    paint(ctx, i / FPS);
    const raw = canvas.toBuffer('raw');
    if (!movie.stdin.write(raw)) await once(movie.stdin, 'drain');
    if (i === Math.round(still * FPS)) { const one = run('-frames:v', '1', '-q:v', '3', `${out}/${name}.jpg`); one.stdin.end(raw); await once(one, 'close'); }
  }
  movie.stdin.end();
  await once(movie, 'close');
  console.log(`${out}/${name}.mp4`);
}

const cell = (ctx, it, x, y, size, scale, squeeze = 1) => {
  ctx.fillStyle = '#141923';
  ctx.fillRect(x, y, size, size);
  ctx.fillStyle = G.RARITY[it.rarity].colour;
  ctx.fillRect(x, y + size - 3, size, 3);
  const art = G.picture(it);
  // (a roll closes the picture and opens the next one, whole rows at a time)
  const rows = Math.round(16 * squeeze);
  const pad = Math.floor((size - 32 * scale) / 2);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y + pad + (16 - rows) * scale, size, rows * 2 * scale);
  ctx.clip();
  G.draw(ctx, art, x + pad, y + pad, scale);
  ctx.restore();
};
const rolled = (name, i, n) => G.roll({ seed: G.hash(`${name}/${i}/${n}`), level: 1 + ((i * 7 + n * 3) % 30), luck: 5, kind: G.KINDS[(i * 5 + n) % G.KINDS.length] });

await film('hero', 12, 0.1, (ctx, t) => {
  const [across, down, size] = [9, 5, 102];
  for (let i = 0; i < across * down; i++) {
    const beat = 3;
    const own = t + ((i * 0.37) % beat);
    const n = Math.floor(own / beat) % 4; // four items a cell, so the film ends as it began
    const into = own % beat;
    const squeeze = into < 0.14 ? ease(into / 0.14) : into > beat - 0.14 ? ease((beat - into) / 0.14) : 1;
    cell(ctx, rolled('wall', i, n), 9 + (i % across) * 105, 9 + Math.floor(i / across) * 105, size, 3, squeeze);
  }
});

const cards = ['repeater', 'helmet', 'scattergun', 'armor', 'rail', 'shield', 'launcher', 'blaster'].map((kind, i) => G.item({ kind, seed: G.hash(`card/${i}`), level: 6 + i * 3, rarity: G.RARITIES[1 + (i % 4)], side: G.SIDES[i % 6] }));
await film('card', 16, 1, (ctx, t) => {
  const it = cards[Math.floor(t / 2) % cards.length];
  const into = t % 2;
  const { colour } = G.RARITY[it.rarity];
  ctx.fillStyle = '#0f131b';
  ctx.fillRect(60, 60, 420, 420);
  ctx.strokeStyle = colour;
  ctx.lineWidth = 2;
  ctx.strokeRect(61, 61, 418, 418);
  const show = Math.ceil(32 * ease(into / 0.3));
  ctx.save();
  ctx.beginPath();
  ctx.rect(78, 78, 12 * show, 384);
  ctx.clip();
  G.draw(ctx, G.picture(it), 78, 78, 12);
  ctx.restore();
  const say = (text, x, y, font, fill, align = 'left') => { ctx.font = font; ctx.fillStyle = fill; ctx.textAlign = align; ctx.fillText(text, x, y); };
  say(it.name, 520, 112, 'bold 34px "Segoe UI"', '#ffffff');
  say(it.line, 520, 146, '20px "Segoe UI"', colour);
  it.stats.forEach((stat, i) => {
    const on = ease((into - 0.15 - i * 0.07) / 0.35);
    if (on <= 0) return;
    const y = 196 + i * 38;
    say(stat.label, 520, y, '20px "Segoe UI"', '#8490a3');
    say(`${stat.value}${stat.unit && ` ${stat.unit}`}`, 890, y, 'bold 20px "Segoe UI"', '#eef2f8', 'right');
    ctx.fillStyle = '#1f2634';
    ctx.fillRect(520, y + 9, 370, 4);
    ctx.fillStyle = colour;
    ctx.fillRect(520, y + 9, Math.round(370 * on * Math.min(1, Math.max(0.12, stat.times / 3))), 4);
  });
  it.traits.forEach((trait, i) => say(`${trait.name}: ${trait.text.toLowerCase()}`, 520, 210 + it.stats.length * 38 + i * 28, '18px "Segoe UI"', '#ffd58a'));
});

await film('turn', 8, 0.5, (ctx, t) => {
  for (let i = 0; i < 24; i++) {
    const [cx, cy] = [60 + (i % 8) * 120, 90 + Math.floor(i / 8) * 180];
    const art = G.held({ kind: G.GUNS[i % 5], seed: G.hash(`turn/${i}`), level: 1, rarity: 'common', side: G.SIDES[i % 6] });
    // sixteen directions, as a doll points it
    const angle = ((Math.floor(t * 8 + i * 2) % 16) * Math.PI) / 8;
    const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
    const up = cos < -0.01 ? -1 : 1;
    const shift = 3;
    art.rows.forEach((row, y) => Array.from(row).forEach((key, x) => {
      if (key === '.') return;
      const [along, across] = [x - art.gripX + shift - 3, (y - art.gripY) * up];
      ctx.fillStyle = art.pal[parseInt(key, 36)];
      ctx.fillRect(cx + Math.round(along * cos - across * sin) * 7, cy + Math.round(along * sin + across * cos) * 7, 7, 7);
    }));
  }
});
