/**
 * Museum-Grade Counted Cross-Stitch Pattern Registry & Tactile Thread Renderer
 * 《闽都窨韵 · MINDU & BLOOM》
 *
 * Contains:
 * - 9 bespoke 34×34 Fuzhou botanical & heritage cross-stitch specimen matrices
 * - Procedural warm-linen & dark-linen cross-stitch running border tiles
 * - 26-row high-contrast Didone serif cross-stitch bitmap font for "MINDU & BLOOM"
 * - Scattered dark-linen miniature atelier motifs
 * - Tactile HiDPI silk-floss `×` cross-stitch canvas renderer
 */

export const SPECIMEN_PATTERNS = [
  {
    "index": 0,
    "id": "hibiscus",
    "aliases": [
      "01-lacquerware",
      "lacquerware",
      "03-hibiscus",
      "hibiscus",
      "foshang",
      "poppy",
      "red-head",
      "01-head"
    ],
    "storyIndex": 0,
    "storyCode": "01",
    "storyName": "坊巷红焙",
    "storyEn": "RED SILENCE",
    "role": "初嗅 · HEAD",
    "nameZh": "佛桑花",
    "nameEn": "FUZHOU HIBISCUS",
    "latin": "Hibiscus rosa-sinensis",
    "width": 34,
    "height": 34,
    "palette": {
      "k": "#26070c",
      "d": "#640b13",
      "m": "#96141e",
      "r": "#c41d27",
      "h": "#e23941",
      "p": "#e8565d",
      "y": "#eab952",
      "w": "#fae09b",
      "s": "#283a1f",
      "g": "#4a6636",
      "l": "#739256"
    },
    "grid": [
      "..................................",
      "..................................",
      "..................ppppppp.........",
      "..........ppp....pppppppp.........",
      ".........ppppphh.hpphppppp........",
      "........ppphhhhhhhhhhhhhpp........",
      "........ppphhhhrhhhhhhhhhh........",
      "........phhhhrhrhrhrhrhhhh........",
      ".......pphhrhrrrrrrrrryywh........",
      ".......hhhhrrrrdddddrrypy.........",
      "........hrrrrrddddddppryrrr.......",
      ".........drrdddddddppdmmrrrr......",
      "..........drmdddykppddmmrrrrd.....",
      "........rrmmmdddkpkkddmmmmrrrd....",
      ".......drrrmmdddkkydddmmmrrrrr....",
      ".......rrrmmmmddddddddmmmmrrrr....",
      ".......rrrmmmmmddddddmmmmmmmrd....",
      ".......rrrmmmmmmdddmmmmmmmrr......",
      ".......rrrmmmmmmmmmmmmmmmmr.......",
      ".......drmmmmmmmmmmmmmm..d........",
      "........drrdmmdmmmmmmmm...........",
      "...............mmmmmmmm...........",
      ".........l.ll..mmmmmmmd...........",
      "........llllll.mmmmmmmd...........",
      "........gllgllgsdmmmmd............",
      "........ssglllgsgssssss...........",
      ".........ssssglsssgggllg..........",
      "..........sssssgslllgll...........",
      "..............sgsglllll...........",
      "..............sg..lll.............",
      ".............sg...................",
      ".............sg...................",
      ".............sg...................",
      ".............s...................."
    ]
  },
  {
    "index": 1,
    "id": "tanyang-tea",
    "aliases": [
      "02-oil-umbrella",
      "oil-umbrella",
      "tanyang-tea",
      "black-tea",
      "tanyang",
      "tea",
      "red-heart",
      "01-heart"
    ],
    "storyIndex": 0,
    "storyCode": "01",
    "storyName": "坊巷红焙",
    "storyEn": "RED SILENCE",
    "role": "茶骨 · HEART",
    "nameZh": "坦洋工夫",
    "nameEn": "TANYANG CONGOU",
    "latin": "Camellia sinensis",
    "width": 34,
    "height": 34,
    "palette": {
      "d": "#1c2c1b",
      "m": "#2f4a2a",
      "l": "#4e703f",
      "v": "#85a469",
      "b": "#4b2c1b",
      "c": "#804e2a",
      "a": "#c7862e",
      "y": "#e6b858",
      "w": "#f7df9c"
    },
    "grid": [
      "..................................",
      "..................................",
      "......................c...........",
      "......................a...........",
      ".....................ca...........",
      "....................cwy...........",
      "....................cwy...........",
      "...........mvvv....cwwy...........",
      "...........mvvvvv..cway...........",
      "...........mmvvvv.ccwyy...........",
      "...........mmlvvvvccwyy...........",
      "............mmvvvvcwyy............",
      "............mmmvlvcwy.ddddddd.....",
      ".............mmmvlcwadddddddmm....",
      ".......ll.....mmmvccdddddmmvvl....",
      "....dllllllll...mmbddddmmvvmll....",
      ".....mvmllllll....bddmmvvmllll....",
      ".....dmvvmlllll..bddmvvmlllll.....",
      ".....dddvvmllll..bdvvmmlllll......",
      ".....dddmmvvmllm.bddmlllllll......",
      "......ddddmvvmmd.bc.dmlll.........",
      "......dddddmmvvdbc................",
      ".......dddddddvdbc................",
      ".........dddddddbc.d..............",
      "..........d.....b.ddddd...........",
      "...............bddddddddd.........",
      "...............bdvvvvvvvdd........",
      "...............bcmllllllll........",
      "..............bc..lllllll.........",
      "..............bc.....l............",
      "..........ba..bc..................",
      "...........bbbbbbbbcb.............",
      "...................bbb............",
      ".................................."
    ]
  },
  {
    "index": 2,
    "id": "old-banyan",
    "aliases": [
      "06-old-banyan",
      "old-banyan",
      "banyan",
      "gurong",
      "ficus",
      "red-base",
      "01-base"
    ],
    "storyIndex": 0,
    "storyCode": "01",
    "storyName": "坊巷红焙",
    "storyEn": "RED SILENCE",
    "role": "尾韵 · BASE",
    "nameZh": "百年古榕",
    "nameEn": "ANCIENT BANYAN",
    "latin": "Ficus microcarpa",
    "width": 34,
    "height": 34,
    "palette": {
      "k": "#17271a",
      "d": "#27432a",
      "m": "#42683f",
      "l": "#69905a",
      "s": "#95b57c",
      "b": "#3b2a1f",
      "t": "#634936",
      "r": "#8d6f54",
      "p": "#b39779"
    },
    "grid": [
      "..................................",
      "..................................",
      "..................................",
      ".................s................",
      "..............ssssssss............",
      "...........ssssssssllll...........",
      "..........sslllsssllmmlls.........",
      "........sssllmllsllmmmmlsslm......",
      ".......llllllmmlllmmmmmmlllm......",
      "......sllmmmllmmmdmmmmmmmmml......",
      "....ssslmmmmmlmmdddmmmmmddssssl...",
      "...llllmmmmmmmmddddddmmddlllllm...",
      "...mmmdmmmmddddddmmmddddmlmmmmmm..",
      "...mddkdddmdkkkdmmmdkkddmmmddddm..",
      "...mdkkkkmmdkkdmmmddkkkddddkkkdd..",
      "...dddddddddddddddddddkkkkddddk...",
      ".....dddkkkddddkkkkkddkkkkkddkk...",
      "......dkkkkkdddkkkkkkkkkkkkkk.....",
      "......t..r.t..kkbkkk.t.r..t.......",
      "......t..r.t..r.tbtb.t.r..t.......",
      "......t..r.t..rbtttb.t.r..t.......",
      "......t..r.t..rbtttb.t.r..t.......",
      "......t..r.t..rbtttb.t.r..t.......",
      "......t..r.t..rbtttbbt.r..t.......",
      ".........r....rbtttbbt.r..t.......",
      "......p..r....bbtttbbt.r..t.......",
      ".........r..p.bbtttbbt.r..p.......",
      ".........r...bbbtttbbt.r..........",
      ".........r...rbbttt.bpbr..........",
      ".........r..bpbbttt.bbbr..........",
      ".........pbbbbb.ttt..bbpbb........",
      "........d.dmbmd.dmtmd.dmbmd.......",
      "..........bbk..kttk..k.bbb........",
      ".................................."
    ]
  },
  {
    "index": 3,
    "id": "fuzhou-jasmine",
    "aliases": [
      "04-fuzhou-jasmine",
      "fuzhou-jasmine",
      "jasmine",
      "moli",
      "rain-head",
      "02-head"
    ],
    "storyIndex": 1,
    "storyCode": "02",
    "storyName": "烟山雨窨",
    "storyEn": "AFTER RAIN",
    "role": "初嗅 · HEAD",
    "nameZh": "单瓣茉莉",
    "nameEn": "SINGLE-PETAL JASMINE",
    "latin": "Jasminum sambac",
    "width": 34,
    "height": 34,
    "palette": {
      "s": "#1d2f1d",
      "d": "#2c4729",
      "g": "#4a6c40",
      "l": "#739463",
      "o": "#6f7368",
      "c": "#c8c6b8",
      "w": "#f0eee6",
      "p": "#ffffff",
      "a": "#d4a442",
      "y": "#f5cf6e"
    },
    "grid": [
      "..................................",
      "..................................",
      "..................................",
      "..................................",
      ".............oo.............oo....",
      ".......o....owo...........occp....",
      ".......cpo.ocwo..dg.......ccwp....",
      ".......cwppocpo.slgg....opcwpo....",
      ".......ocwpcwpoooolgg..ocpwpo.....",
      "........ocwcwpcccccogg.cwpco......",
      "......ooppcacwwwppolgg.cpo........",
      ".....oppwwwyawppooslgg.gs.sss.....",
      "....owwcccpwwwco.ssdlsssssssss....",
      "......oooopcppwco..ss.sslllldss...",
      ".........pwcoppco....ss.dgddllg...",
      "........gpwcooppc...ss...ggggg....",
      "......gggpcoggsoo..ss.....gg......",
      "......slloolllls...s.wosss.oo.....",
      ".......ssosssss...ssscpossowo.....",
      "........ssssss...ssssowpocwpo.....",
      ".............s..ss..docwocpos.....",
      ".............s.ss....oocawplds....",
      ".......ggg...sss...opppwyaccog....",
      ".....gggggg...ssssowwccowppwco....",
      "....dllldggd.sssllsooo.pwoopppo...",
      ".....ssdllllss..dllsss.pwo........",
      "......sssssss...ggdldsspco........",
      ".......sssss....gggdldsoc.........",
      ".........ss......ggggls.o.........",
      "........ss........ggggg...........",
      ".......ss.........................",
      ".......s..........................",
      "..................................",
      ".................................."
    ]
  },
  {
    "index": 4,
    "id": "slate-moss",
    "aliases": [
      "05-shoushan-stone",
      "shoushan-stone",
      "slate-moss",
      "moss",
      "qingshi",
      "bluestone",
      "rain-heart",
      "02-heart"
    ],
    "storyIndex": 1,
    "storyCode": "02",
    "storyName": "烟山雨窨",
    "storyEn": "AFTER RAIN",
    "role": "茶骨 · HEART",
    "nameZh": "青石板苔",
    "nameEn": "BLUESTONE MOSS",
    "latin": "Bryum argenteum",
    "width": 34,
    "height": 34,
    "palette": {
      "k": "#272f36",
      "b": "#4a5661",
      "q": "#7e8e9c",
      "d": "#1c301d",
      "m": "#335430",
      "l": "#568049",
      "s": "#86ad72",
      "w": "#cddfc1"
    },
    "grid": [
      "..................................",
      "..................................",
      "..................................",
      "..................................",
      "...............s..................",
      "..................................",
      "...............w......s...........",
      "..........s....l.....l............",
      "..........wl.........l............",
      ".......s...l..l.....l.....s.......",
      ".......w....ssmm..s.m.....w.......",
      ".......l.....ll....l......l.......",
      "........l.....lww..l.....l........",
      "........l...wwllwwwl.....l........",
      "........s.mlswlslslwss..s.m.......",
      ".........l.llslswllswsl.l.........",
      ".........lslmlsslmllsslls.........",
      ".........lllmmlllmmwlssll.........",
      ".......s.lmlmwmmllmdmsslm.........",
      "......ssslmlmmddmlmdmlwwslsw......",
      ".....mlssllmmmdddmmlmllsslllss....",
      ".....mmlslwdmlldmmlslmmwslmmls....",
      "....llmmlllddmllmdmllmmmlllmml....",
      "....mlmdmmlmddmlmmdmllmdmllmdd....",
      "....dmmmddmmmddmmmddmmmddmmmdd....",
      "....ddmmdddmmdddmmmdddmmdddmmd....",
      "....bbdbbbbdmmdddmmqqqdmdddddd....",
      "....kkkbbbbbbddbbbbbbbbbbdddqq....",
      "....kkkkkkbbbbbbbbkkkkkbbbkkkk....",
      "..........kkkkkkkkk...kkkkk.......",
      "..................................",
      "..................................",
      "..................................",
      ".................................."
    ]
  },
  {
    "index": 5,
    "id": "cangshan-rain",
    "aliases": [
      "07-shangxiahang",
      "shangxiahang",
      "cangshan-rain",
      "rain-vetiver",
      "vetiver",
      "cangshan",
      "rain",
      "rain-base",
      "02-base"
    ],
    "storyIndex": 1,
    "storyCode": "02",
    "storyName": "烟山雨窨",
    "storyEn": "AFTER RAIN",
    "role": "尾韵 · BASE",
    "nameZh": "仓山雨雾",
    "nameEn": "CANGSHAN VETIVER & RAIN",
    "latin": "Chrysopogon zizanioides",
    "width": 34,
    "height": 34,
    "palette": {
      "k": "#2a1e18",
      "t": "#594130",
      "r": "#7f6849",
      "o": "#b29a72",
      "d": "#253a26",
      "m": "#3d5c3a",
      "l": "#5e8053",
      "s": "#8aa87c",
      "c": "#6a8a91",
      "w": "#a4c4ca"
    },
    "grid": [
      "..................................",
      "..................................",
      ".................m................",
      "...............l.m.s..............",
      "....c......m...l.m.s...d.....c....",
      "....c......m.s.l.m.s.l.d.....c....",
      "....w...l...ms.l.m.s.l.d.....w....",
      "........ll..mss.lm.s.ld...m.......",
      ".........l..m.s.lm.s.ld..mm.......",
      "......s...l..ms.lm.slld..m........",
      ".......s..l..ms.lm.sl.dcmm..s.....",
      "........s..l.msslm.slddwm..s......",
      ".........s.llmmslm.sld.mm.s.......",
      "..........s.l.mslmssld.m.s........",
      ".......c..wsllmslmslldmms.........",
      ".......w...sslmslmsld.ms..c...c...",
      "............sl.mlmsldmss..w...c...",
      ".............slmsmsldms.......w...",
      ".............slmsmldms............",
      "..............smsmlds.............",
      "..............ttttttt.............",
      "..............kkkkkkt.............",
      ".....c........tttttttt............",
      ".....w.........rokoro.t.....c.....",
      "..............orokoooot.....w.....",
      "..............orokooro.t..........",
      ".............oro.ko.oro...........",
      ".............oro.ko.oro...........",
      "............o.ro.ko.or.o..........",
      "...........ooro..ko...roo.........",
      "...........o.ro.oko..or.o.........",
      "..........o..r..ok...or...........",
      "............r....k....r...........",
      ".................................."
    ]
  },
  {
    "index": 6,
    "id": "minjiang-olive",
    "aliases": [
      "09-minjiang-olive",
      "minjiang-olive",
      "olive",
      "ganlan",
      "green-olive",
      "night-head",
      "03-head"
    ],
    "storyIndex": 2,
    "storyCode": "03",
    "storyName": "双杭夜炭",
    "storyEn": "NIGHT THREAD",
    "role": "初嗅 · HEAD",
    "nameZh": "闽江青橄榄",
    "nameEn": "MINJIANG GREEN OLIVE",
    "latin": "Canarium album",
    "width": 34,
    "height": 34,
    "palette": {
      "b": "#473122",
      "t": "#7a5c42",
      "d": "#162b1c",
      "m": "#24442b",
      "g": "#3b613e",
      "o": "#4d6b26",
      "j": "#7ea83e",
      "h": "#b3d45e",
      "w": "#eef6c8"
    },
    "grid": [
      "..................................",
      "..................................",
      "..................................",
      "..................................",
      "....................g.............",
      "....................mg............",
      "...................dmg..hhhjj.....",
      "...........m.......dmgg.hhjjoob...",
      "...........dg......ddmghhjjoobb...",
      "...........dmg.....ddmgbjjooo.....",
      "...........ddmg.....dmg..oob......",
      "............dmgg....dmg.btdddd....",
      "............dmmg.....ddttbmmmdd...",
      "....dg......ddmg.....ddb..mggmmd..",
      ".....mgg.....ddmg...btb.....gggg..",
      ".....dmgg.....dmm..btb............",
      ".....ddmgg.....dd.ttb.............",
      "......dmmg......dtb.b.............",
      ".......dmgg....btb..bhhh..........",
      ".......ddmg...ttb...hhhhhh........",
      ".........dm.btb.....ojjhhhh.......",
      "..........ddtbb.....ojjjjhh.......",
      "..........ttbohhw....ojjjjj.......",
      "........btb..ojhhh...oooojj.......",
      ".......btbmddjjjhh....ooooo.......",
      "......ttb.gmdojjjhh...............",
      "....btb..ggddoojjjh...............",
      "....bb...gmdd.oojj................",
      ".........gmd...ooo................",
      ".........gd.......................",
      ".........m........................",
      "..................................",
      "..................................",
      ".................................."
    ]
  },
  {
    "index": 7,
    "id": "pine-smoke",
    "aliases": [
      "08-luoxing-pagoda",
      "luoxing-pagoda",
      "pine-smoke",
      "pine",
      "smoke",
      "charcoal",
      "night-heart",
      "03-heart"
    ],
    "storyIndex": 2,
    "storyCode": "03",
    "storyName": "双杭夜炭",
    "storyEn": "NIGHT THREAD",
    "role": "茶骨 · HEART",
    "nameZh": "炭焙松烟",
    "nameEn": "CHARCOAL PINE SMOKE",
    "latin": "Pinus massoniana",
    "width": 34,
    "height": 34,
    "palette": {
      "k": "#231c24",
      "b": "#4c3527",
      "e": "#c94c28",
      "y": "#f2a944",
      "d": "#1a2f22",
      "m": "#2f523a",
      "l": "#587f60",
      "i": "#333a5c",
      "v": "#5e678c",
      "a": "#9ba3be"
    },
    "grid": [
      "..................................",
      "..................................",
      "..................................",
      "..................a...............",
      ".................aa...............",
      ".................a.....a..........",
      "................aa......a.........",
      "................aa......a.........",
      "................aa......a.........",
      "................aa......v.........",
      "................ii.....a..........",
      "................ia....aa..........",
      "..........a.....ia...aa...........",
      "...........a...viv..aa............",
      "...............vi..a..............",
      "...............ii..........d.m....",
      "........m.l.d.viv..........d.m....",
      ".......d.ml.d.viv...m.l.d..d.m.l..",
      ".......ddm..d.viv..d..l.d.md.ml..d",
      "......lld.mld.iiv..d.ml..m.dmlldd.",
      ".....m.lldmld.viv...dmld.mldmldd..",
      "......mmmldld.vii...dmldmlldddmmm.",
      "....dddddmll...yiie.dmlmlldddllll.",
      "..........dmbb.kkkk..mdlddbmmdd...",
      ".............b.eyyek.mlmmm.....dd.",
      "..............keyyebbbmb.........d",
      ".........mm....kkkkbb.............",
      "...........mmmmbbb................",
      ".........ddddlm...................",
      ".......bbbllmm....................",
      ".......bb..mmd....................",
      "...........m.d....................",
      "............d.....................",
      ".................................."
    ]
  },
  {
    "index": 8,
    "id": "night-bloom",
    "aliases": [
      "night-bloom",
      "night-lantern",
      "lantern",
      "shuanghang",
      "night-base",
      "03-base"
    ],
    "storyIndex": 2,
    "storyCode": "03",
    "storyName": "双杭夜炭",
    "storyEn": "NIGHT THREAD",
    "role": "尾韵 · BASE",
    "nameZh": "双杭夜灯",
    "nameEn": "SHUANGHANG NIGHT BLOOM",
    "latin": "Nocturne Serica",
    "width": 34,
    "height": 34,
    "palette": {
      "k": "#231f2e",
      "b": "#473b4f",
      "i": "#312b5c",
      "v": "#5c4da0",
      "l": "#8d79de",
      "p": "#bfb2f2",
      "a": "#df9636",
      "y": "#f5cc62",
      "w": "#fff2be",
      "d": "#78141c",
      "r": "#bf222b"
    },
    "grid": [
      "..................................",
      "..................................",
      "..................................",
      "..................................",
      ".......kkkkkkkkkkb................",
      ".....kkkkkkk.....b................",
      ".................b................",
      ".................a................",
      ".............kkkkkkkkk............",
      ".............kakakakak............",
      ".............ilvlllvli......l.....",
      "............ivvllallvvi....lyl....",
      "......l....ivlvaaaaavlvi....l.....",
      ".....lyl...ivvvyyyyyvvvi..........",
      "......l...iiavvyyyyyvvaii.........",
      "..........ivavvywwwyvvavi.........",
      "..........ivavvwwwwwvvavi.........",
      "..........ivavvywwwyvvavi.........",
      "..........iiavvyyyyyvvaii.........",
      "...........ivvvyyyyyvvvi..........",
      "...........ivlvaaaaavlvi....l.....",
      "........l...ivvllallvvi....p......",
      ".......p.....ilvlllvli............",
      ".............kakakakak............",
      ".............kkkkkkkkk............",
      ".................y................",
      ".................r................",
      ".................r................",
      "................rdr...............",
      "................rdr...............",
      "................rdr...............",
      "................rd.r..............",
      "...............rrd.r..............",
      ".................d................"
    ]
  }
];

export const SPECIMEN_PATTERN_MAP = Object.freeze(
  SPECIMEN_PATTERNS.reduce((acc, item) => {
    acc[item.id] = item;
    for (const alias of item.aliases) {
      acc[alias] = item;
    }
    return acc;
  }, {})
);

/**
 * Resolve a specimen pattern flexibly by numeric index (0..8), id/alias string,
 * or metadata object containing { id, index, nameZh, nameEn, latin }.
 */
export function getSpecimenPattern(keyOrIndex) {
  if (typeof keyOrIndex === 'number' && Number.isFinite(keyOrIndex)) {
    return SPECIMEN_PATTERNS[Math.max(0, Math.min(SPECIMEN_PATTERNS.length - 1, Math.floor(keyOrIndex)))];
  }
  if (typeof keyOrIndex === 'string') {
    const norm = keyOrIndex.trim().toLowerCase();
    if (SPECIMEN_PATTERN_MAP[norm]) return SPECIMEN_PATTERN_MAP[norm];
    const match = SPECIMEN_PATTERNS.find(
      (s) =>
        s.id.includes(norm) ||
        norm.includes(s.id) ||
        s.nameZh.includes(keyOrIndex) ||
        s.nameEn.toLowerCase().includes(norm) ||
        s.latin.toLowerCase().includes(norm)
    );
    if (match) return match;
  }
  if (keyOrIndex && typeof keyOrIndex === 'object') {
    if (typeof keyOrIndex.patternId === 'string') return getSpecimenPattern(keyOrIndex.patternId);
    if (typeof keyOrIndex.id === 'string') return getSpecimenPattern(keyOrIndex.id);
    if (typeof keyOrIndex.nameZh === 'string') return getSpecimenPattern(keyOrIndex.nameZh);
    if (typeof keyOrIndex.name === 'string') return getSpecimenPattern(keyOrIndex.name);
    if (typeof keyOrIndex.index === 'number') return getSpecimenPattern(keyOrIndex.index);
  }
  return SPECIMEN_PATTERNS[0];
}

export const BORDER_PATTERNS = {
  // Exact homage to f_35_8.jpg: hollow charcoal cross-stitch diamonds floating cleanly over scalloped crimson dots
  top: {
    palette: {
      r: "#b41d26",
      k: "#211d1b",
      y: "#c99b44",
      g: "#465b36",
    },
    grid: [
      "........k...........",
      ".......k.k..........",
      "......k...k.........",
      ".......k.k..........",
      "........k...........",
      "..rr..rr..rr..rr..rr",
      "rr..rr..rr..rr..rr..",
    ],
  },
  // Exact mirror of top border (f_35_8.jpg): scalloped crimson wave above, hollow black diamonds below
  bottom: {
    palette: {
      r: "#b41d26",
      k: "#211d1b",
      y: "#c99b44",
      g: "#465b36",
    },
    grid: [
      "rr..rr..rr..rr..rr..",
      "..rr..rr..rr..rr..rr",
      "........k...........",
      ".......k.k..........",
      "......k...k.........",
      ".......k.k..........",
      "........k...........",
    ],
  },
  // Exact homage to f_43_2.jpg: delicate alternating crimson '+' blossom and olive 'v' leaf chevron with ivory tips
  footer: {
    palette: {
      r: "#c81d25",
      d: "#7a1219",
      g: "#567042",
      w: "#e6dfd2",
    },
    grid: [
      "..r....g...g..",
      ".rwr....g.g...",
      "..r......g....",
      "d.d.d.d.d.d.d.",
    ],
  },
};

export const WORDMARK_FONT = {
  "I": [
    "########",
    "########",
    ".######.",
    "..####..",
    "..####..",
    "..####..",
    "..####..",
    "..####..",
    "..####..",
    "..####..",
    "..####..",
    "..####..",
    "..####..",
    "..####..",
    "..####..",
    "..####..",
    "..####..",
    "..####..",
    "..####..",
    "..####..",
    "..####..",
    "..####..",
    "..####..",
    ".######.",
    "########",
    "########"
  ],
  "M": [
    "######.......#######",
    "######.......#######",
    "..####........####..",
    "..####........####..",
    "..#####......#####..",
    "..#####......#####..",
    "..#####......#####..",
    "..#####......#####..",
    "..######.....#####..",
    "..######....######..",
    "..##.###....######..",
    "..##.###....#.####..",
    "..##.####...#.####..",
    "..##.####...#.####..",
    "..##..###..##.####..",
    "..##..###..##.####..",
    "..##..####.#..####..",
    "..##..####.#..####..",
    "..##...#####..####..",
    "..##...#####..####..",
    "..##...####...####..",
    "..##...####...####..",
    "..##....###...####..",
    "..##....###...####..",
    "######..###.########",
    "######......########"
  ],
  "N": [
    "######...######",
    "######...######",
    "..####.....##..",
    "..#####....##..",
    "..#####....##..",
    "..#####....##..",
    "..######...##..",
    "..######...##..",
    "..##.###...##..",
    "..##.####..##..",
    "..##.####..##..",
    "..##..###..##..",
    "..##..####.##..",
    "..##..####.##..",
    "..##...###.##..",
    "..##...######..",
    "..##...######..",
    "..##....#####..",
    "..##....#####..",
    "..##....#####..",
    "..##.....####..",
    "..##.....####..",
    "..##.....####..",
    "..##......###..",
    "######....###..",
    "######....###.."
  ],
  "D": [
    "#########.......",
    "##########......",
    "..####..###.....",
    "..####...###....",
    "..####....###...",
    "..####.....###..",
    "..####.....###..",
    "..####.....####.",
    "..####......###.",
    "..####......###.",
    "..####......####",
    "..####......####",
    "..####......####",
    "..####......####",
    "..####......####",
    "..####......####",
    "..####......###.",
    "..####......###.",
    "..####.....####.",
    "..####.....###..",
    "..####.....###..",
    "..####....###...",
    "..####...###....",
    "..####..###.....",
    "##########......",
    "#########......."
  ],
  "U": [
    "########.######",
    "########.######",
    "..####.....##..",
    "..####.....##..",
    "..####.....##..",
    "..####.....##..",
    "..####.....##..",
    "..####.....##..",
    "..####.....##..",
    "..####.....##..",
    "..####.....##..",
    "..####.....##..",
    "..####.....##..",
    "..####.....##..",
    "..####.....##..",
    "..####.....##..",
    "..####.....##..",
    "..####.....##..",
    "..####.....##..",
    "..####.....##..",
    "...###.....##..",
    "...###.....##..",
    "...####...##...",
    "....###...##...",
    ".....######....",
    "......####....."
  ],
  "B": [
    "##########.....",
    "##########.....",
    "..####...###...",
    "..####...###...",
    "..####....###..",
    "..####....###..",
    "..####....###..",
    "..####....###..",
    "..####....###..",
    "..####...###...",
    "..####...###...",
    "..#########....",
    "..#########....",
    "..####..####...",
    "..####...####..",
    "..####....####.",
    "..####.....###.",
    "..####.....####",
    "..####.....####",
    "..####.....####",
    "..####.....###.",
    "..####.....###.",
    "..####....####.",
    "..####...####..",
    "############...",
    "##########....."
  ],
  "L": [
    "########.....",
    "########.....",
    "..####.......",
    "..####.......",
    "..####.......",
    "..####.......",
    "..####.......",
    "..####.......",
    "..####.......",
    "..####.......",
    "..####.......",
    "..####.......",
    "..####.......",
    "..####.......",
    "..####.......",
    "..####.......",
    "..####.......",
    "..####.......",
    "..####......#",
    "..####.....##",
    "..####.....##",
    "..####.....##",
    "..####....###",
    "..####....###",
    "#############",
    "#############"
  ],
  "O": [
    ".......#.......",
    ".....#####.....",
    "....###.###....",
    "...###...###...",
    "..###.....###..",
    "..###.....###..",
    ".####.....####.",
    ".###.......###.",
    ".###.......###.",
    ".###.......###.",
    ".###.......###.",
    "####.......####",
    "####.......####",
    "####.......####",
    "####.......####",
    ".###.......###.",
    ".###.......###.",
    ".###.......###.",
    ".###.......###.",
    ".####.....####.",
    "..###.....###..",
    "..###.....###..",
    "...###...###...",
    "....###.###....",
    ".....#####.....",
    ".......#......."
  ],
  "&": [
    ".......#........",
    ".....#####......",
    "....######......",
    "...###...##.....",
    "...###...##.....",
    "...###...##.....",
    "...###...##.....",
    "...###...##.....",
    "...####..##.....",
    "...#####........",
    "...#####........",
    "....####........",
    ".....####.......",
    "...#############",
    "..##############",
    "..###.#####.##..",
    ".####..####.##..",
    ".###...####.#...",
    ".###....#####...",
    ".###....#####...",
    ".###.....####...",
    ".###.....####...",
    "..###....#####..",
    "..####...#######",
    "...#############",
    "....#####..#####"
  ],
  " ": [
    "....",
    "....",
    "....",
    "....",
    "....",
    "....",
    "....",
    "....",
    "....",
    "....",
    "....",
    "....",
    "....",
    "....",
    "....",
    "....",
    "....",
    "....",
    "....",
    "....",
    "....",
    "....",
    "....",
    "....",
    "....",
    "...."
  ]
};

/**
 * Delicate miniature counted cross-stitch botanical sprigs scattered across
 * Section 3's dark woven linen backdrop (homage to frames 00:26-00:31).
 */
export const ATELIER_BG_MOTIFS = [
  {
    id: 'mini-rosette',
    palette: { p: '#8c7e7c', h: '#b3a39e', c: '#6e5256', g: '#4b5a42' },
    grid: [
      '....pp.....',
      '..ppphpp...',
      '.pphchhpp..',
      '..ppphpp...',
      '....pp.g...',
      '......g....',
      '.....g.g...',
      '....g......',
    ],
  },
  {
    id: 'mini-jasmine',
    palette: { w: '#9e978e', c: '#7a7268', y: '#a38d65', g: '#4c5c43' },
    grid: [
      '...w.......',
      '..www..w...',
      '.wwywwww...',
      '..www..w...',
      '...w..g....',
      '.....gg....',
      '....g......',
    ],
  },
  {
    id: 'mini-hibiscus-bud',
    palette: { r: '#7d3a41', h: '#a4565e', d: '#4f2227', g: '#46543d' },
    grid: [
      '....rh.....',
      '...rhrh....',
      '..drhrhd...',
      '...drhd....',
      '....gg.....',
      '...g..g....',
      '....g......',
    ],
  },
  {
    id: 'mini-cluster',
    palette: { p: '#918583', h: '#b5aaa6', d: '#5c5252', g: '#47553f' },
    grid: [
      '..hp....hp.',
      '.hphh..hph.',
      '..dp....dp.',
      '....g..g...',
      '.....gg....',
      '....g......',
    ],
  },
];

// ---- Color utility cache for fast 60fps tactile silk-floss rendering ----
const _rgbCache = new Map();

export function parseHexRgb(hex) {
  let rgb = _rgbCache.get(hex);
  if (rgb) return rgb;
  const clean = hex.startsWith('#') ? hex.slice(1) : hex;
  const num = parseInt(clean, 16);
  rgb = [(num >> 16) & 255, (num >> 8) & 255, num & 255];
  _rgbCache.set(hex, rgb);
  return rgb;
}

function shiftRgb(rgb, delta) {
  const r = Math.max(0, Math.min(255, rgb[0] + delta));
  const g = Math.max(0, Math.min(255, rgb[1] + delta));
  const b = Math.max(0, Math.min(255, rgb[2] + delta));
  return `rgb(${r},${g},${b})`;
}

/**
 * Draw a single tactile counted cross-stitch (`\` under-thread + `/` over-thread
 * with woven relief shadow and micro silk sheen) at pixel cell (x, y, cellSize).
 */
export function drawCrossStitch(ctx, x, y, cellSize, hexColor, options = {}) {
  const {
    alpha = 1,
    scale = 1,
    darkGround = false,
    glint = 0,
  } = options;

  if (alpha <= 0.005 || scale <= 0.01) return;

  const rgb = parseHexRgb(hexColor);
  const s = cellSize * scale;
  const cx = x + cellSize * 0.5;
  const cy = y + cellSize * 0.5;
  const half = s * (darkGround ? 0.39 : 0.415);
  const x0 = cx - half;
  const y0 = cy - half;
  const x1 = cx + half;
  const y1 = cy + half;

  const strokeW = Math.max(1.1, s * (darkGround ? 0.265 : 0.315));
  const prevAlpha = ctx.globalAlpha;
  if (alpha < 0.999) ctx.globalAlpha = prevAlpha * alpha;

  ctx.lineCap = 'round';

  // Subtle woven bed shadow beneath the thread crossing
  const dropOffset = Math.max(0.5, s * 0.075);
  ctx.strokeStyle = darkGround ? 'rgba(0, 0, 0, 0.52)' : 'rgba(26, 20, 15, 0.20)';
  ctx.lineWidth = strokeW * 1.18;
  ctx.beginPath();
  ctx.moveTo(x0, y0 + dropOffset);
  ctx.lineTo(x1, y1 + dropOffset);
  ctx.moveTo(x0, y1 + dropOffset);
  ctx.lineTo(x1, y0 + dropOffset);
  ctx.stroke();

  // First stitch leg (\) — slightly deeper shaded under-thread
  ctx.strokeStyle = shiftRgb(rgb, -24);
  ctx.lineWidth = strokeW;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.stroke();

  // Second stitch leg (/) — main sunlit silk over-thread
  ctx.strokeStyle = shiftRgb(rgb, glint > 0 ? Math.round(glint * 55) : 4);
  ctx.lineWidth = strokeW;
  ctx.beginPath();
  ctx.moveTo(x0, y1);
  ctx.lineTo(x1, y0);
  ctx.stroke();

  // Crisp silk-twist specular micro-highlight right across the top-thread ridge
  if (s >= 5.2) {
    ctx.strokeStyle = glint > 0.15
      ? `rgba(255, 245, 232, ${Math.min(0.75, 0.26 + glint * 0.55)})`
      : (darkGround ? 'rgba(255, 235, 230, 0.16)' : 'rgba(255, 252, 244, 0.24)');
    ctx.lineWidth = Math.max(0.65, strokeW * 0.34);
    ctx.beginPath();
    ctx.moveTo(cx - half * 0.42, cy + half * 0.42 - 0.35);
    ctx.lineTo(cx + half * 0.42, cy - half * 0.42 - 0.35);
    ctx.stroke();
  }

  if (alpha < 0.999) ctx.globalAlpha = prevAlpha;
}

/**
 * Draw a tiled procedural cross-stitch running border spanning full canvas width.
 */
export function renderCrossStitchBorder(canvas, borderKey, options = {}) {
  const border = BORDER_PATTERNS[borderKey] || BORDER_PATTERNS.top;
  const darkGround = options.darkGround ?? borderKey === 'footer';
  const targetCell = options.cellSize ?? (borderKey === 'footer' ? 6 : 6.2);
  const progress = options.progress ?? 1;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const rect = canvas.getBoundingClientRect();
  const cssW = Math.max(300, Math.round(rect.width || canvas.clientWidth || 1200));
  const rows = border.grid.length;
  const padY = options.padY ?? 4;
  const cssH = Math.ceil(rows * targetCell + padY * 2);

  if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    canvas.style.height = `${cssH}px`;
  }

  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, cssW, cssH);

  const tileCols = border.grid[0].length;
  const totalCols = Math.floor(cssW / targetCell);
  const offsetX = (cssW - totalCols * targetCell) * 0.5;
  const maxVisibleCol = Math.ceil(totalCols * Math.max(0, Math.min(1, progress)));

  for (let col = 0; col < maxVisibleCol; col++) {
    const tx = col % tileCols;
    const edgeFade = progress < 1 ? Math.max(0, Math.min(1, (maxVisibleCol - col) / 4)) : 1;
    for (let row = 0; row < rows; row++) {
      const ch = border.grid[row][tx];
      if (ch === '.' || !border.palette[ch]) continue;
      drawCrossStitch(
        ctx,
        offsetX + col * targetCell,
        padY + row * targetCell,
        targetCell,
        border.palette[ch],
        {
          darkGround,
          alpha: edgeFade,
          scale: 0.75 + 0.25 * edgeFade,
          glint: edgeFade < 0.9 ? (1 - edgeFade) * 0.6 : 0,
        }
      );
    }
  }
}
