/** Put new items on record (test/record.json) so a later change cannot alter them. It only adds: what is there stays. */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import * as G from '../bundle/item-gen.js';

const FILE = 'test/record.json';
const record = existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : [];
const have = new Set(record.map(({ code }) => code));
for (const kind of G.KINDS) for (const side of G.SIDES) for (let i = 0; i < 2; i++) {
  const { code } = G.roll({ seed: G.hash(`record/${kind}/${side}/${i}`), kind, side, level: 1 + ((i * 11) % 30), luck: 6 });
  if (!have.has(code)) record.push({ code, print: G.hash(JSON.stringify([G.item(code), G.picture(code), G.held(code)])) });
}
writeFileSync(FILE, `[\n${record.map((row) => `  ${JSON.stringify(row)}`).join(',\n')}\n]\n`);
console.log(`record: ${record.length} items`);
