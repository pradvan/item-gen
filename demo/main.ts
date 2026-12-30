/** The Item Studio: one item large, its numbers, and three ways to get more: choose, equip a person, look in a shop. */
import * as G from '../src/index';
import type { Item, ItemSpec, Kind, Rarity, Side, Slot } from '../src/index';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const el = <K extends keyof HTMLElementTagNameMap>(tag: K, props: Partial<HTMLElementTagNameMap[K]> = {}, ...kids: (Node | string)[]): HTMLElementTagNameMap[K] => {
  const node = document.createElement(tag);
  Object.assign(node, props);
  node.append(...kids);
  return node;
};
const SIDE_NAME: Record<Side, string> = { settlers: 'Settlers', corp: 'Corp', pirates: 'Pirates', cult: 'Cult', nomads: 'Nomads', independent: 'Mercenaries' };
const SLOT_NAME: Record<Slot, string> = { main: 'Main gun', side: 'Sidearm', head: 'Head', body: 'Body', feet: 'Feet', shield: 'Shield', pocket: 'Pocket' };
const fresh = () => Math.floor(Math.random() * 0x100000000);

type Tab = 'item' | 'person' | 'shop';
let now: Item;
let tab: Tab = 'item';
const met: string[] = [];
let at = -1;
const person = { seed: fresh(), role: 'guard' as G.Role, side: 'corp' as Side, level: 8 };
const shop = { seed: fresh(), day: 1, side: 'nomads' as Side, level: 6 };

const specOf = ({ kind, seed, level, rarity, side }: ItemSpec): ItemSpec => ({ kind, seed, level, rarity, side });
const paint = (canvas: HTMLCanvasElement, it: Item | string, scale: number) => {
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  G.draw(ctx, G.picture(it), 0, 0, scale);
};

/** Show an item. A new one joins the session; one from the session only moves the mark. */
function show(it: Item, where = -1) {
  now = it;
  if (where >= 0) at = where;
  else if (met[at] !== it.code) {
    met.push(it.code);
    at = met.length - 1;
  }
  history.replaceState(null, '', `#${it.code}`);
  render();
}
const change = (part: Partial<ItemSpec>) => show(G.item({ ...specOf(now), ...part }));
const roll = () => change({ seed: fresh() });

function render() {
  const { colour } = G.RARITY[now.rarity];
  document.documentElement.style.setProperty('--rarity', colour);
  $('nm').textContent = now.name;
  $('tags').replaceChildren(...[G.RARITY[now.rarity].name, G.KIND_NAME[now.kind], `Level ${now.level}`, SIDE_NAME[now.side], now.maker].map((text) => el('span', { className: 'tag', textContent: text })));
  paint($<HTMLCanvasElement>('face'), now, 10);
  $('info').replaceChildren(...card(now));
  $('code').textContent = now.code;
  turn();
  $('cards').replaceChildren(
    ...met.map((code, i) => {
      const it = G.item(code);
      const canvas = el('canvas', { width: 48, height: 48 });
      G.draw(canvas.getContext('2d')!, G.picture(it), 8, 8, 1);
      const button = el('button', { className: `cardx${i === at ? ' on' : ''}`, type: 'button', onclick: () => show(it, i) }, canvas, el('span', {}, el('b', { textContent: it.name }), el('i', { textContent: it.line })));
      return button;
    }).reverse(),
  );
  tabs();
  panel();
}

/** What the item can do, against a level 1 common of its kind. */
function card(it: Item): Node[] {
  const plain = G.BASE[it.kind];
  const rows = it.stats.map((stat, i) => {
    const share = plain[i]!.base ? Math.round((stat.value / plain[i]!.base - 1) * 100) : 0;
    const good = share === 0 ? 'same' : (stat.value > plain[i]!.base) === stat.more ? 'up' : 'down';
    return el('div', {}, el('dt', { textContent: stat.label }), el('dd', { textContent: `${stat.value}${stat.unit && ` ${stat.unit}`}` }), el('dd', { className: good, textContent: share ? `${share > 0 ? '+' : ''}${share}%` : '=' }));
  });
  return [
    el('div', { className: 'line', textContent: it.line }),
    el('dl', { className: 'stats' }, ...rows),
    el('ul', { className: 'traits' }, ...it.traits.map((trait) => el('li', {}, el('b', { textContent: trait.name }), `  ${trait.text}`))),
    el('p', { className: 'words', textContent: it.words }),
    el('div', { className: 'foot' }, el('span', {}, 'Power ', el('b', { textContent: String(it.power) })), el('span', {}, 'Costs ', el('b', { textContent: String(it.price) })), el('span', {}, 'Sells for ', el('b', { textContent: String(it.sells) }))),
  ];
}

/** The gun as a 16 pixel person holds it, turned pixel by pixel. */
function turn() {
  const canvas = $<HTMLCanvasElement>('turn');
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const art = G.held(now);
  canvas.hidden = !art;
  if (!art) return;
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
    const up = cos < -0.01 ? -1 : 1;
    const [cx, cy] = [45 + i * 90 - Math.round(cos * 12), 32 - Math.round(sin * 12)];
    art.rows.forEach((row, y) =>
      Array.from(row).forEach((key, x) => {
        if (key === '.') return;
        const [along, across] = [x - art.gripX, (y - art.gripY) * up];
        ctx.fillStyle = art.pal[parseInt(key, 36)]!;
        ctx.fillRect(cx + Math.round(along * cos - across * sin) * 4, cy + Math.round(along * sin + across * cos) * 4, 4, 4);
      }),
    );
  }
}

function tile(it: Item | null, name: string, pressed: boolean, onclick: () => void): HTMLElement {
  const canvas = el('canvas', { width: 64, height: 64 });
  if (it) paint(canvas, it, 2);
  const button = el('button', { className: 'k-tile', type: 'button', onclick, title: it ? it.line : '' }, canvas, el('span', { className: 'name', textContent: name }));
  button.setAttribute('aria-pressed', String(pressed));
  if (it) button.style.setProperty('--rarity', G.RARITY[it.rarity].colour);
  else button.dataset.empty = '';
  return button;
}
const block = (title: string, ...kids: Node[]) => el('div', { className: 'block' }, el('h3', { textContent: title }), ...kids);
const chips = <T extends string>(list: readonly T[], name: (id: T) => string, on: T, pick: (id: T) => void) =>
  el('div', { className: 'k-subtabs' }, ...list.map((id) => {
    const chip = el('button', { type: 'button', textContent: name(id), onclick: () => pick(id) });
    chip.setAttribute('role', 'tab');
    chip.setAttribute('aria-selected', String(id === on));
    return chip;
  }));
const slider = (value: number, label: string, set: (value: number) => void) => {
  const out = el('output', { textContent: String(value) });
  const input = el('input', { type: 'range', min: '1', max: String(G.MAX_LEVEL), value: String(value), oninput: () => (out.textContent = input.value), onchange: () => set(Number(input.value)) });
  input.setAttribute('aria-label', label);
  return el('div', { className: 'row' }, input, out);
};

function tabs() {
  const list: [Tab, string][] = [['item', 'Item'], ['person', 'A person'], ['shop', 'A shop']];
  $('tabs').replaceChildren(...list.map(([id, name]) => {
    const button = el('button', { type: 'button', textContent: name, onclick: () => { tab = id; tabs(); panel(); } });
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-selected', String(id === tab));
    return button;
  }));
}

function panel() {
  const box = $('panel');
  if (tab === 'item') {
    const spec = specOf(now);
    box.replaceChildren(
      el('div', { className: 'block only-small' }, ...card(now)),
      block('Kind', el('div', { className: 'k-tiles' }, ...G.KINDS.map((kind: Kind) => tile(G.item({ ...spec, kind }), G.KIND_NAME[kind], kind === now.kind, () => change({ kind }))))),
      block('Rarity', chips(G.RARITIES, (id: Rarity) => G.RARITY[id].name, now.rarity, (rarity) => change({ rarity }))),
      block('Level', slider(now.level, 'Level', (level) => change({ level }))),
      block('Made by', el('div', { className: 'k-tiles' }, ...G.SIDES.map((side) => tile(G.item({ ...spec, side }), SIDE_NAME[side], side === now.side, () => change({ side }))))),
      block('More like it', el('div', { className: 'k-tiles' }, ...Array.from({ length: 12 }, (_, i) => G.item({ ...spec, seed: G.hash(`${spec.seed}/${i}`) })).map((it) => tile(it, it.name, false, () => show(it))))),
    );
  } else if (tab === 'person') {
    const kit = G.kitFor(person);
    const set = (part: Partial<typeof person>) => { Object.assign(person, part); panel(); };
    box.replaceChildren(
      block('What they do', chips(G.ROLES, (id) => id[0]!.toUpperCase() + id.slice(1), person.role, (role) => set({ role }))),
      block('Side', chips(G.SIDES, (id) => SIDE_NAME[id], person.side, (side) => set({ side }))),
      block('How rough the place is', slider(person.level, 'Level of the place', (level) => set({ level }))),
      block('What they carry', el('div', { className: 'k-tiles' }, ...(Object.keys(SLOT_NAME) as Slot[]).map((slot) => { const it = kit[slot] ?? null; return tile(it, it ? it.name : SLOT_NAME[slot], it?.code === now.code, () => it && show(it)); }))),
      el('button', { className: 'k-btn go', type: 'button', textContent: 'Another person', onclick: () => set({ seed: fresh() }) }),
    );
  } else {
    const set = (part: Partial<typeof shop>) => { Object.assign(shop, part); panel(); };
    box.replaceChildren(
      block('Whose town', chips(G.SIDES, (id) => SIDE_NAME[id], shop.side, (side) => set({ side }))),
      block('Level', slider(shop.level, 'Level of the shop', (level) => set({ level }))),
      block(`On the shelf, day ${shop.day}`, el('div', { className: 'k-tiles' }, ...G.stockOf({ ...shop, kinds: G.KINDS, count: 12 }).map((it) => tile(it, `${it.price}`, it.code === now.code, () => show(it))))),
      el('div', { className: 'row' }, el('button', { className: 'k-btn', type: 'button', textContent: 'Next day', onclick: () => set({ day: shop.day + 1 }) }), el('button', { className: 'k-btn', type: 'button', textContent: 'Another shop', onclick: () => set({ seed: fresh(), day: 1 }) })),
    );
  }
}

function download() {
  const link = el('a', { href: G.canvasOf(G.picture(now), 8).toDataURL('image/png'), download: `${now.code}.png` });
  link.click();
}

$('roll').onclick = roll;
$('face').onclick = roll;
$('download').onclick = download;
$('code').onclick = () => void navigator.clipboard?.writeText(now.code).then(() => { $('code').textContent = 'Copied'; setTimeout(() => ($('code').textContent = now.code), 900); });
$<HTMLFormElement>('byname').onsubmit = (event) => {
  event.preventDefault();
  const word = $<HTMLInputElement>('word').value.trim();
  if (word) show(G.readCode(word) ? G.item(word) : G.roll({ seed: G.hash(word.toLowerCase()), level: now.level, luck: 4 }));
};
addEventListener('keydown', (event) => {
  if ((event.target as HTMLElement).closest('input') || event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.key === ' ' && !(event.target as HTMLElement).closest('button')) { event.preventDefault(); roll(); }
  else if (/^[1-5]$/.test(event.key)) change({ rarity: G.RARITIES[Number(event.key) - 1]! });
  else if (event.key === 'ArrowLeft' && at > 0) show(G.item(met[at - 1]!), at - 1);
  else if (event.key === 'ArrowRight' && at < met.length - 1) show(G.item(met[at + 1]!), at + 1);
  else if (event.key.toLowerCase() === 's') download();
});
addEventListener('hashchange', () => { const spec = G.readCode(location.hash.slice(1)); if (spec && G.toCode(spec) !== now.code) show(G.item(spec)); });

const first = G.readCode(location.hash.slice(1));
show(first ? G.item(first) : G.roll({ seed: fresh(), kind: G.GUNS, level: 12, luck: 8 }));
