var ItemGen = (function(exports) {
	Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
	// src/data.ts
	var GUNS = [
		"blaster",
		"scattergun",
		"repeater",
		"rail",
		"launcher"
	];
	var WORN = [
		"helmet",
		"armor",
		"boots",
		"shield"
	];
	var POCKET = [
		"medkit",
		"stim",
		"cell",
		"grenade"
	];
	var KINDS = [
		...GUNS,
		...WORN,
		...POCKET
	];
	var RARITIES = [
		"common",
		"uncommon",
		"rare",
		"epic",
		"legendary"
	];
	var SIDES = [
		"settlers",
		"corp",
		"pirates",
		"cult",
		"nomads",
		"independent"
	];
	var MAX_LEVEL = 30;
	var SLOT_OF = {
		blaster: "side",
		scattergun: "main",
		repeater: "main",
		rail: "main",
		launcher: "main",
		helmet: "head",
		armor: "body",
		boots: "feet",
		shield: "shield",
		medkit: "pocket",
		stim: "pocket",
		cell: "pocket",
		grenade: "pocket"
	};
	var KIND_NAME = {
		blaster: "Blaster",
		scattergun: "Scattergun",
		repeater: "Repeater",
		rail: "Rail",
		launcher: "Launcher",
		helmet: "Helmet",
		armor: "Armor",
		boots: "Boots",
		shield: "Shield",
		medkit: "Med pack",
		stim: "Stim",
		cell: "Shield cell",
		grenade: "Grenade"
	};
	/** Colour on a card, how much better the item is, how many traits it has, and how often it falls. */
	var RARITY = {
		common: {
			name: "Common",
			colour: "#9aa5b3",
			times: 1,
			traits: 0,
			weight: 60,
			price: 1
		},
		uncommon: {
			name: "Uncommon",
			colour: "#6ecf7a",
			times: 1.07,
			traits: 1,
			weight: 25,
			price: 1.8
		},
		rare: {
			name: "Rare",
			colour: "#4aa3ff",
			times: 1.15,
			traits: 2,
			weight: 10,
			price: 3.5
		},
		epic: {
			name: "Epic",
			colour: "#b46bff",
			times: 1.24,
			traits: 2,
			weight: 4,
			price: 7
		},
		legendary: {
			name: "Legendary",
			colour: "#ffb23c",
			times: 1.35,
			traits: 3,
			weight: 1,
			price: 15
		}
	};
	/** How much better a level makes an item: level 1 is 1, level 30 a little over double. */
	function levelTimes(level) {
		return 1 + .038 * (Math.max(1, Math.min(30, level)) - 1);
	}
	var LOOKS = {
		settlers: [{
			metal: [
				"#39463c",
				"#5f7361",
				"#8ba08a",
				"#c2d2bd"
			],
			soft: [
				"#4a3524",
				"#76563a",
				"#a17c55"
			],
			accent: ["#3f8a4a", "#6ecf7a"],
			glow: ["#b8f07a", "#f0ffd0"]
		}, {
			metal: [
				"#4b4437",
				"#7a7059",
				"#a89c7e",
				"#d9cfb0"
			],
			soft: [
				"#33402f",
				"#50634a",
				"#789070"
			],
			accent: ["#3f8a4a", "#6ecf7a"],
			glow: ["#ffd66b", "#fff4cf"]
		}],
		corp: [{
			metal: [
				"#5a6573",
				"#8e9aa9",
				"#c0cad6",
				"#f1f6fb"
			],
			soft: [
				"#1d2632",
				"#323f50",
				"#4e6078"
			],
			accent: ["#25609c", "#3d8fd4"],
			glow: ["#6fd6ff", "#e2f8ff"]
		}, {
			metal: [
				"#1f2937",
				"#36465b",
				"#5a7190",
				"#93afcf"
			],
			soft: [
				"#6b7582",
				"#9ba6b4",
				"#ccd5df"
			],
			accent: ["#25609c", "#3d8fd4"],
			glow: ["#6fd6ff", "#e2f8ff"]
		}],
		pirates: [{
			metal: [
				"#38302e",
				"#5f504b",
				"#8f7a70",
				"#c4ab9a"
			],
			soft: [
				"#3b2118",
				"#653a27",
				"#90583a"
			],
			accent: ["#7e2230", "#c83a48"],
			glow: ["#ff7a4a", "#ffe0c0"]
		}, {
			metal: [
				"#2a2c33",
				"#484c57",
				"#737987",
				"#a9b0be"
			],
			soft: [
				"#4a1b22",
				"#742c36",
				"#a04450"
			],
			accent: ["#96702a", "#d8a83a"],
			glow: ["#ff5a4f", "#ffd0c8"]
		}],
		cult: [{
			metal: [
				"#2b2338",
				"#463a5c",
				"#6d5b8c",
				"#a893cc"
			],
			soft: [
				"#5a4a30",
				"#8d7548",
				"#c2a56a"
			],
			accent: ["#5c2f8c", "#8a4ec8"],
			glow: ["#d58aff", "#f8e4ff"]
		}, {
			metal: [
				"#57503f",
				"#8a7f62",
				"#bfb189",
				"#efe4bd"
			],
			soft: [
				"#2e1f42",
				"#4b3269",
				"#6f4d97"
			],
			accent: ["#5c2f8c", "#8a4ec8"],
			glow: ["#8affd8", "#e4fff6"]
		}],
		nomads: [{
			metal: [
				"#54402b",
				"#876644",
				"#b98f62",
				"#e6c597"
			],
			soft: [
				"#2f3c44",
				"#4a5f6b",
				"#6f8a98"
			],
			accent: ["#96581c", "#d4893a"],
			glow: ["#ffc85a", "#fff0c8"]
		}, {
			metal: [
				"#3e4348",
				"#666d73",
				"#959ca2",
				"#ccd2d6"
			],
			soft: [
				"#6a4322",
				"#9c6735",
				"#cc9152"
			],
			accent: ["#96581c", "#d4893a"],
			glow: ["#6be0c8", "#dcfff6"]
		}],
		independent: [{
			metal: [
				"#30363e",
				"#525b66",
				"#808b98",
				"#b9c3ce"
			],
			soft: [
				"#26282c",
				"#3d4147",
				"#5a6069"
			],
			accent: ["#8c7a28", "#d8c23a"],
			glow: ["#ffb23c", "#fff0cc"]
		}, {
			metal: [
				"#3a3f33",
				"#5f6853",
				"#8b967a",
				"#bfcaaa"
			],
			soft: [
				"#3a2f26",
				"#5c4b3c",
				"#836d58"
			],
			accent: ["#8a3f1e", "#cf6a34"],
			glow: ["#ff6a4a", "#ffd9c8"]
		}]
	};
	/** Three makers a side. `mark` starts a model number. */
	var MAKERS = {
		settlers: [
			{
				name: "Homestead",
				mark: "HS"
			},
			{
				name: "Greenfield",
				mark: "GF"
			},
			{
				name: "Plough & Sons",
				mark: "PS"
			}
		],
		corp: [
			{
				name: "Halden",
				mark: "HR"
			},
			{
				name: "Axiom",
				mark: "AX"
			},
			{
				name: "Meridian",
				mark: "MD"
			}
		],
		pirates: [
			{
				name: "Redhand",
				mark: "RH"
			},
			{
				name: "Gallows",
				mark: "GW"
			},
			{
				name: "Bilge Works",
				mark: "BW"
			}
		],
		cult: [
			{
				name: "Vesper",
				mark: "VS"
			},
			{
				name: "Ninth Bell",
				mark: "NB"
			},
			{
				name: "Censer",
				mark: "CN"
			}
		],
		nomads: [
			{
				name: "Longroad",
				mark: "LR"
			},
			{
				name: "Dunewright",
				mark: "DW"
			},
			{
				name: "Caravel",
				mark: "CV"
			}
		],
		independent: [
			{
				name: "Freeport Arms",
				mark: "FA"
			},
			{
				name: "Karsk",
				mark: "KK"
			},
			{
				name: "Dockside",
				mark: "DK"
			}
		]
	};
	// src/code.ts
	/**
	* An item as one short word: `1.repeater.12.rare.corp.k3f9x2`. The first number is the generation. When a change would
	* make old codes give something else, the change goes into a new generation and generation 1 keeps what it gives.
	*/
	var GENERATION = 1;
	function toCode(spec) {
		return [
			1,
			spec.kind,
			spec.level,
			spec.rarity,
			spec.side,
			(spec.seed >>> 0).toString(36)
		].join(".");
	}
	/** The spec of a code, or null when it is not one: for codes that come from outside. */
	function readCode(code) {
		if (typeof code !== "string" || code.length > 64) return null;
		const parts = code.split(".");
		if (parts.length !== 6) return null;
		const [generation, kind, level, rarity, side, seed] = parts;
		const number = parseInt(seed, 36);
		const spec = {
			kind,
			level: Number(level),
			rarity,
			side,
			seed: number
		};
		return generation === String(1) && KINDS.includes(kind) && RARITIES.includes(rarity) && SIDES.includes(side) && Number.isInteger(spec.level) && spec.level >= 1 && spec.level <= 30 && Number.isInteger(number) && number >= 0 && number <= 0xffffffff && toCode(spec) === code ? spec : null;
	}
	function fromCode(code) {
		const spec = readCode(code);
		if (!spec) throw new Error(`item-gen: "${String(code).slice(0, 80)}" is not an item`);
		return spec;
	}
	// src/rng.ts
	/** Seeded numbers: the same seed gives the same item everywhere. Never Math.random, never the clock. */
	var Rng = class {
		constructor(seed) {
			this.a = seed >>> 0;
		}
		/** 0 to 1, 1 left out. */
		next() {
			this.a = this.a + 0x6d2b79f5 >>> 0;
			let t = this.a;
			t = Math.imul(t ^ t >>> 15, t | 1);
			t ^= t + Math.imul(t ^ t >>> 7, t | 61);
			return ((t ^ t >>> 14) >>> 0) / 4294967296;
		}
		range(min, max) {
			return min + this.next() * (max - min);
		}
		/** A whole number, both ends included. */
		int(min, max) {
			return min + Math.floor(this.next() * (max - min + 1));
		}
		chance(p) {
			return this.next() < p;
		}
		pick(list) {
			return list[Math.floor(this.next() * list.length)];
		}
		/** One key of a table of weights. */
		weighted(table) {
			const keys = Object.keys(table);
			let at = this.next() * keys.reduce((sum, key) => sum + table[key], 0);
			for (const key of keys) {
				at -= table[key];
				if (at < 0) return key;
			}
			return keys[keys.length - 1];
		}
	};
	/** A seed from words (FNV-1a), so "what it looks like" and "what it can do" draw from different streams. */
	function hash(text) {
		let h = 0x811c9dc5;
		for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
		h ^= h >>> 16;
		h = Math.imul(h, 0x85ebca6b);
		return (h ^ h >>> 13) >>> 0;
	}
	/** The stream of one item for one purpose. A new purpose gets a new word: old items keep what they were. */
	function stream(seed, purpose) {
		return new Rng(hash(`${seed >>> 0}/${purpose}`));
	}
	// src/stats.ts
	var line = (id, label, unit, base, grows, more = true, fine = 0) => ({
		id,
		label,
		unit,
		base,
		grows,
		more,
		fine
	});
	var gun = (damage, shots, mag, reload, range) => [
		line("damage", "Damage", "", damage, 1),
		line("rate", "Shots a second", "", shots, 0, true, 1),
		line("mag", "Magazine", "", mag, 0),
		line("reload", "Reload", "s", reload, 0, false, 1),
		line("range", "Range", "m", range, 0)
	];
	/** The base table: a level 1 common. The guns are Deckfire's five. */
	var BASE = {
		blaster: gun(13, 6, 14, .9, 26),
		scattergun: gun(98, 1.3, 5, 1.5, 10),
		repeater: gun(12, 9, 32, 1.6, 24),
		rail: gun(90, 1, 3, 1.9, 45),
		launcher: gun(85, .9, 3, 2.2, 30),
		helmet: [line("armor", "Armor", "", 10, 1), line("headshot", "Head shots hurt less", "%", 10, .5)],
		armor: [line("armor", "Armor", "", 26, 1), line("speed", "Speed", "%", -4, 0)],
		boots: [line("armor", "Armor", "", 6, 1), line("speed", "Speed", "%", 4, .5)],
		shield: [
			line("shield", "Shield", "", 25, 1),
			line("recharge", "Recharge a second", "", 5, .5, true, 1),
			line("delay", "Starts after", "s", 4, 0, false, 1)
		],
		medkit: [line("heal", "Heals", "", 40, 1)],
		stim: [line("speed", "Speed", "%", 25, .4), line("time", "Lasts", "s", 6, .4, true, 1)],
		cell: [line("shield", "Shield", "", 40, 1)],
		grenade: [line("damage", "Damage", "", 70, 1), line("blast", "Blast", "m", 3, .2, true, 1)]
	};
	var guns = ["main", "side"];
	var TRAITS = [
		{
			id: "quickhands",
			name: "Quick hands",
			text: "Reloads a quarter faster",
			on: "reload",
			times: .75,
			slots: guns
		},
		{
			id: "deepmag",
			name: "Deep magazine",
			text: "A third more shots",
			on: "mag",
			times: 1.34,
			slots: guns
		},
		{
			id: "longbore",
			name: "Long bore",
			text: "Reaches a quarter farther",
			on: "range",
			times: 1.25,
			slots: guns
		},
		{
			id: "hotload",
			name: "Hot load",
			text: "Hits a tenth harder",
			on: "damage",
			times: 1.1,
			slots: guns
		},
		{
			id: "lighttrigger",
			name: "Light trigger",
			text: "Fires a tenth faster",
			on: "rate",
			times: 1.1,
			slots: guns
		},
		{
			id: "layered",
			name: "Layered",
			text: "An eighth more armor",
			on: "armor",
			times: 1.125,
			slots: [
				"head",
				"body",
				"feet"
			]
		},
		{
			id: "padded",
			name: "Padded crown",
			text: "Head shots hurt a third less again",
			on: "headshot",
			times: 1.34,
			slots: ["head"]
		},
		{
			id: "featherweight",
			name: "Featherweight",
			text: "Half the weight",
			on: "speed",
			times: .5,
			slots: ["body"]
		},
		{
			id: "springsole",
			name: "Spring sole",
			text: "Half as fast again",
			on: "speed",
			times: 1.5,
			slots: ["feet"]
		},
		{
			id: "deepwell",
			name: "Deep well",
			text: "A fifth more shield",
			on: "shield",
			times: 1.2,
			slots: ["shield"]
		},
		{
			id: "quickcoil",
			name: "Quick coil",
			text: "Recharges a third faster",
			on: "recharge",
			times: 1.34,
			slots: ["shield"]
		},
		{
			id: "eager",
			name: "Eager",
			text: "Starts again a quarter sooner",
			on: "delay",
			times: .75,
			slots: ["shield"]
		}
	];
	var tidy = (value, fine) => Number(value.toFixed(fine));
	function numbers(spec) {
		const lines = BASE[spec.kind];
		const strength = levelTimes(spec.level) * RARITY[spec.rarity].times;
		const slot = SLOT_OF[spec.kind];
		const picks = stream(spec.seed, "traits");
		const pool = TRAITS.filter((trait) => trait.slots.includes(slot));
		const traits = [];
		while (pool.length && traits.length < RARITY[spec.rarity].traits) traits.push(pool.splice(Math.floor(picks.next() * pool.length), 1)[0]);
		const rng = stream(spec.seed, "numbers");
		const push = lines.map(() => 1);
		if (lines.length > 1) {
			const from = rng.int(0, lines.length - 1);
			const to = (from + rng.int(1, lines.length - 1)) % lines.length;
			const share = rng.range(0, .1);
			push[from] = 1 - share;
			push[to] = 1 + share;
		}
		return {
			stats: lines.map((row, i) => {
				const better = (1 + (strength - 1) * row.grows) * push[i];
				let times = row.more === false || row.base < 0 ? 1 / better : better;
				traits.forEach((trait) => trait.on === row.id && (times *= trait.times));
				const value = tidy(row.base * times, row.fine ?? 0);
				return {
					id: row.id,
					label: row.label,
					value,
					unit: row.unit,
					more: row.more !== false,
					times: tidy(times, 3)
				};
			}),
			traits,
			times: 1 + traits.length * .03
		};
	}
	// src/words.ts
	/** Names for an epic or a legendary, which has one of its own. */
	var OWN_NAMES = {
		gun: [
			"Last Word",
			"Quiet Argument",
			"Customs Declaration",
			"Second Opinion",
			"Long Goodbye",
			"Dry Dock",
			"Paid In Full",
			"Kind Regards",
			"Return To Sender",
			"Hard Vacuum",
			"Closing Time",
			"Cold Shoulder",
			"Loose Change",
			"Night Shift",
			"Dead Reckoning",
			"The Understudy",
			"Red Ledger",
			"Fair Warning",
			"Widow Maker's Mark",
			"Polite Request",
			"Overdue Notice",
			"Grave Mistake",
			"North Star",
			"Open Door Policy"
		],
		worn: [
			"Borrowed Time",
			"Old Faithful",
			"Thick Skin",
			"Second Wind",
			"The Long Coat",
			"Hull Plate Nine",
			"Good Standing",
			"Rainy Day",
			"Safe Harbour",
			"Iron Lung",
			"Lucky Number",
			"The Bulkhead",
			"Storm Shutter",
			"Hard Landing",
			"Quiet Night In",
			"Captain's Table",
			"Nine Lives",
			"The Undertow"
		]
	};
	/** One line on the card. What it does is in the numbers; this is who it is. */
	var WORDS = {
		gun: [
			"Somebody filed the number off.",
			"It pulls a little to the left. You get used to it.",
			"The grip is worn to another hand.",
			"Factory grease still in the action.",
			"Three notches. The fourth was never finished.",
			"It was issued, lost, sold and found.",
			"Smells of coolant and pennies.",
			"The safety is a suggestion.",
			"A sticker says THIS WAY UP.",
			"It has been under water. It did not mind.",
			"Kept clean by someone who had time.",
			"The manual was longer than the war.",
			"Rebuilt twice, from the same parts.",
			"It hums when nobody is talking.",
			"A dock crew had a raffle for it.",
			"Signed on the inside, where it hurts to look."
		],
		worn: [
			"The dent is from before.",
			"It fits better after the first hit.",
			"Patched by a careful hand.",
			"Somebody else's name on the collar.",
			"It has stopped worse than you will meet.",
			"A size too honest.",
			"The lining is newer than the outside.",
			"Smells of rain on hot metal.",
			"It was somebody's good one.",
			"Certified by an office that no longer exists.",
			"Warm, even in the cold sections.",
			"It creaks when you lie."
		],
		pocket: [
			"Best before a date nobody can read.",
			"One use. Read nothing, press here.",
			"Not for resale. Resold.",
			"The seal is good. Probably.",
			"Every crew has a drawer of these.",
			"Keep away from children and captains.",
			"It works faster than it should.",
			"Tastes of tin."
		]
	};
	// src/item.ts
	var isGun = (kind) => GUNS.includes(kind);
	var isPocket = (kind) => SLOT_OF[kind] === "pocket";
	var clean = (spec) => ({
		...spec,
		seed: spec.seed >>> 0,
		level: Math.max(1, Math.min(30, Math.round(spec.level) || 1))
	});
	/** The paint of an item: one of its maker's. */
	function lookOf(spec) {
		return stream(spec.seed, "paint").pick(LOOKS[spec.side]);
	}
	/** The whole item from its spec or its code. The same one gives the same item, always. */
	function item(from) {
		const spec = typeof from === "string" ? fromCode(from) : clean(from);
		const { kind, seed, level, rarity, side } = spec;
		const rng = stream(seed, "plate");
		const maker = rng.pick(MAKERS[side]);
		const model = `${maker.mark}-${rng.int(1, 9)}${rng.int(0, 9)}${rng.chance(.3) ? rng.pick([
			"A",
			"B",
			"C",
			"S",
			"X"
		]) : ""}`;
		const word = isGun(kind) ? "gun" : isPocket(kind) ? "pocket" : "worn";
		const name = (rarity === "epic" || rarity === "legendary") && !isPocket(kind) ? stream(seed, "name").pick(OWN_NAMES[word === "gun" ? "gun" : "worn"]) : isPocket(kind) ? `${maker.name} ${KIND_NAME[kind].toLowerCase()}` : `${maker.name} ${model}`;
		const { stats, traits, times } = numbers(spec);
		const power = Math.round(10 * levelTimes(level) * RARITY[rarity].times * times);
		const price = Math.max(2, Math.round((isPocket(kind) ? 4 : 22) * levelTimes(level) ** 2 * RARITY[rarity].price));
		return {
			...spec,
			code: toCode(spec),
			slot: SLOT_OF[kind],
			name,
			line: `${RARITY[rarity].name} ${KIND_NAME[kind].toLowerCase()}, level ${level}`,
			maker: maker.name,
			words: stream(seed, "words").pick(WORDS[word]),
			stats,
			traits: traits.map(({ id, name: label, text }) => ({
				id,
				name: label,
				text
			})),
			power,
			price,
			sells: Math.max(1, Math.floor(price / 4)),
			stack: isPocket(kind) ? 10 : 1
		};
	}
	/** What falls: a new item for a seed. Everything not asked for is the seed's to say. */
	function roll(wish) {
		const rng = stream(wish.seed, "roll");
		const kinds = wish.kind === void 0 ? KINDS : typeof wish.kind === "string" ? [wish.kind] : wish.kind;
		const kind = rng.pick(kinds);
		const luck = Math.max(0, wish.luck ?? 1);
		const table = Object.fromEntries(RARITIES.map((id, i) => [id, RARITY[id].weight * (i ? luck : 1)]));
		const rolled = rng.weighted(table);
		const side = rng.pick(SIDES);
		const seed = Math.floor(rng.next() * 4294967296);
		const rarity = wish.rarity ?? (isPocket(kind) && RARITIES.indexOf(rolled) > 2 ? "rare" : rolled);
		return item({
			kind,
			seed,
			level: wish.level ?? 1,
			rarity,
			side: wish.side ?? side
		});
	}
	/** What changes when `next` takes the place of `worn` (or of nothing). */
	function compare(next, worn) {
		return next.stats.map((stat) => {
			const other = worn?.stats.find(({ id }) => id === stat.id);
			const from = other ? other.value : 0;
			const gain = stat.value === from ? 0 : stat.value > from === stat.more ? 1 : -1;
			return {
				id: stat.id,
				label: stat.label,
				unit: stat.unit,
				from,
				to: stat.value,
				verdict: gain
			};
		});
	}
	var LINE = "#0b0d10";
	var Sheet = class Sheet {
		constructor(w, h) {
			this.w = w;
			this.h = h;
			this.cells = new Array(w * h).fill(".");
		}
		get(x, y) {
			return x < 0 || y < 0 || x >= this.w || y >= this.h ? "." : this.cells[y * this.w + x];
		}
		set(x, y, key) {
			if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.cells[y * this.w + x] = key;
		}
		/** Lay a part down with its top left at (x, y). Clear pixels leave what is under them. */
		put(rows, x, y) {
			rows.forEach((row, j) => {
				for (let i = 0; i < row.length; i++) if (row[i] !== ".") this.set(x + i, y + j, row[i]);
			});
		}
		/** The part and its mirror: `rows` is the left half, the middle line is not doubled. */
		mirror(rows, middle, y, shade = {}) {
			rows.forEach((row, j) => {
				for (let i = 0; i < row.length; i++) {
					const key = row[i];
					if (key === ".") continue;
					const far = row.length - 1 - i;
					this.set(middle - far, y + j, key);
					if (far > 0) this.set(middle + 1 + far - 1, y + j, far >= 2 && shade[key] ? shade[key] : key);
				}
			});
		}
		/** The dark line round everything drawn so far. */
		outline() {
			const at = [];
			for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) if (this.get(x, y) === "." && [
				[1, 0],
				[-1, 0],
				[0, 1],
				[0, -1]
			].some(([dx, dy]) => ![".", "o"].includes(this.get(x + dx, y + dy)))) at.push(y * this.w + x);
			at.forEach((i) => this.cells[i] = "o");
		}
		/** The box round what is drawn: left, top, width, height (all 0 when nothing is). */
		box() {
			let [left, top, right, bottom] = [
				this.w,
				this.h,
				-1,
				-1
			];
			this.cells.forEach((key, i) => {
				if (key === ".") return;
				const [x, y] = [i % this.w, Math.floor(i / this.w)];
				left = Math.min(left, x);
				right = Math.max(right, x);
				top = Math.min(top, y);
				bottom = Math.max(bottom, y);
			});
			return right < 0 ? [
				0,
				0,
				0,
				0
			] : [
				left,
				top,
				right - left + 1,
				bottom - top + 1
			];
		}
		/** A new sheet of this size with what is drawn in its middle. */
		centred(w, h) {
			const [left, top, width, height] = this.box();
			if (width > w || height > h) throw new Error(`item-gen: ${width} x ${height} does not fit in ${w} x ${h}`);
			const out = new Sheet(w, h);
			const [ox, oy] = [Math.floor((w - width) / 2), Math.floor((h - height) / 2)];
			for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) out.set(ox + x, oy + y, this.get(left + x, top + y));
			return out;
		}
		rows() {
			const out = [];
			for (let y = 0; y < this.h; y++) out.push(this.cells.slice(y * this.w, (y + 1) * this.w).join(""));
			return out;
		}
		/** The colours it uses and its rows as indexes into them. */
		art(palette) {
			const pal = [];
			const at = /* @__PURE__ */ new Map();
			return {
				pal,
				rows: this.rows().map((row) => Array.from(row, (key) => {
					if (key === ".") return ".";
					if (!at.has(key)) {
						if (!palette[key]) throw new Error(`item-gen: "${key}" is not in the palette`);
						at.set(key, "0123456789abcdefghijklmnopqrstuvwxyz"[pal.length]);
						pal.push(palette[key]);
					}
					return at.get(key);
				}).join(""))
			};
		}
	};
	// src/art/gear.ts
	/**
	* What is worn and what goes in a pocket. Most of it is the same on both sides, so only the left half is drawn (the
	* last column is the middle) and the right half is its mirror, one step darker: the light comes from the left.
	*/
	var SHADE = {
		h: "l",
		l: "m",
		m: "d",
		T: "S",
		S: "s",
		A: "a"
	};
	var C = 15;
	var SHELLS = [
		[
			".......hhh",
			".....hhlll",
			"...hhlllll",
			"..hlllllmm",
			"..llllmmmm",
			".hlllmmmmm",
			".llmmmmmmm",
			".llmmmmmmm",
			".lmmmmmmmm",
			".lmmmmmmmm",
			".lmmmmmmmm",
			".mmmmmmmmm",
			".mmmmmmmmm",
			"..mmmmmmmm",
			"..dmmmmmmm",
			"...ddddddd"
		],
		[
			"....hhhhhh",
			"...hllllll",
			"..hlllllll",
			"..llllmmmm",
			"..llmmmmmm",
			"..lmmmmmmm",
			"..lmmmmmmm",
			"..lmmmmmmm",
			"..mmmmmmmm",
			"..mmmmmmmm",
			".lmmmmmmmm",
			".lmmmmmmmm",
			".mmmmmmmmm",
			".ddmmmmmmm",
			"..ddmmmmmm",
			"....dddddd"
		],
		[
			".......TTT",
			".....TTSSS",
			"...TTSSSSS",
			"..TSSSSSSS",
			"..TSSSssss",
			".TSSSsmmmm",
			".TSSsmmmmm",
			".TSSsmmmmm",
			".TSSsmmmmm",
			".SSSsmmmmm",
			".SSSsmmmmm",
			".SSSSsmmmm",
			"TSSSSssmmm",
			"SSSSSSssss",
			".SSSSSSSSS",
			"..ssssssss"
		],
		[
			"........hA",
			"......hhlA",
			"....hhlllA",
			"...hlllmmA",
			"..hllmmmmA",
			"..llmmmmmm",
			".hlmmmmmmm",
			"dllmmmmmmm",
			"ddlmmmmmmm",
			"ddlmmmmmmm",
			"dllmmmmmmm",
			".lmmmmmmmm",
			".mmmmmmmmm",
			"..mmmmmmmm",
			"...ddmmmmm",
			".....ddddd"
		]
	];
	var VISORS = [
		[
			"oooooooo",
			"ogGGgggg",
			"oggggggg",
			"oooooooo"
		],
		[
			"..ooooo.",
			".ogGgggg",
			"oggggggg",
			".ogggggg",
			"..oooooo"
		],
		[
			"oooooooo",
			"ooogGGGg",
			"oooooooo"
		],
		[
			".oooo...",
			"ogGggo..",
			"oggggo..",
			".oooo..."
		],
		[
			"oooooooo",
			"ogoGoGoG",
			"oooooooo"
		]
	];
	var JAWS = [
		[".dododo", ".dddddd"],
		[".aAAAAA", "..aaaaa"],
		[
			"...SSSS",
			"..sSoSo",
			"...ssss"
		],
		["......d"]
	];
	var TORSOS = [
		[
			"....SS......",
			"...SSSs.....",
			"..hhlSSs....",
			".hllllSSsooo",
			".lllmmlSSSSS",
			"hllmmhhllSSS",
			"llmdhllllhhh",
			"lmd.llllllll",
			"mmd.llmmmmmm",
			"dd..lmmmmmmm",
			".S..lmmmmmmm",
			".S..mmmmmmmm",
			".s..ddmmmmmm",
			"....SSdddddd",
			"....SSSSSSSS",
			"....sSSSSSSS",
			"....llmmSSSS",
			"....mmmmssss",
			"....dddd...."
		],
		[
			".....TT.....",
			"....TSSS....",
			"..TTSSSSo...",
			".TSSSSSSSooo",
			".TSSSShhhlll",
			"TSSSShllllll",
			"TSSsSlllllll",
			"SSs.Slmmmmmm",
			"SSs.Smmmmmmm",
			"Ss..Sddmmmmm",
			"Ss..TSSddddd",
			"ll..TSSSSSSS",
			"dd..aAAAAAAA",
			"....TSSSSSSo",
			"....TSSSSSSo",
			"....TSSSSSso",
			"....SSSSSSso",
			"....SSSSSsso",
			"....ssssss.."
		],
		[
			"..hhhl......",
			".hlllll.....",
			"hllllllm....",
			"lllmmmmmdooo",
			"llmmmmmmdlll",
			"lmmmmmmdhlll",
			"mmmmmmdhllll",
			"ddmmmd.lllmm",
			".dddd..llmmm",
			".SS....lmmmm",
			".SS....mmmmm",
			".ll....mmmmm",
			"lmmd...dmmmm",
			"mmmd...SdddS",
			"ddd...hllSSS",
			"......lmmlSS",
			"......mmmmdS",
			"......dddd.."
		].map((row) => row.padEnd(12, ".")),
		[
			"....TT......",
			"....TSs.....",
			"...TSSSs....",
			"...TSSSSsooo",
			"...SSSSSSSSS",
			"..TSSSSSSSSS",
			"..SSSSSSSSSS",
			"..s.TSSSSSSS",
			"....TllllSSS",
			"....SlmmmSSS",
			"....SmmmdSSS",
			"....SSSSSSSS",
			"....aAAAAAAA",
			"....TllSllSS",
			"....SmmSmmSS",
			"....SddSddSS",
			"....SSSSSSSS",
			"....ssssssss"
		]
	];
	var EMBLEMS = [
		[
			".A",
			"Ag",
			".a"
		],
		["gG", "gg"],
		["AAA", "aaa"],
		[
			"A.",
			"aA",
			".a"
		],
		[
			".gG",
			"gGG",
			".gg"
		],
		[""]
	];
	var BOOTS = [
		[
			".lllll...",
			".lmmmm...",
			".TSSSs...",
			".TSSSs...",
			".lmmmd...",
			".TSSSs...",
			".TSSSss..",
			".TSSSSss.",
			".llmmmmmd",
			"lmmmmmmmd",
			"ddddddddd",
			"aAAAAAAAa"
		],
		[
			"hllll....",
			"lmmmm....",
			"lmAmm....",
			"lmAmm....",
			"lmmmd....",
			".lmmd....",
			".lmmmd...",
			"hllmmmmd.",
			"lmmmmmmmd",
			"mmmmmmmmd",
			"ooooooooo",
			"gGg..gGg."
		],
		[
			".TTSS....",
			".TSSSs...",
			".aAAAa...",
			".TSSSs...",
			".TSSSs...",
			".TSSSs...",
			".aAAAas..",
			".TSSSSSs.",
			".TSSSSSSs",
			".ssssssss",
			".dddddddd"
		]
	];
	var FIELDS = [
		[
			".......gggg",
			".....gg....",
			"...gg......",
			"..g......mm",
			"..g....mmll",
			".g....mlldd",
			".g....mldgg",
			"g....mlldgG",
			"g....mlldGG",
			".g....mldgg",
			".g....mlldd",
			"..g....mmll",
			"..g......mm",
			"...gg......",
			".....gg....",
			".......gggg"
		],
		[
			"ggGGGgggggg",
			"gllllllllhh",
			"gllllllllll",
			"glmmmmmmmmm",
			"glmmmmmmaAA",
			"glmmmmmaAAA",
			"glmmmmmaAAg",
			"glmmmmmaAgG",
			"glmmmmmaAgG",
			".gmmmmmmaAg",
			".gmmmmmmmaA",
			"..gmmmmmmmm",
			"..gdmmmmmmm",
			"...gddmmmmm",
			"....gddmmmm",
			".....ggdddd",
			".......gggg"
		],
		[
			"....ggggggg",
			"...gG......",
			"..gG...gggg",
			".gG...gG...",
			"ll...gG..mm",
			"lmm.gG..mll",
			"lmd.g...mlG",
			"lmd.g...mGG",
			"lmd.g...mlG",
			"lmm.gg..mll",
			"ld...gg..dd",
			".gg...gg...",
			"..gg...gggg",
			"...gg......",
			"....ggggggg"
		]
	];
	var POCKETS = {
		medkit: [[
			".......xxx",
			"......xx..",
			".xwwwwwwww",
			".wwwwwwwww",
			".wwwwwwwrr",
			".wwwwwwwrr",
			".wwwwrrrrr",
			".wwwwrrrrr",
			".wwwwwwwrr",
			".wwwwwwwrr",
			".xxxxxxxxx",
			".AAAAAAAAA",
			".aaaaaaaaa"
		], [
			"....SSSSSS",
			"..TTTTTTTT",
			"..TSSSSSSS",
			"..TSSwwwww",
			"..TSSwwwrr",
			"..TSSwrrrr",
			"..TSSwwwrr",
			"..TSSwwwww",
			"..TSSSSSSS",
			"..ssssssss",
			"..dd....mm"
		]],
		stim: [[
			".....mmm",
			"......ml",
			"......ml",
			"...hllll",
			"....xwww",
			"....xgGg",
			"....xgGg",
			"....xggg",
			"....xgGg",
			"....xggg",
			"....dddd",
			".....mmm",
			"......ml",
			"......xw",
			".......w",
			".......w"
		], [
			"....aAAA",
			"....aAAA",
			".....mml",
			"....xwww",
			"...xwggG",
			"...xggGg",
			"...xgggg",
			"...xgGgg",
			"...xgggg",
			"...xwggg",
			"....xxxx",
			"....dddd"
		]],
		cell: [[
			"....hlll",
			"....mmmm",
			"..llllll",
			"..lmmmmm",
			"..lgGGgg",
			"..lgGggg",
			"..lmmmmm",
			"..lgGGgg",
			"..lgGggg",
			"..lmmmmm",
			"..lgGGgg",
			"..lgGggg",
			"..dddddd",
			"....aAAA"
		], [
			"......hh",
			"....hlll",
			"..hlldgG",
			"..lldgGG",
			".lldgGGg",
			".lmdgGgg",
			".lmdgggg",
			"..mmdggg",
			"..dmmdgg",
			"....dmmm",
			"......dd"
		]],
		grenade: [
			[
				".....mml",
				"..xxxmml",
				".x....mm",
				".x..llll",
				"...lmmmm",
				"..lmAAAA",
				"..lmmmmm",
				"..lmmmmm",
				"..lmaaaa",
				"..dmmmmm",
				"...ddddd"
			],
			[
				".....hll",
				".....mmm",
				"....llll",
				"....lmmm",
				"....lgGg",
				"....lmmm",
				"....lgGg",
				"....lmmm",
				"....lgGg",
				"....dmmm",
				"....dddd"
			],
			[
				".......A",
				".....mml",
				"...llmmm",
				"..lmmmmm",
				"..mmgGGg",
				"..mmgGGg",
				"..dmmmmm",
				"...ddmmm",
				".....dda"
			]
		]
	};
	function gearSheet(kind, rng) {
		const sheet = new Sheet(40, 40);
		if (kind === "helmet") {
			const shell = rng.pick(SHELLS);
			const jaw = rng.pick(JAWS);
			sheet.mirror(shell, C, 4, SHADE);
			sheet.mirror(rng.pick(VISORS), C, 10);
			sheet.mirror(jaw, C, 16);
			if (rng.chance(.3)) sheet.put([
				"A",
				"A",
				"m",
				"m"
			], 7, 4);
		} else if (kind === "armor") {
			sheet.mirror(rng.pick(TORSOS), C, 4, SHADE);
			sheet.put(rng.pick(EMBLEMS), 10, 11);
		} else if (kind === "boots") {
			const boot = rng.pick(BOOTS);
			sheet.put(boot.map((row) => row.replace(/[hlmTSAG]/g, (key) => ({
				h: "m",
				l: "m",
				m: "d",
				T: "S",
				S: "s",
				A: "a",
				G: "g"
			})[key])), 16, 5);
			sheet.put(boot, 6, 8);
		} else if (kind === "shield") sheet.mirror(rng.pick(FIELDS), C, 4, {
			h: "l",
			l: "m",
			A: "a"
		});
		else sheet.mirror(rng.pick(POCKETS[kind]), C, 6, {
			h: "l",
			l: "m",
			m: "d",
			T: "S",
			S: "s",
			A: "a",
			w: "x"
		});
		return sheet;
	}
	// src/art/guns.ts
	var p = (axis, ...rows) => ({
		axis,
		rows
	});
	var b = (axis, sight, mag, grip, ...rows) => ({
		axis,
		sight,
		mag,
		grip,
		rows
	});
	var GRIPS = [
		p(0, "sSS", "sSS", ".sS", ".sSS", ".sss"),
		p(0, "SST", "sST", "sSS", "sSS", "aaa"),
		p(0, "sST", ".sS", ".sSS", "..sS", "..ss")
	];
	var SIGHTS = [
		p(1, "d..d", "mmmm"),
		p(2, ".lll.", "mgGmd", ".d.d."),
		p(2, "lmmmmd", "gmmmmd", ".d..d."),
		p(1, "..A", "dmm")
	];
	var CLASSES = {
		blaster: {
			stocks: [],
			bodies: [
				b(2, 2, 6, 1, "llllllllh.", "mmmmmmmmml", "mmmaAAammm", "dddddddddd", ".dd...dd.."),
				b(2, 3, 6, 1, "..lllllhh..", ".mmmmmmmmll", "mmmgGgGgmmm", "mmdddddddd.", "dd........."),
				b(3, 1, 7, 2, ".hhhhh......", "lllllllllll.", "mmmmmmmmmmml", "mmaaaaAAAmmm", "dddddddddd..", "..ddd......."),
				b(2, 2, 5, 1, "lllll..ll", "mmmmmmmmmm", "mSSSSmmgGm", "ddddddddd.")
			],
			barrels: [
				p(1, "llld", "mmgG", "ddda"),
				p(1, "hhlll", "gGgGG", "ddddd"),
				p(1, ".lll.", "mmmgG", ".ddd."),
				p(2, "..aA", "llmmA", "mmmgG", "dddmA", "..aa")
			],
			mags: [
				p(0, "gG", "gg"),
				p(0, "mmm", "dgd"),
				p(0, "")
			],
			sights: .45
		},
		scattergun: {
			stocks: [
				p(1, "SSSSS.", "sSSSSS", "sSSSss", "sSSs..", "ss...."),
				p(1, ".TTSSS", "TSSSSS", "sSSsss", "sSs..."),
				p(1, "mm....", "dmmmmm", "dm....", "dmm...", "ddd...")
			],
			bodies: [
				b(2, 2, 5, 1, "lllllllll.", "mmmmmmmmml", "mmmaaammmm", "dddddddddd", ".ddd......"),
				b(2, 3, 5, 1, ".hllllllh.", "mmmmmmmmmm", "mAAmSSSSmm", "mddddddddd", "dd........"),
				b(3, 2, 4, 1, "..lll.....", "llllllllll", "mmmmmmmmmm", "mmgmgmgmmm", "dddddddddd")
			],
			barrels: [
				p(2, "llllllllll", "mmmmmmmmmo", "dddddddddd", "lllllllllo", "mmmmmmmmmm"),
				p(2, "hhhhhhhhll", "mmmmmmmmmm", "SSSSSmmmmo", "sssssddddm", ".....ddddd"),
				p(2, "........aA", "lllllllllA", "mmmmmmmmoo", "ddTSSSSddA", "..sssss.aa"),
				p(2, ".......ll", "hllllllmm", "mmmmmmmgG", "dddddddmm", ".ssss..dd")
			],
			mags: [
				p(0, ".dmmd.", "dmAAmd", "dmaamd", ".dddd."),
				p(0, "dSSd", "dssd"),
				p(0, "rwrwr", "rwrwr")
			],
			sights: .25
		},
		repeater: {
			stocks: [
				p(1, "mmmmm.", "dmmmmm", "dm..dd", "dm....", "dd...."),
				p(1, "llmmmm", "dSSSSm", "dSSsdd", "ddd..."),
				p(1, "d.....", "dmmmmm", "d.....", "d.....")
			],
			bodies: [
				b(2, 3, 5, 1, "llllllllll", "mmmmmmmmml", "mmaAAmmmmm", "dddddddddd", "dddd...dd."),
				b(2, 2, 5, 1, ".lllllllhh", "mmmmmmmmmm", "mdmdmdmgGm", "mmmmmmmmmm", "dddddddddd"),
				b(3, 3, 6, 1, "...dddd...", "hlllllllll", "mmmmmmmmmm", "mmmmAAAAmm", "dddddddddd", ".ddd......")
			],
			barrels: [
				p(1, "lllllll..", "mdmdmdmll", "ddddddd.."),
				p(1, "hlhlhlh...", "mmmmmmmmdd", "SSSSSdd...", "sssss....."),
				p(2, ".......A.", "llllllllm", "mdmdmdmmo", "dddddddam", ".......a."),
				p(1, "llllllll", "mmmmmmmo", "llllllll", "mmmmmmmo", "dddddddd")
			],
			mags: [
				p(0, "mmm", "mml", ".mml", ".mml", "..dd"),
				p(0, ".mmmm.", "mmaamm", "maAAam", "mmaamm", ".dddd."),
				p(0, "mmml", "mgGl", "mgGl", "dddd"),
				p(0, "SSS", "SST", "SST", "SST", "sss")
			],
			sights: .6
		},
		rail: {
			stocks: [
				p(1, "mmmmm", "dmmmm", "d..dd", "dd..."),
				p(1, "SSSmm", "sSSSm", "ssss."),
				p(1, "ll...", "mmmmm", "dd...")
			],
			bodies: [
				b(2, 1, 4, 1, ".lllllll", "mmmmmmml", "mmgGGgmm", "dddddddd", ".dd....."),
				b(2, 1, 4, 1, "hhhllll.", "mmmmmmmm", "mAAAmgGm", "dddddddd"),
				b(2, 2, 4, 1, "ll....ll", "mmmmmmmm", "mmaaaamm", "ddddddd.")
			],
			barrels: [
				p(1, "lmlmlmlmlm.l", "gGgGgGgGgGgG", "dmdmdmdmdm.d"),
				p(1, "llllllllllll", "g.gGg.gGg.gG", "dddddddddddd"),
				p(2, "A...A...A...", "mmmmmmmmmmml", "gggGgggGgggG", "dddddddddddd", "a...a...a..."),
				p(1, "hllll.......", "mmmmmmmmmmgG", "ddddd.......")
			],
			mags: [
				p(0, "mgm", "mGm", "dgd"),
				p(0, "AAA", "aaa"),
				p(0, "mm", "dd")
			],
			sights: .85
		},
		launcher: {
			stocks: [
				p(2, "lm", "mm", "oo", "mm", "dd"),
				p(2, ".l.", "lmm", "mmm", "mdd", ".d."),
				p(2, "A.", "mm", "mm", "mm", "a.")
			],
			bodies: [
				b(3, 6, 8, 5, "hhhhhhhhhhhhhh", "llllllllllllll", "mmmmmmmmmmmmmm", "mmmAAAAAAmmmmm", "mmmmmmmmmmmmmm", "dddddddddddddd"),
				b(3, 5, 8, 5, ".hhhh....hhhh.", "llllllllllllll", "mmmmmmmmmmmmmm", "SSSSmmmmmmSSSS", "ssssmmmmmmssss", "dddddddddddddd"),
				b(3, 6, 9, 5, "llllllllllll..", "mmmmmmmmmmmmll", "mmmmmmmmmmmmmm", "mwmwmwmmmgGgGm", "mmmmmmmmmmmmmm", "dddddddddddd..")
			],
			barrels: [
				p(2, "A.....", "Arr...", "orrrw.", "arr...", "a....."),
				p(3, "..ll", "llmm", "mmmm", "mmoo", "mmoo", "dddd", "..dd"),
				p(2, "lAl...", "mAmr..", "mAmrrw", "dadr..", "dad..."),
				p(2, "lll", "mgG", "mGG", "mgG", "ddd")
			],
			mags: [
				p(0, "sSS", ".sS", ".ss"),
				p(0, "mm", "dd"),
				p(0, "")
			],
			sights: .7
		}
	};
	/** The gun with no line round it yet, and where the hand and the muzzle are on it. */
	function gunSheet(kind, rng) {
		const parts = CLASSES[kind];
		const sheet = new Sheet(64, 40);
		const axis = 18;
		const stock = parts.stocks.length ? rng.pick(parts.stocks) : null;
		const body = rng.pick(parts.bodies);
		const barrel = rng.pick(parts.barrels);
		const mag = rng.pick(parts.mags);
		const grip = rng.pick(GRIPS);
		const sight = rng.next() < parts.sights ? rng.pick(SIGHTS) : null;
		const left = 12;
		const under = axis - body.axis + body.rows.length - 1;
		sheet.put(grip.rows, left + body.grip, under);
		if (mag.rows[0]) sheet.put(mag.rows, left + body.mag, under);
		if (stock) sheet.put(stock.rows, left - stock.rows[0].length, axis - stock.axis);
		sheet.put(barrel.rows, left + body.rows[0].length, axis - barrel.axis);
		sheet.put(body.rows, left, axis - body.axis);
		if (sight) sheet.put(sight.rows, left + body.sight, axis - body.axis - sight.axis);
		return sheet;
	}
	/**
	* The same guns for the hand of a 16 pixel person: one small silhouette a class, in the item's own colours. Longer than
	* eleven pixels reads as a spear.
	*/
	var HELD = {
		blaster: [{
			rows: [
				".lllgG",
				"dmmaA.",
				".s...."
			],
			gripX: 1,
			gripY: 1,
			muzzle: 4
		}, {
			rows: [
				".llmgG",
				"smmmmg",
				".s...."
			],
			gripX: 1,
			gripY: 1,
			muzzle: 4
		}],
		scattergun: [{
			rows: [
				"SSlllll.",
				"sSmmmmmA",
				"..sdAA.."
			],
			gripX: 2,
			gripY: 1,
			muzzle: 5
		}, {
			rows: [
				".Slllllm",
				"SSmmmmmo",
				"..dSSSmm"
			],
			gripX: 2,
			gripY: 1,
			muzzle: 5
		}],
		repeater: [{
			rows: [
				".lllllll.",
				"dmmAmmdmo",
				".sddA....",
				"...AA...."
			],
			gripX: 1,
			gripY: 1,
			muzzle: 7
		}, {
			rows: [
				"..llllll.",
				"SmmmgmmmA",
				".s.mm....",
				"...mm...."
			],
			gripX: 1,
			gripY: 1,
			muzzle: 7
		}],
		rail: [{
			rows: [
				".mgmgmg...",
				"dmmmmmmmmgG",
				".sd........"
			].map((row) => row.padEnd(11, ".")),
			gripX: 2,
			gripY: 1,
			muzzle: 8
		}, {
			rows: [
				".AA.......l",
				"SSmmmgGgGgG",
				"..s.......d"
			],
			gripX: 2,
			gripY: 1,
			muzzle: 8
		}],
		launcher: [{
			rows: [
				"olllllll",
				"ommmmmAr",
				"ommmmmar",
				"..s....."
			],
			gripX: 2,
			gripY: 2,
			muzzle: 5
		}, {
			rows: [
				".llAlll.",
				"ommAmmgG",
				"dddadddg",
				"..s....."
			],
			gripX: 2,
			gripY: 2,
			muzzle: 5
		}]
	};
	// src/draw.ts
	/** Every picture is this many pixels square, so any item fits any place in a bag. */
	var PICTURE = 32;
	function paletteOf(spec) {
		const { metal, soft, accent, glow } = lookOf(spec);
		return {
			d: metal[0],
			m: metal[1],
			l: metal[2],
			h: metal[3],
			s: soft[0],
			S: soft[1],
			T: soft[2],
			a: accent[0],
			A: accent[1],
			g: glow[0],
			G: glow[1],
			o: LINE,
			w: "#e8eef4",
			x: "#aab4c0",
			r: "#d8323e"
		};
	}
	var specOf = (from) => typeof from === "string" ? fromCode(from) : from;
	/** The picture for a bag or a card: 32 x 32, clear behind. */
	function picture(from) {
		const spec = specOf(from);
		const rng = stream(spec.seed, "shape");
		const drawn = isGun(spec.kind) ? gunSheet(spec.kind, rng) : gearSheet(spec.kind, rng);
		const box = drawn.box();
		const sheet = new Sheet(box[2] + 2, box[3] + 2);
		for (let y = 0; y < box[3]; y++) for (let x = 0; x < box[2]; x++) sheet.set(x + 1, y + 1, drawn.get(box[0] + x, box[1] + y));
		sheet.outline();
		return sheet.centred(32, 32).art(paletteOf(spec));
	}
	/** The gun in the hand of a 16 pixel person, or null for what is not a gun. */
	function held(from) {
		const spec = specOf(from);
		if (!isGun(spec.kind)) return null;
		const shape = stream(spec.seed, "held").pick(HELD[spec.kind]);
		const [w, h] = [Math.max(...shape.rows.map((row) => row.length)), shape.rows.length];
		const sheet = new Sheet(w, h);
		sheet.put(shape.rows, 0, 0);
		return {
			...sheet.art(paletteOf(spec)),
			gripX: shape.gripX,
			gripY: shape.gripY,
			muzzle: shape.muzzle
		};
	}
	/** The colours a worn piece gives the person in it, or null for what is not worn. */
	function worn(from) {
		const spec = specOf(from);
		if (![
			"helmet",
			"armor",
			"boots",
			"shield"
		].includes(spec.kind)) return null;
		const { metal, accent, glow } = lookOf(spec);
		return {
			dark: metal[0],
			main: metal[1],
			light: metal[2],
			accent: spec.kind === "shield" ? glow[0] : accent[1]
		};
	}
	/** Put art on a canvas with its top left at (x, y), each pixel `scale` canvas pixels. `dim` paints it all one colour. */
	function draw(ctx, art, x = 0, y = 0, scale = 1, dim) {
		art.rows.forEach((row, j) => {
			for (let i = 0; i < row.length;) {
				let run = 1;
				while (i + run < row.length && row[i + run] === row[i]) run++;
				if (row[i] !== ".") {
					ctx.fillStyle = dim ?? art.pal[parseInt(row[i], 36)];
					ctx.fillRect(x + i * scale, y + j * scale, run * scale, scale);
				}
				i += run;
			}
		});
	}
	/** The art on a canvas of its own size. Needs a document. */
	function canvasOf(art, scale = 1) {
		const canvas = document.createElement("canvas");
		canvas.width = art.rows[0].length * scale;
		canvas.height = art.rows.length * scale;
		draw(canvas.getContext("2d"), art, 0, 0, scale);
		return canvas;
	}
	// src/kit.ts
	var HABITS = {
		civilian: {
			has: {
				side: .15,
				feet: .4,
				pocket: .3
			},
			main: {},
			above: -2,
			luck: .4
		},
		keeper: {
			has: {
				main: .35,
				side: .7,
				body: .25,
				pocket: .6
			},
			main: {
				scattergun: 6,
				repeater: 1
			},
			above: 0,
			luck: 1
		},
		medic: {
			has: {
				side: .5,
				head: .2,
				body: .4,
				feet: .6,
				pocket: 1
			},
			main: {},
			above: 0,
			luck: .8
		},
		trader: {
			has: {
				main: .15,
				side: .8,
				body: .3,
				feet: .7,
				shield: .3,
				pocket: .8
			},
			main: {
				scattergun: 2,
				repeater: 2,
				rail: 1
			},
			above: 1,
			luck: 1.6
		},
		guard: {
			has: {
				main: .75,
				side: 1,
				head: .8,
				body: .95,
				feet: .9,
				shield: .25,
				pocket: .4
			},
			main: {
				repeater: 5,
				scattergun: 3,
				rail: 1
			},
			above: 1,
			luck: .8
		},
		soldier: {
			has: {
				main: 1,
				side: .8,
				head: 1,
				body: 1,
				feet: 1,
				shield: .4,
				pocket: .7
			},
			main: {
				repeater: 6,
				rail: 2,
				scattergun: 1,
				launcher: 1
			},
			above: 2,
			luck: 1
		},
		raider: {
			has: {
				main: .7,
				side: 1,
				head: .4,
				body: .6,
				feet: .7,
				shield: .15,
				pocket: .5
			},
			main: {
				scattergun: 5,
				repeater: 3,
				launcher: 1
			},
			above: 1,
			luck: 1.2
		},
		boss: {
			has: {
				main: 1,
				side: 1,
				head: .8,
				body: 1,
				feet: 1,
				shield: 1,
				pocket: 1
			},
			main: {
				launcher: 3,
				rail: 3,
				repeater: 3,
				scattergun: 2
			},
			above: 4,
			luck: 6
		}
	};
	var ROLES = Object.keys(HABITS);
	var ORDER = [
		"main",
		"side",
		"head",
		"body",
		"feet",
		"shield",
		"pocket"
	];
	function kitFor(person) {
		const habit = HABITS[person.role];
		const kit = {};
		for (const slot of ORDER) {
			const rng = stream(person.seed, `kit/${slot}`);
			if (!rng.chance(habit.has[slot] ?? 0)) continue;
			const seed = Math.floor(rng.next() * 4294967296);
			const level = Math.max(1, Math.min(30, Math.round(person.level + habit.above + rng.range(-1.5, 1.5))));
			const side = rng.chance(.8) ? person.side : void 0;
			kit[slot] = roll({
				seed,
				kind: slot === "main" ? rng.weighted(habit.main) : slot === "side" ? "blaster" : slot === "head" ? "helmet" : slot === "body" ? "armor" : slot === "feet" ? "boots" : slot === "shield" ? "shield" : rng.pick(person.role === "medic" ? ["medkit", "stim"] : [
					"medkit",
					"stim",
					"cell",
					"grenade"
				]),
				level,
				luck: habit.luck,
				...side ? { side } : {}
			});
		}
		return kit;
	}
	/** The level of a place from its seed and how rough it is (0 a quiet town, 1 a war). Neighbours differ, a place never does. */
	function levelOf(seed, rough) {
		const own = stream(seed, "place").range(-2, 2);
		return Math.max(1, Math.min(30, Math.round(1 + Math.max(0, Math.min(1, rough)) * 27 + own)));
	}
	/** What a shop has on its shelves: `day` changes the stock, the same day gives the same shelf to everybody. */
	function stockOf(shop) {
		return Array.from({ length: shop.count }, (_, i) => {
			const rng = stream(shop.seed, `shelf/${shop.day}/${i}`);
			const seed = Math.floor(rng.next() * 4294967296);
			const level = Math.max(1, Math.min(30, shop.level + rng.int(-1, 1)));
			return roll({
				seed,
				kind: shop.kinds,
				level,
				...rng.chance(.6) ? { side: shop.side } : {},
				...shop.rarity ? { rarity: shop.rarity } : {}
			});
		});
	}
	exports.BASE = BASE;
	exports.GENERATION = GENERATION;
	exports.GUNS = GUNS;
	exports.KINDS = KINDS;
	exports.KIND_NAME = KIND_NAME;
	exports.LOOKS = LOOKS;
	exports.MAKERS = MAKERS;
	exports.MAX_LEVEL = MAX_LEVEL;
	exports.PICTURE = PICTURE;
	exports.POCKET = POCKET;
	exports.RARITIES = RARITIES;
	exports.RARITY = RARITY;
	exports.ROLES = ROLES;
	exports.Rng = Rng;
	exports.SIDES = SIDES;
	exports.SLOT_OF = SLOT_OF;
	exports.TRAITS = TRAITS;
	exports.WORN = WORN;
	exports.canvasOf = canvasOf;
	exports.compare = compare;
	exports.draw = draw;
	exports.fromCode = fromCode;
	exports.hash = hash;
	exports.held = held;
	exports.isGun = isGun;
	exports.isPocket = isPocket;
	exports.item = item;
	exports.kitFor = kitFor;
	exports.levelOf = levelOf;
	exports.levelTimes = levelTimes;
	exports.lookOf = lookOf;
	exports.picture = picture;
	exports.readCode = readCode;
	exports.roll = roll;
	exports.stockOf = stockOf;
	exports.stream = stream;
	exports.toCode = toCode;
	exports.worn = worn;
	return exports;
})({});
