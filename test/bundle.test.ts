/**
 * The drop-in generator in bundle/ works alone (no imports), draws what the source draws, and
 * the committed files match a fresh build.
 */
import { describe, it, expect, beforeAll } from 'vitest';
import { readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import vm from 'node:vm';
import * as src from '../src/index';

const root = resolve(fileURLToPath(new URL('.', import.meta.url)), '..');
const FILES = ['item-gen.js', 'item-gen.iife.js'];
const read = (dir: string, f: string) => readFileSync(join(dir, f), 'utf8').replace(/\r\n/g, '\n');

describe('bundle/', () => {
  let fresh = '';
  beforeAll(() => {
    fresh = mkdtempSync(join(tmpdir(), 'item-bundle-'));
    execFileSync(process.execPath, [join(root, 'scripts/bundle.mjs'), fresh], { cwd: root, stdio: 'pipe' });
    return () => rmSync(fresh, { recursive: true, force: true });
  }, 120_000);

  for (const f of FILES) {
    it(`${f} is up to date (run npm run bundle after changing src/)`, () => {
      expect(read(join(root, 'bundle'), f) === read(fresh, f)).toBe(true);
    });
    it(`${f} has no imports`, () => {
      expect(read(join(root, 'bundle'), f)).not.toMatch(/^\s*import\s.+from\s/m);
    });
  }

  it('the ES module makes what the source makes', async () => {
    const b = await import(pathToFileURL(join(root, 'bundle/item-gen.js')).href);
    for (let seed = 0; seed < 50; seed++) {
      const { code } = src.roll({ seed, level: 5 });
      expect(b.item(code)).toEqual(src.item(code));
      expect(b.picture(code)).toEqual(src.picture(code));
    }
  });

  it('the classic-script file sets ItemGen and works without a document', () => {
    const ctx: Record<string, unknown> = { console };
    ctx.window = ctx;
    vm.createContext(ctx);
    vm.runInContext(read(join(root, 'bundle'), 'item-gen.iife.js') + '\nwindow.ItemGen = ItemGen;', ctx);
    const G = ctx.ItemGen as typeof src;
    const { code } = src.roll({ seed: 3 });
    expect(G.picture(code).rows.join()).toBe(src.picture(code).rows.join());
  });
});
