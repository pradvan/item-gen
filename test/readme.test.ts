import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';

const readme = readFileSync('README.md', 'utf8');

describe('the README', () => {
  it('shows every picture in docs/, each with words for it, none too heavy', () => {
    const shown = Array.from(readme.matchAll(/!\[([^\]]+)\]\(docs\/([^)]+)\)/g));
    expect(shown.map((match) => match[2]).sort()).toEqual(readdirSync('docs').sort());
    shown.forEach((match) => { expect(match[1]!.length).toBeGreaterThan(10); expect(statSync(`docs/${match[2]}`).size).toBeLessThan(4e6); });
  });

  it('has no em dashes, and neither do the other papers', () => {
    ['README.md', 'CHANGELOG.md', 'CONTRIBUTING.md', 'index.html'].forEach((file) => expect(readFileSync(file, 'utf8'), file).not.toMatch(/\u2014/));
  });
});
