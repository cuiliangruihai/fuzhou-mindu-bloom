/**
 * Single Source of Truth for 《闽都三宝 · MINDU & BLOOM》 (V3 Three Treasures of Fuzhou Heritage)
 * Fuzhou Intangible Heritage Three Treasures:
 *  NO. 01 · 脱胎葫芦漆瓶 (Double-Gourd Bodiless Lacquer Vase)
 *  NO. 02 · 半展油纸伞 (24-Rib Fuzhou Oil-Paper Umbrella)
 *  NO. 03 · 寿山石方印 (Carved Shoushan Stone Seal on Ebony Plinth)
 * × 9 Real Web-Sourced Fuzhou Cultural Artifacts & Botanicals
 */

export const SITE_META = {
  brandEn: 'MINDU & BLOOM',
  brandCn: '闽都三宝',
  locationEn: 'FUZHOU · 2026',
  heroTitleLines: ['CRAFT,', 'STITCHED', 'INTO MINDU.'],
  heroLeadCn: '闽都三宝 · 手绣入器',
  heroLeadEn: 'Fuzhou Three Treasures, stitched by hand.',
  heroPrimaryCta: 'EXPLORE',
  heroSecondaryCta: 'OUR CRAFT',
  nav: [
    { id: 'collection', labelEn: 'TREASURES', targetP: 0.32 },
    { id: 'atelier', labelEn: 'THE ATELIER', targetP: 0.535 },
    { id: 'botanicals', labelEn: 'BOTANICALS', targetP: 0.67 },
    { id: 'journal', labelEn: 'JOURNAL', targetP: 1.0 },
  ],
};

export const ASSETS = {
  heroScene: './assets/hero-scene.webp',
  heroNear: './assets/hero-near.webp',
  stonePedestal: './assets/stone-pedestal.webp',
  cornerSprig: './assets/corner-sprig.webp',
  atelierNear: './assets/atelier-near.webp',
  linenWarm: './assets/linen-warm.webp',
  linenDark: './assets/linen-dark.webp',
  stitchGridsJson: './assets/objects/stitch-grids.json',
};

/**
 * Cinema Scroll Timeline (p ∈ [0, 1] over 850vh spacer)
 */
export const TIMELINE = {
  heroEnd: 0.08,
  unravelStart: 0.08,
  unravelEnd: 0.18,
  collectionStart: 0.175,
  collectionAssembleEnd: 0.315,
  collectionHoldEnd: 0.355,
  atelierRevealStart: 0.355,
  atelierRevealEnd: 0.382,
  atelierStart: 0.36,
  atelierProgressEnd: 0.555,
  atelierEnd: 0.56,
  peelStart: 0.56,
  peelEnd: 0.65,
  botanicalsStart: 0.65,
  botanicalsEnd: 0.85,
  zipStart: 0.85,
  zipEnd: 0.91,
  journalStart: 0.91,
  journalEnd: 1.0,
};

/**
 * The 3 Signature Treasures of Fuzhou Intangible Cultural Heritage (福州非遗三宝)
 */
export const STORIES = [
  {
    id: 'red-lacquer',
    aliases: ['red-silence', 'bodiless-lacquer'],
    index: 0,
    number: '01',
    code: 'NO. 01',
    stampCode: 'N°01',
    sealCn: '壹',
    categoryEn: 'NO. 01 / BODILESS LACQUER',
    titleEn: 'RED LACQUER',
    titleLines: ['RED LACQUER'],
    titleCn: '坊巷朱漆',
    districtCn: '三坊七巷',
    districtEn: 'Sanfang Qixiang',
    vesselShape: 'gourd',
    vesselNameCn: '脱胎葫芦漆瓶',
    summaryNotesEn: 'Double-Gourd Vase · Sanfang Qixiang · Hibiscus',
    summaryNotesCn: '脱胎葫芦漆瓶 · 三坊七巷 · 佛桑',
    descriptionEn:
      'A whitewashed courtyard in Sanfang Qixiang at late noon. Thirty-six coats of ramie-bodied lacquer pinched at the waist with braided antique gold, crowned with hand-counted crimson hibiscus.',
    descriptionCn: '三十六道夏布生漆成葫芦素形，正红佛桑绣绕瓶身。',
    specsEn: '36-LAYER RAMIE · HAND-RUBBED URUSHI · STITCHED BY HAND',
    photoUrl: './assets/objects/01-lacquerware.webp',
    secondaryPhotoUrl: './assets/objects/03-hibiscus.webp',
    theme: {
      bg: '#1d0609',
      bgDeep: '#120305',
      accent: '#e6393e',
      ink: '#f5ede4',
      inkMuted: '#d6c3bb',
      rimLight: '#e6393e',
    },
    notes: [
      { tierEn: 'MATERIAL', tierCn: '材', nameEn: 'Ramie & lacquer', nameCn: '夏布生漆', detailEn: 'featherlight bodiless shell' },
      { tierEn: 'CRAFT', tierCn: '工', nameEn: 'Matte urushi', nameCn: '黑推光艺', detailEn: 'thirty-six coats, braided gold' },
      { tierEn: 'MOTIF', tierCn: '境', nameEn: 'Fuzhou hibiscus', nameCn: '坊巷佛桑', detailEn: 'crimson petals, gnarled banyan' },
    ],
    memoryCard: {
      edition: 'NO. 01 / 300',
      origin: '福州三坊七巷 · 衣锦坊脱胎漆艺案',
      craft: '沈绍安一脉夏布裱褙脱胎，双葫芦素坯水磨哑黑推光，正红丝线计格绣佛桑。',
      provenance: '中国首批国家级非物质文化遗产 · 福州脱胎漆器髹饰技艺。',
    },
  },
  {
    id: 'after-rain',
    aliases: ['oil-umbrella', 'oil-paper-umbrella'],
    index: 1,
    number: '02',
    code: 'NO. 02',
    stampCode: 'N°02',
    sealCn: '贰',
    categoryEn: 'NO. 02 / OIL-PAPER UMBRELLA',
    titleEn: 'AFTER RAIN',
    titleLines: ['AFTER RAIN'],
    titleCn: '烟山青伞',
    districtCn: '烟台山',
    districtEn: 'Yantai Hill',
    vesselShape: 'umbrella',
    vesselNameCn: '半展油纸伞',
    summaryNotesEn: '24-Rib Umbrella · Yantai Hill · Jasmine',
    summaryNotesCn: '半展油纸伞 · 烟台山 · 单瓣茉莉',
    descriptionEn:
      'A walled terrace on Yantai Hill ten minutes after summer rain. Twenty-four split bamboo ribs tensioned with tung-oiled paper, holding white single-petal Fuzhou jasmine against the mist.',
    descriptionCn: '二十四根闽竹撑开桐油素伞，烟雨单瓣茉莉落于伞面。',
    specsEn: '24 BAMBOO RIBS · 83 CRAFT STEPS · STITCHED BY HAND',
    photoUrl: './assets/objects/02-oil-umbrella.webp',
    secondaryPhotoUrl: './assets/objects/04-fuzhou-jasmine.webp',
    theme: {
      bg: '#071610',
      bgDeep: '#040e0a',
      accent: '#d6e6d0',
      ink: '#f1f4ee',
      inkMuted: '#c0cfc2',
      rimLight: '#9dc9a8',
    },
    notes: [
      { tierEn: 'MATERIAL', tierCn: '材', nameEn: 'Min bamboo', nameCn: '闽竹棉纸', detailEn: 'five-year mountain bamboo' },
      { tierEn: 'CRAFT', tierCn: '工', nameEn: 'Oiled canopy', nameCn: '八十三道', detailEn: '24 ribs, five-thread hub' },
      { tierEn: 'MOTIF', tierCn: '境', nameEn: 'Fuzhou jasmine', nameCn: '烟山茉莉', detailEn: 'wet white petals, stone moss' },
    ],
    memoryCard: {
      edition: 'NO. 02 / 300',
      origin: '福州仓山烟台山 · 传统油纸伞工坊',
      craft: '二十四骨长短竹撑穿引五色丝线，素黑桐油纸面手绣单瓣茉莉与苍苔。',
      provenance: '福州传统工艺三宝之一 · 八十三道古法制伞非遗技艺。',
    },
  },
  {
    id: 'night-seal',
    aliases: ['night-thread', 'shoushan-seal'],
    index: 2,
    number: '03',
    code: 'NO. 03',
    stampCode: 'N°03',
    sealCn: '叁',
    categoryEn: 'NO. 03 / SHOUSHAN STONE SEAL',
    titleEn: 'NIGHT SEAL',
    titleLines: ['NIGHT', 'SEAL'],
    titleCn: '双杭篆印',
    districtCn: '上下杭',
    districtEn: 'Shangxiahang',
    vesselShape: 'seal',
    vesselNameCn: '寿山石博古钮方印',
    summaryNotesEn: 'Carved Shoushan Seal · Shangxiahang · Dusk',
    summaryNotesCn: '寿山石方印 · 上下杭 · 闽江夜色',
    descriptionEn:
      'Canal arches in Shangxiahang past midnight under one silver thread of moon. Hand-beveled Shoushan stone resting on carved ebony, crowned with an archaic cloud finial and braided violet silk.',
    descriptionCn: '四足红木几座承托北峰寿山石，博古云纹穿缀紫金印绶。',
    specsEn: 'CARVED AGALMATOLITE · EBONY PLINTH · STITCHED BY HAND',
    photoUrl: './assets/objects/05-shoushan-stone.webp',
    secondaryPhotoUrl: './assets/objects/07-shangxiahang.webp',
    theme: {
      bg: '#080a1c',
      bgDeep: '#050612',
      accent: '#b6a5ff',
      ink: '#f0eef8',
      inkMuted: '#c3bfdc',
      rimLight: '#9b87f5',
    },
    notes: [
      { tierEn: 'MATERIAL', tierCn: '材', nameEn: 'Shoushan stone', nameCn: '北峰寿山', detailEn: 'silky agalmatolite, ebony seat' },
      { tierEn: 'CRAFT', tierCn: '工', nameEn: 'Cloud finial', nameCn: '博古圆雕', detailEn: 'beveled prism, cinnabar whisper' },
      { tierEn: 'MOTIF', tierCn: '境', nameEn: 'Night bloom', nameCn: '双杭夜色', detailEn: 'violet dusk, braided silk tassel' },
    ],
    memoryCard: {
      edition: 'NO. 03 / 300',
      origin: '福州台江上下杭 · 寿山石印艺藏馆',
      craft: '四足红木几座承托方正寿山石印，博古云钮穿引印绶，堇紫与金丝手绣双杭夜枝。',
      provenance: '中国首批国家级非物质文化遗产 · 福州寿山石雕技艺。',
    },
  },
];

/**
 * 9 Real Web-Sourced Fuzhou Cultural Artifacts & Botanicals
 * Aligned 1-to-1 with public/assets/objects/*.webp & stitch-grids.json
 */
export const SPECIMENS = [
  {
    id: '01-lacquerware',
    legacyKey: 'hibiscus',
    storyIndex: 0,
    storyCode: '01 · RED LACQUER · TREASURE',
    nameEn: 'LACQUERWARE',
    nameCn: '脱胎漆器',
    fullNameCn: '福州脱胎漆器',
    latin: 'Shen Shao’an Ramie Lacquer',
    photoUrl: './assets/objects/01-lacquerware.webp',
    note: '夏布裱褙脱胎而成，轻若蝉翼而推光温润，福州工艺三宝之首。',
  },
  {
    id: '02-oil-umbrella',
    legacyKey: 'tanyang-tea',
    storyIndex: 1,
    storyCode: '02 · AFTER RAIN · TREASURE',
    nameEn: 'OIL UMBRELLA',
    nameCn: '油纸伞',
    fullNameCn: '福州油纸伞',
    latin: 'Eighty-Three Craft Steps',
    photoUrl: './assets/objects/02-oil-umbrella.webp',
    note: '八十三道古法制伞，竹骨桐油绯红伞面，撑起三坊七巷与烟台山烟雨。',
  },
  {
    id: '03-hibiscus',
    legacyKey: 'old-banyan',
    storyIndex: 0,
    storyCode: '01 · RED LACQUER · MOTIF',
    nameEn: 'HIBISCUS',
    nameCn: '佛桑花',
    fullNameCn: '三坊七巷佛桑花',
    latin: 'Hibiscus rosa-sinensis',
    photoUrl: './assets/objects/03-hibiscus.webp',
    note: '深红重瓣探出白墙马鞍墙，是榕城盛夏最炽烈的颜色。',
  },
  {
    id: '04-fuzhou-jasmine',
    legacyKey: 'fuzhou-jasmine',
    storyIndex: 1,
    storyCode: '02 · AFTER RAIN · MOTIF',
    nameEn: 'JASMINE',
    nameCn: '单瓣茉莉',
    fullNameCn: '福州单瓣茉莉',
    latin: 'Jasminum sambac',
    photoUrl: './assets/objects/04-fuzhou-jasmine.webp',
    note: '福州传统市花，雨后含露素白五瓣，化作烟山青伞上的清雅十字绣。',
  },
  {
    id: '05-shoushan-stone',
    legacyKey: 'slate-moss',
    storyIndex: 2,
    storyCode: '03 · NIGHT SEAL · TREASURE',
    nameEn: 'SHOUSHAN STONE',
    nameCn: '寿山石印',
    fullNameCn: '福州寿山石印',
    latin: 'Fuzhou Agalmatolite Seal',
    photoUrl: './assets/objects/05-shoushan-stone.webp',
    note: '产自北峰寿山，温润如凝脂，文人篆刻与福州工艺三宝典范。',
  },
  {
    id: '06-old-banyan',
    legacyKey: 'cangshan-rain',
    storyIndex: 0,
    storyCode: '01 · RED LACQUER · FLORA',
    nameEn: 'OLD BANYAN',
    nameCn: '百年古榕',
    fullNameCn: '福州百年大榕树',
    latin: 'Ficus microcarpa',
    photoUrl: './assets/objects/06-old-banyan.webp',
    note: '独木成林、气根垂地，赐予福州「榕城」千载浓荫。',
  },
  {
    id: '07-shangxiahang',
    legacyKey: 'minjiang-olive',
    storyIndex: 2,
    storyCode: '03 · NIGHT SEAL · QUARTER',
    nameEn: 'SHANGXIAHANG',
    nameCn: '上下杭桥',
    fullNameCn: '上下杭三通古桥',
    latin: 'Minjiang Canal Heritage',
    photoUrl: './assets/objects/07-shangxiahang.webp',
    note: '百年前闽商云集之水岸古桥，灯影映水，印证闽都商埠繁华。',
  },
  {
    id: '08-luoxing-pagoda',
    legacyKey: 'pine-smoke',
    storyIndex: 2,
    storyCode: '03 · NIGHT SEAL · LANDMARK',
    nameEn: 'LUOXING PAGODA',
    nameCn: '罗星塔',
    fullNameCn: '马尾罗星塔',
    latin: 'China Tower · Mawei Port',
    photoUrl: './assets/objects/08-luoxing-pagoda.webp',
    note: '扼守闽江入海口，近代世界航标「中国塔」，见证闽都工艺远航四海。',
  },
  {
    id: '09-minjiang-olive',
    legacyKey: 'night-bloom',
    storyIndex: 1,
    storyCode: '02 · AFTER RAIN · FLORA',
    nameEn: 'MINJIANG OLIVE',
    nameCn: '闽江青榄',
    fullNameCn: '福州闽江青橄榄',
    latin: 'Canarium album',
    photoUrl: './assets/objects/09-minjiang-olive.webp',
    note: '闽江两岸檀香青榄，初入口微涩，片刻生津化作清冽回甘。',
  },
];

/**
 * Section 3: The Atelier — 3-Step Craft Choreography
 */
export const ATELIER_CONTENT = {
  eyebrowEn: 'THE ATELIER',
  headlineLines: ['MADE SLOWLY.', 'SEALED CLOSE.'],
  ctaEn: 'ENTER THE ATELIER',
  steps: [
    {
      index: 0,
      num: '01',
      labelEn: 'SKETCH',
      labelCn: '勾稿',
      targetP: 0.415,
      descCn: '素笔勾勒花瓣轮廓。',
    },
    {
      index: 1,
      num: '02',
      labelEn: 'DISTILL',
      labelCn: '润色',
      targetP: 0.465,
      descCn: '生漆与矿彩浸润夏布。',
    },
    {
      index: 2,
      num: '03',
      labelEn: 'STITCH',
      labelCn: '飞针',
      targetP: 0.535,
      descCn: '四百余针平绣入器。',
    },
  ],
  dossierModal: {
    titleEn: 'THE FUZHOU ATELIER',
    titleCn: '闽都工艺三宝志 · 脱胎漆器、油纸伞与寿山石雕',
    intro:
      '隐于福州三坊七巷衣锦坊，MINDU & BLOOM 将福州「工艺三宝」——脱胎漆器髹饰技艺、传统油纸伞制艺与寿山石雕，与计格手绣融为一体，以当代雕塑语言重现闽都造物风骨。',
    galleryPhotos: [
      { url: './assets/objects/01-lacquerware.webp', caption: '福州脱胎漆器 · 双葫芦素形' },
      { url: './assets/objects/02-oil-umbrella.webp', caption: '福州油纸伞 · 八十三道古法' },
      { url: './assets/objects/05-shoushan-stone.webp', caption: '福州寿山石雕 · 红木博古印' },
    ],
    pillars: [
      {
        title: '夏布裱褙 · 脱胎葫芦漆瓶',
        detail: '天然苎麻夏布蘸生漆反复裱胎，阴干脱模后轻若蝉翼，经数十道水磨推光成哑黑丝绒质感，金丝束腰，古雅大方。',
      },
      {
        title: '八十三道 · 二十四骨油纸伞',
        detail: '精选五年闽北青山老竹削制长短伞骨，五色丝线满穿伞巢，裱以特制棉纸与熟桐油，晴雨皆见东方骨架之美。',
      },
      {
        title: '因材施艺 · 寿山石博古方印',
        detail: '北峰寿山石温润凝脂，琢以博古云纹圆雕印钮与四足红木几座，印身绕以手工计格丝绣，背烙古金印记。',
      },
    ],
    address: '福州市鼓楼区三坊七巷衣锦坊 24 号 · 预约制非遗工坊',
  },
};

/**
 * Section 5: Journal Essays (N° 12, N° 11, N° 10)
 */
export const JOURNAL_ESSAYS = [
  {
    id: 'unpicking-a-stitch',
    issue: 'N° 12',
    dateEn: 'NOV 2026',
    titleEn: 'On unpicking a lacquer stitch',
    titleCn: '拆去一针错线',
    readTime: '4 MIN READ',
    photoUrl: './assets/objects/01-lacquerware.webp',
    paragraphs: [
      '在福州脱胎漆器的工序里，夏布本是藏在漆灰之下的筋骨。我们将一层细密的暗色苎麻留在双葫芦漆瓶腰身外侧，使它既是漆胎的呼吸，也是刺绣的经纬。',
      '计格刺绣容不得含糊。当一根深红丝线偏移了半毫米，佛桑花瓣便失去弧度。绣娘以细银挑针顺原孔一格格退回，不拉毛麻线，亦不伤及哑黑底漆。',
      '脱胎漆艺三十六道水磨亦是如此：急于求亮反失温润。真正传世的福州好器，皆贵在克制、等待与反复修正。',
    ],
  },
  {
    id: 'rain-on-yantai-hill',
    issue: 'N° 11',
    dateEn: 'OCT 2026',
    titleEn: 'The colour of rain on Yantai Hill at five',
    titleCn: '清晨五点的烟台山雨色',
    readTime: '5 MIN READ',
    photoUrl: './assets/objects/02-oil-umbrella.webp',
    paragraphs: [
      '清晨五点是烟台山最清透的时刻。前夜急雨刚收，青石板泛着深黛水光，撑开一把刚上完桐油的二十四骨素黑油纸伞，竹香与雨雾一同袭来。',
      '调配「NO. 02 烟山青伞」丝线时，我们在深墨伞面上叠用素白、灰青与苍苔绿，只为还原单瓣茉莉在雨雾里刚刚舒展的真实色度。',
      '二十四根长骨与短撑在伞巢交汇，五色缠线将力学化作纹样。转动伞柄的一刻，便重新站回雨停后的烟台山石阶。',
    ],
  },
  {
    id: 'four-hundred-crosses',
    issue: 'N° 10',
    dateEn: 'SEP 2026',
    titleEn: 'Why one hibiscus takes four hundred crosses',
    titleCn: '四百个十字绣成一朵佛桑',
    readTime: '3 MIN READ',
    photoUrl: './assets/objects/03-hibiscus.webp',
    paragraphs: [
      '三坊七巷白墙边探出的佛桑花，带着亚热带正午的炽热与直率，花瓣薄得能透出阳光细脉。',
      '为了还原花瓣折痕的明暗层次，我们为这一朵佛桑配了七支真丝线：外沿带朱红，瓣心沉入墨红暗影，再以四针古金点出花蕊。',
      '四百个交叉针脚走完需要两个下午。指腹抚过凸起丝线与哑黑漆面，那是任何机器印制都无法替代的温度。',
    ],
  },
];

export const DISCOVER_CONTENT = {
  titleEn: 'DISCOVER & ATELIER VISIT',
  titleCn: '三坊七巷非遗三宝观展预约',
  subtitle: '到访福州三坊七巷衣锦坊 24 号，近观脱胎葫芦漆瓶、半展油纸伞、寿山石博古方印与九件闽都风物绣稿，体验传统手绣与漆石工艺。',
  hours: '周二至周日 · 10:30 - 19:30（每场限席 6 位）',
  address: '福州市鼓楼区三坊七巷衣锦坊 24 号 · MINDU & BLOOM',
  heroPhotoUrl: './assets/objects/07-shangxiahang.webp',
  sessions: [
    { id: 'morning', label: '上午场 · 11:00（脱胎漆器与夏布手绣导览）' },
    { id: 'afternoon', label: '午后场 · 15:00（福州非遗三宝全览 + 穿骨油纸伞赏析）' },
    { id: 'evening', label: '暮色场 · 18:00（寿山石博古印艺与上下杭夜色沙龙）' },
  ],
};
