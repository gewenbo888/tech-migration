import type { CityNode } from "@/lib/types";

// Coordinates: x = 0 (west) → 100 (east), y = 0 (north) → 100 (south)
// Roughly Mercator-ish on a stylized landmass.
export const CITIES: CityNode[] = [
  // ─── ANTIQUITY ───
  {
    slug: "mesopotamia",
    name: { en: "Mesopotamia (Uruk · Ur · Nippur)", zh: "美索不达米亚（乌鲁克 · 乌尔 · 尼普尔）" },
    region: { en: "Tigris–Euphrates basin", zh: "底格里斯—幼发拉底河流域" },
    era: "ancient",
    years: "c. 3500 BCE — 1600 BCE",
    yearStart: -3500, yearEnd: -1600,
    coords: { x: 56, y: 41 },
    role: {
      en: "Where civilization first wrote itself down.",
      zh: "文明第一次把自己写下来的地方。",
    },
    kernel: {
      en: "Mesopotamia is the place where the operating system of civilization was first booted. Cuneiform, the wheel, irrigation arithmetic, base-60 time-keeping, the legal code, the city wall, the temple-as-bureaucracy — almost every primitive that later civilizations reorganized around began on the alluvial flatland between the Tigris and Euphrates. The first technological center was not a city; it was a way of recording that a city had happened.",
      zh: "美索不达米亚是\"文明操作系统\" 第一次被启动的地方。楔形文字、车轮、灌溉算术、六十进制的计时、最早的法典、城墙、作为官僚机构的神庙——后来文明所重新组织的几乎每一项原语，都起步于底格里斯与幼发拉底之间的冲积平原。第一个技术中心并不是一座城市，而是一种\"记录一座城市曾经发生过\" 的方式。",
    },
    sections: [
      {
        heading: { en: "Why it rose", zh: "因何而兴" },
        body: {
          en: "Two rivers, one floodplain, and a calendar. The Tigris and Euphrates flooded predictably enough that agriculture could be planned, but unpredictably enough that planning required institutions. Surplus grain financed temples; temples invented accounting; accounting invented writing. By 3100 BCE Uruk had a population of ~40,000 — perhaps the densest human concentration that had ever existed — and a clerical class running a redistribution economy on clay tablets.",
          zh: "两条河、一片冲积平原、一套历法。底格里斯与幼发拉底的泛滥规律得足以让农业被规划，又不规律得让\"规划\" 必须由制度承担。粮食盈余资助了神庙；神庙发明了会计；会计发明了文字。到公元前 3100 年，乌鲁克的人口约为四万——可能是当时地球上最稠密的人类聚集——一群文书阶层在泥板上经营着一整套再分配经济。",
        },
      },
      {
        heading: { en: "What it gave the world", zh: "它留给世界的" },
        body: {
          en: "Writing, in the sense we still use the word. Number, in the abstract. Law, in the sense that a statute outlasts the king who issued it. Astronomy as a state function — Babylonian sky-tablets enable Greek mathematics two millennia later. The base-60 system survives in our minutes, our hours, our 360° circles. The very metaphor of \"running\" a city as a system is Mesopotamian.",
          zh: "\"写字\" 这件事的现代意义。抽象意义上的\"数\"。\"法律比颁布它的国王更长寿\" 这一意义上的\"法\"。作为国家职能的天文学——巴比伦的星表在两千年后让希腊数学成为可能。六十进制至今活在我们的分、时与 360° 圆里。\"把一座城市当作一套系统去运营\" 这一隐喻本身就是美索不达米亚式的。",
        },
      },
      {
        heading: { en: "Why it declined", zh: "为何衰落" },
        body: {
          en: "Salinization of irrigated fields slowly destroyed productivity; military pressure from highland and steppe peoples (Akkadians, Amorites, Kassites, eventually Assyrians and Persians) recomposed the political layer faster than the institutional layer could adapt. By the time Babylon fell to Cyrus in 539 BCE the cultural substrate had migrated west to Greek-speaking thinkers and east toward Persia. Knowledge stayed; centers moved.",
          zh: "灌溉田的盐碱化缓慢摧毁了生产力；来自高地与草原的军事压力（阿卡德、亚摩利、加喜特，最终的亚述与波斯）重组政治层的速度，超出了制度层的适应速度。当公元前 539 年居鲁士攻陷巴比伦时，文化基底已向西迁往讲希腊语的思想者、向东迁往波斯。知识留下，中心移动。",
        },
      },
    ],
    layers: [
      { layer: "Energy",       note: { en: "Irrigated grain · ox traction", zh: "灌溉粮食 · 牛挽" } },
      { layer: "Information",  note: { en: "Cuneiform · clay archives",      zh: "楔形文字 · 泥板档案" } },
      { layer: "Financial",    note: { en: "Temple redistribution · silver-by-weight", zh: "神庙再分配 · 称量白银" } },
      { layer: "Military",     note: { en: "Walled city · chariot",          zh: "城墙 · 战车" } },
      { layer: "Ideological",  note: { en: "King-as-priest · cosmic order",  zh: "王—祭司一体 · 宇宙秩序" } },
    ],
    figures: [],
    related: ["babylon", "alexandria", "athens"],
  },
  {
    slug: "babylon",
    name: { en: "Babylon", zh: "巴比伦" },
    region: { en: "Lower Mesopotamia", zh: "下美索不达米亚" },
    era: "ancient",
    years: "c. 1800 BCE — 539 BCE",
    yearStart: -1800, yearEnd: -539,
    coords: { x: 57, y: 42 },
    role: {
      en: "The first scientific bureaucracy.",
      zh: "第一座科学官僚都城。",
    },
    kernel: {
      en: "Babylon is what Mesopotamia became when it learned to act like an empire that knew it was being watched by posterity. Hammurabi's law code (c. 1754 BCE) made writing a precondition of justice. Neo-Babylonian astronomers compiled the sky into systematic ephemerides that Greek and later Islamic astronomers would mine for fifteen hundred years. The city was the first place where state, mathematics, and prediction were institutionally fused.",
      zh: "巴比伦是美索不达米亚\"意识到自己被后世观看\" 之后所变成的样子。汉谟拉比法典（约公元前 1754 年）把\"写字\" 变成了正义的前提。新巴比伦的天文学家把天空汇编成系统的星历表——希腊与后来的伊斯兰天文学家会从中开采一千五百年。这座城市是\"国家 + 数学 + 预测\" 在制度上第一次熔合的地方。",
    },
    sections: [
      {
        heading: { en: "Why it rose", zh: "因何而兴" },
        body: {
          en: "Geography first — Babylon sat at the narrowest point between the Tigris and Euphrates, controlling east-west caravan traffic and downstream river commerce. Then administration — Hammurabi's standardization of weights, measures, and law turned a city into a protocol. Then star-watching — the priesthood institutionalized two millennia of sky records, producing the first quantitative natural science.",
          zh: "首先是地理——巴比伦坐落于底格里斯与幼发拉底之间最狭窄的地段，控制东西向商队与下游河运。其次是行政——汉谟拉比对度量衡与法律的标准化，把一座城市变成了一份协议。再然后是观天——祭司团把两千年的天象记录制度化，催生了第一门定量自然科学。",
        },
      },
      {
        heading: { en: "What it gave the world", zh: "它留给世界的" },
        body: {
          en: "Mathematical astronomy. Algebra in everything but name (the Babylonians solved quadratics 1,500 years before Diophantus). The 360-degree circle. The codification of law as text. The very idea that the celestial and the civic might share a single calendar.",
          zh: "数学天文学。所有形态上还差一个名字的\"代数\"（巴比伦人比丢番图早 1500 年解二次方程）。360° 圆。把\"法律\" 编纂为\"文本\"。\"天体与城邦可以共享一份历法\" 这一观念本身。",
        },
      },
      {
        heading: { en: "Why it declined", zh: "为何衰落" },
        body: {
          en: "Persian conquest in 539 BCE folded Babylonian science into the Achaemenid empire. Alexander's death in Babylon (323 BCE) made it briefly a Hellenistic city; the Seleucids preferred Seleucia-on-Tigris. The Greeks took the data and ran. By the Common Era, Babylon was an archaeology site whose intellectual output had been re-housed in Alexandria.",
          zh: "公元前 539 年的波斯征服，把巴比伦科学折入阿契美尼德帝国。亚历山大死于巴比伦（公元前 323 年），让它短暂成为希腊化城市；塞琉古王朝偏好底格里斯河畔的塞琉西亚。希腊人带走了数据。到了公元元年，巴比伦只是一处考古遗址，其智识成果已被重新安置于亚历山大里亚。",
        },
      },
    ],
    layers: [
      { layer: "Information", note: { en: "Sky tablets · ephemerides", zh: "星表 · 星历" } },
      { layer: "Financial",   note: { en: "Standardized weights · silver loans", zh: "标准砝码 · 白银借贷" } },
      { layer: "Ideological", note: { en: "Codified law · astrology as state science", zh: "法典化 · 占星作为国家科学" } },
    ],
    figures: [],
    related: ["mesopotamia", "alexandria", "baghdad"],
  },
  {
    slug: "athens",
    name: { en: "Athens", zh: "雅典" },
    region: { en: "Aegean", zh: "爱琴海" },
    era: "ancient",
    years: "c. 500 BCE — 320 BCE",
    yearStart: -500, yearEnd: -320,
    coords: { x: 53, y: 38 },
    role: {
      en: "The institutional invention of public reason.",
      zh: "公共理性作为制度的发明。",
    },
    kernel: {
      en: "Athens did something none of the older centers had quite done: it institutionalized public argument as the engine of knowledge. The agora, the Academy, the Lyceum, and the assembly were not metaphors for thinking — they were physical infrastructures in which young men were trained to defeat their fathers at logical contests. The civilizational output of fourth-century Athens (Plato, Aristotle, Euclid via Alexandria) shapes every later center for two millennia.",
      zh: "雅典做了一件更早的中心都没真正做到的事：把\"公开辩论\" 制度化为知识的引擎。阿戈拉、学园、吕克昂、公民大会，并不是\"思考\" 的比喻——它们是一整套物理基础设施，年轻男子在其中被训练去在逻辑较量中击败自己的父亲。公元前四世纪雅典的文明产出（柏拉图、亚里士多德、经由亚历山大里亚的欧几里得）塑造了之后两千年的每一个中心。",
    },
    sections: [
      {
        heading: { en: "Why it rose", zh: "因何而兴" },
        body: {
          en: "Geography — a defensible acropolis, a usable port (Piraeus) five miles away, and a position athwart Aegean trade. Politics — a participatory citizenship that, for all its exclusions, forced argument to be public. Money — the silver of Laurion underwrote the navy that beat Persia at Salamis and underwrote the imperial tribute that paid for the Parthenon and the philosophers.",
          zh: "地理——一座可防御的卫城，一处可用的港口（比雷埃夫斯，八公里之外），以及在爱琴海贸易上的横亘位置。政治——一种参与式公民身份，尽管它有种种排斥，却把辩论强行变成公开行为。金钱——劳里翁的银矿支付了在萨拉米斯击败波斯的海军，也支付了帕台农与哲学家。",
        },
      },
      {
        heading: { en: "What it gave the world", zh: "它留给世界的" },
        body: {
          en: "Formal logic (Aristotle). Geometry as deductive system (Euclid, via Alexandria). The vocabulary of politics — demos, polis, ethos, oikonomia — that the entire West still uses. The dialectical method itself: knowledge as the residue of public contradiction.",
          zh: "形式逻辑（亚里士多德）。作为演绎系统的几何学（经亚历山大里亚而成的欧几里得）。整个西方至今仍在使用的政治词汇——demos、polis、ethos、oikonomia。还有辩证法本身：知识是公开矛盾的残渣。",
        },
      },
      {
        heading: { en: "Why it declined", zh: "为何衰落" },
        body: {
          en: "Athens lost to Sparta (404 BCE), then to Macedon (338 BCE), then to time. The intellectual program migrated west to Rome and south to Alexandria. By the time the Academy was closed by Justinian in 529 CE, Athens had been a museum for centuries. The lesson is portable: institutions outlive their cities only when their texts do.",
          zh: "雅典先输给斯巴达（公元前 404 年），再输给马其顿（公元前 338 年），最后输给时间。智识纲领西迁到罗马、南下到亚历山大里亚。当查士丁尼于公元 529 年关闭学园时，雅典已经做了几个世纪的博物馆。其教训可移植：制度只有在其文本仍活时，才能比其城市长寿。",
        },
      },
    ],
    layers: [
      { layer: "Information",  note: { en: "Public dialectic · scrolls", zh: "公开辩证法 · 卷轴" } },
      { layer: "Military",     note: { en: "Trireme navy · silver-funded", zh: "三列桨座战舰 · 银矿资助" } },
      { layer: "Ideological",  note: { en: "Citizen reason · paideia",     zh: "公民理性 · paideia 教化" } },
    ],
    figures: ["aristotle"],
    related: ["alexandria", "rome", "baghdad"],
  },
  {
    slug: "alexandria",
    name: { en: "Alexandria", zh: "亚历山大里亚" },
    region: { en: "Egyptian Mediterranean", zh: "埃及地中海岸" },
    era: "ancient",
    years: "331 BCE — c. 640 CE",
    yearStart: -331, yearEnd: 640,
    coords: { x: 53, y: 44 },
    role: {
      en: "The first state-funded research city.",
      zh: "第一座由国家出资的研究型城市。",
    },
    kernel: {
      en: "Alexandria is the first city in human history founded specifically to be a research center. Founded by Alexander in 331 BCE on the Mediterranean's deepest natural harbor, it housed the Mouseion (a state-funded institute) and the Library — at peak holdings perhaps 500,000 scrolls. Within a century it had produced Euclid's Elements, Eratosthenes's measurement of the earth, Aristarchus's heliocentric model, and the engineering tradition that gave us Heron's automata. For seven centuries it was the center.",
      zh: "亚历山大里亚是人类史上第一座专为成为\"研究中心\" 而建立的城市。公元前 331 年，亚历山大在地中海最深的天然海港建城。城内的缪斯之家（国家资助的研究院）与图书馆——藏卷量峰值或近五十万——在一个世纪之内便产出了欧几里得的《几何原本》、埃拉托色尼对地球的测量、阿利斯塔克的日心模型，以及孕育了希罗自动机的工程传统。这座城市做了七个世纪的中心。",
    },
    sections: [
      {
        heading: { en: "Why it rose", zh: "因何而兴" },
        body: {
          en: "Three coincidences: a Macedonian general with imperial appetite, an Egyptian grain surplus large enough to feed a research city, and a Mediterranean harbor at the exact point where Greek shipping met Egyptian agriculture. Add a deliberate Ptolemaic policy — the king will buy any scroll that arrives in port — and the world's first concentration of working scientific knowledge became state policy.",
          zh: "三重巧合：一位有帝国胃口的马其顿将军，一份足以养活一座研究城市的埃及粮食盈余，以及一座地中海港口——正处希腊航运与埃及农业相遇的精确节点。再加上托勒密王朝有意为之的政策——\"任何抵港的卷轴，国王皆收购\"——人类首次把\"运行中的科学知识\" 集中起来，成为一项国策。",
        },
      },
      {
        heading: { en: "Doctrine", zh: "纲领" },
        body: {
          en: "Pay scholars to live together; require nothing of them but their work. The model is later copied at Baghdad's House of Wisdom, Renaissance Florence's Medici court, and modern Bell Labs. Alexandria was the patient-capital research city's prototype.",
          zh: "把学者集中起来供养；除了\"做好你的工作\" 之外，对他们别无要求。这一模式后来被巴格达的智慧宫、文艺复兴佛罗伦萨的美第奇宫廷与现代贝尔实验室一一翻拍。亚历山大里亚是\"耐心资本研究城市\" 的原型。",
        },
      },
      {
        heading: { en: "What it gave the world", zh: "它留给世界的" },
        body: {
          en: "The Elements (Euclid). Earth's circumference (Eratosthenes, ~1% accurate). Heliocentrism (Aristarchus). The almost-modern catalog (Ptolemy). The translation infrastructure that put Hebrew, Egyptian, Persian, and Indian thought into Greek for the first time. The intellectual cargo Alexandria put on the road shaped Rome, Baghdad, and ultimately Europe.",
          zh: "《几何原本》（欧几里得）。地球周长（埃拉托色尼，误差约 1%）。日心说（阿利斯塔克）。近乎现代的天文目录（托勒密）。把希伯来、埃及、波斯与印度思想首次译入希腊语的翻译基础设施。亚历山大里亚送上路的\"智识货物\"，塑造了罗马、巴格达，最终塑造了欧洲。",
        },
      },
      {
        heading: { en: "Why it declined", zh: "为何衰落" },
        body: {
          en: "Slow decline through Roman imperial neglect, gradual loss of the Library's holdings (the \"single fire\" story is a myth; the holdings dispersed through centuries of war, fire, and bureaucratic decay), and the 642 CE Arab conquest that re-routed the Mediterranean's center of gravity to Damascus and then Baghdad. The institution died; the texts traveled.",
          zh: "在罗马帝国的疏忽中缓慢衰败，图书馆的藏品在数个世纪的战争、火灾与官僚腐烂中逐步流散（\"单一火灾\" 之说是神话），最终公元 642 年的阿拉伯征服把地中海的重心改道至大马士革，再至巴格达。机构死去，文本继续上路。",
        },
      },
    ],
    layers: [
      { layer: "Information",  note: { en: "Library · Mouseion", zh: "图书馆 · 缪斯之家" } },
      { layer: "Financial",    note: { en: "Grain monopoly · Ptolemaic state capital", zh: "粮食垄断 · 托勒密国家资本" } },
      { layer: "Ideological",  note: { en: "Translation as cosmopolitan policy", zh: "翻译作为世界主义政策" } },
    ],
    figures: ["aristotle", "archimedes", "euclid"],
    related: ["athens", "rome", "baghdad", "florence"],
  },
  {
    slug: "rome",
    name: { en: "Rome", zh: "罗马" },
    region: { en: "Italian peninsula", zh: "意大利半岛" },
    era: "ancient",
    years: "c. 100 BCE — 476 CE (West)",
    yearStart: -100, yearEnd: 476,
    coords: { x: 50, y: 38 },
    role: {
      en: "Civil engineering as a form of empire.",
      zh: "把土木工程当作一种帝国形态。",
    },
    kernel: {
      en: "Rome was not the city of original ideas; it was the city of operational implementation. What Greece thought, Rome built. Aqueducts, roads, harbor concrete, the legion as a logistical organism, civil law as portable infrastructure — Rome industrialized antiquity's intellectual inheritance and ran it at continental scale for half a millennium. The city's contribution is more about how civilization is operated than what it knows.",
      zh: "罗马不是\"原创观念\" 的城市；它是\"运营实施\" 的城市。希腊所思，罗马所建。引水渠、道路、海港混凝土、作为后勤生物的军团、作为可移植基础设施的民法——罗马把古代的智识遗产工业化了，并以大陆尺度运行了它五百年。罗马的贡献，更多关于\"文明如何被运营\"，而非\"文明知道什么\"。",
    },
    sections: [
      {
        heading: { en: "Why it rose", zh: "因何而兴" },
        body: {
          en: "Strategic geography (central Italy controls the Tyrrhenian Sea), an effective political technology (the consulate plus the senate), a brutally effective infantry doctrine, and a unique relationship to law as a portable civilizational format. Rome could absorb a foreign city and turn its institutions into Roman institutions faster than the city could resist.",
          zh: "战略性的地理（中意大利控制第勒尼安海），有效的政治技术（执政官 + 元老院），残忍而高效的步兵教义，以及对\"法律作为可移植文明格式\" 的独到关系。罗马能在一座外族城市来不及抵抗之前，就把它的制度化为罗马制度。",
        },
      },
      {
        heading: { en: "Doctrine", zh: "纲领" },
        body: {
          en: "Engineer first, theorize later. Codify everything. A road, an aqueduct, a contract, and a legion are the same object viewed from different angles — they are all standardized protocols stamped onto territory.",
          zh: "先工程，后理论。万物入典。一条路、一道引水渠、一份合同、一支军团，从不同侧面看，是同一件器物——它们都是被盖在领土之上的\"标准化协议\"。",
        },
      },
      {
        heading: { en: "Why it declined", zh: "为何衰落" },
        body: {
          en: "Silver shortage, monetary debasement, agricultural collapse in the western provinces, climatic cooling, plague, migration from the steppe — and, structurally, an empire that had grown too large to defend at the margins with the same revenue base. By 476 CE the West fell; the East (Byzantium) lasted another thousand years and quietly migrated Roman institutions east-by-southeast through Constantinople to the Islamic world.",
          zh: "白银短缺、货币贬值、西部行省的农业崩溃、气候转冷、瘟疫、来自草原的迁移——以及在结构上，一个已经太大、再无法以同一税基守住边界的帝国。公元 476 年，西罗马陷落；东罗马（拜占庭）又延续了一千年，并安静地把罗马制度经君士坦丁堡向东南迁徙至伊斯兰世界。",
        },
      },
    ],
    layers: [
      { layer: "Energy",      note: { en: "Slave labor · grain fleets",   zh: "奴隶劳动 · 运粮船队" } },
      { layer: "Information", note: { en: "Codified law · imperial archives", zh: "成文法 · 帝国档案" } },
      { layer: "Military",    note: { en: "Standing legion · road network", zh: "常备军团 · 路网" } },
    ],
    figures: [],
    related: ["athens", "alexandria", "constantinople"],
  },
  {
    slug: "changan",
    name: { en: "Chang'an (Xi'an)", zh: "长安（西安）" },
    region: { en: "Wei River basin", zh: "渭河平原" },
    era: "ancient",
    years: "202 BCE — 907 CE (Han · Tang peaks)",
    yearStart: -202, yearEnd: 907,
    coords: { x: 76, y: 39 },
    role: {
      en: "The eastern terminus of antiquity's longest network.",
      zh: "古代最长网络的东端。",
    },
    kernel: {
      en: "For most of two millennia Chang'an was, by population and administrative reach, the largest single city on earth. Tang Chang'an at peak (~750 CE) housed roughly one million people inside its rectilinear walls — a planned grid administered by a meritocratic civil service that the Mediterranean world could not match for another thousand years. It was the eastern terminus of the Silk Road and the place where Buddhism, Nestorian Christianity, Manichaeism, Zoroastrianism, and Confucianism overlapped in a single bureaucratic register.",
      zh: "几乎两千年的大部分时间里，长安按人口与行政覆盖而言都是地球上最大的单座城市。盛唐长安（约公元 750 年）方正城墙之内住着约一百万人——一座按规划的方格城，由一支地中海世界还要再过一千年才追得上的科举官僚体系管理。它是丝绸之路的东端，是佛教、景教、摩尼教、祆教与儒学在同一份行政语域中重叠的地方。",
    },
    sections: [
      {
        heading: { en: "Why it rose", zh: "因何而兴" },
        body: {
          en: "The Wei River basin's defensibility, the agricultural density of the Yellow River loop, and a unique state technology — the imperial examination — that absorbed local talent into a single administrative class. The Silk Road made Chang'an the western face of a continent-spanning state; the canal system that fed it from the south made the population possible.",
          zh: "渭河平原的可防御性、黄河南北的农业密度，以及一种独特的国家技术——科举制——把地方人才吸纳进同一个行政阶层。丝绸之路让长安成为一个横跨大陆之国家的西脸；从南方供养它的运河系统，让那一规模的人口成为可能。",
        },
      },
      {
        heading: { en: "What it gave the world", zh: "它留给世界的" },
        body: {
          en: "Movable wood-block printing (centuries before Gutenberg). Paper as institutional substrate. Gunpowder. The compass. The world's first paper currency (jiaozi, 11th century). The first state-administered meritocratic civil service. Chinese cosmography that re-entered Europe via Jesuit translators in the 17th century.",
          zh: "活字木版印刷（早于古腾堡数百年）。作为制度基底的纸。火药。指南针。世界上第一种纸币（北宋交子，11 世纪）。第一支由国家管理的科举官僚体系。中国宇宙志在 17 世纪经耶稣会士译介后再次进入欧洲。",
        },
      },
      {
        heading: { en: "Why it declined", zh: "为何衰落" },
        body: {
          en: "The Tang capital lost its political center after the An Lushan rebellion (755–763 CE); the Song moved east to Kaifeng and then south to Hangzhou. Mongol conquest reset the entire Eurasian system. By the early Ming, China's primary axis had shifted east; the steppe Silk Road dimmed as the maritime route took over. Chang'an is the longest-running historical reminder that center-of-gravity shifts can be measured in centuries.",
          zh: "安史之乱（755–763）之后，长安失去了政治中心地位；北宋东迁开封，南宋再南下临安。蒙古征服重置了整个欧亚体系。到了明初，中国的主轴东移；草原丝路黯淡，海上航线取而代之。长安是\"重心迁移可以以世纪计\" 这一历史提醒中最长寿的一例。",
        },
      },
    ],
    layers: [
      { layer: "Information",  note: { en: "Block printing · official histories", zh: "雕版印刷 · 正史" } },
      { layer: "Financial",    note: { en: "Grain–salt monopolies · paper money", zh: "盐铁专卖 · 纸币" } },
      { layer: "Ideological",  note: { en: "Confucian-meritocratic state", zh: "儒家科举国家" } },
    ],
    figures: [],
    related: ["luoyang", "constantinople", "baghdad"],
  },
  {
    slug: "luoyang",
    name: { en: "Luoyang", zh: "洛阳" },
    region: { en: "Yellow River basin", zh: "黄河流域" },
    era: "ancient",
    years: "c. 1000 BCE — 600 CE (multiple capital periods)",
    yearStart: -1000, yearEnd: 600,
    coords: { x: 79, y: 40 },
    role: {
      en: "The cosmological center of the Middle Kingdom.",
      zh: "中原的宇宙论中心。",
    },
    kernel: {
      en: "Luoyang was the ritual center of nine successive dynasties — the place where the Mandate of Heaven was philosophically grounded and where Buddhism, arriving from Central Asia, was first translated into Chinese. Its role was less commercial than Chang'an's and more cosmological. The Bai Ma Si (White Horse Temple, 68 CE) is, by tradition, the first Buddhist temple in China; the translation projects there are the East Asian analogue of Alexandria's library.",
      zh: "洛阳是九朝相继的礼制中心——\"天命\" 在哲学上被奠基的地方，也是佛教自中亚抵达后第一次被译为汉语的地方。它的角色比长安更少商业、更多宇宙论。白马寺（公元 68 年）按传统是中国第一座佛寺；那里的译经事业，是东亚版的亚历山大里亚图书馆。",
    },
    sections: [
      {
        heading: { en: "Why it rose", zh: "因何而兴" },
        body: {
          en: "Central position in the Yellow River loess plateau, defensible mountain passes, and the cosmological prestige of being \"under heaven's center.\" The Eastern Han, Cao Wei, Western Jin, Northern Wei, and Sui all placed their capital here. Cosmology became infrastructure: the city was laid out as a model of heaven.",
          zh: "在黄河黄土高原的中央位置、可防御的山口，以及\"居天下之中\" 的宇宙论威望。东汉、曹魏、西晋、北魏、隋皆建都于此。宇宙论成为基础设施：城市被规划为天的模型。",
        },
      },
      {
        heading: { en: "What it gave the world", zh: "它留给世界的" },
        body: {
          en: "The Chinese translation of the Buddhist canon — perhaps the largest pre-modern cross-cultural translation project ever undertaken. The Confucian-Buddhist synthesis that would shape every subsequent Chinese intellectual era. The Longmen grottoes (5th–8th century) as the most ambitious religious sculpture program east of the Roman Mediterranean.",
          zh: "汉译佛典——可能是前现代最大规模的跨文化翻译工程。儒佛融合，塑造了之后中国的每一个思想时代。龙门石窟（5–8 世纪）作为罗马地中海以东最雄心勃勃的宗教雕塑工程。",
        },
      },
      {
        heading: { en: "Why it declined", zh: "为何衰落" },
        body: {
          en: "Repeated sacks (notably the Yongjia disaster of 311 CE), the demographic shift south after the An Lushan rebellion, and Kaifeng's rise as the Song capital. Luoyang's role as ritual center was preserved long after its role as a metropolis ended.",
          zh: "屡次被攻陷（尤其是公元 311 年的永嘉之祸）、安史之乱之后人口南迁，以及开封作为宋都的崛起。在不再是大都市之后，洛阳作为礼制中心的角色仍长期被保留。",
        },
      },
    ],
    layers: [
      { layer: "Information",  note: { en: "Buddhist translation projects",   zh: "译经事业" } },
      { layer: "Ideological",  note: { en: "Mandate of Heaven · Confucian–Buddhist synthesis", zh: "天命 · 儒佛融合" } },
    ],
    figures: [],
    related: ["changan", "alexandria", "baghdad"],
  },
  {
    slug: "constantinople",
    name: { en: "Constantinople", zh: "君士坦丁堡" },
    region: { en: "Bosphorus", zh: "博斯普鲁斯" },
    era: "medieval",
    years: "330 — 1453",
    yearStart: 330, yearEnd: 1453,
    coords: { x: 55, y: 39 },
    role: {
      en: "The hinge between East and West, for a thousand years.",
      zh: "东西方之间的合页，持续一千年。",
    },
    kernel: {
      en: "Constantinople is the city that, by lasting a thousand years, makes the eastward translation of Greco-Roman knowledge possible. Founded by Constantine in 330 CE on the most defensible peninsula in the Mediterranean, it preserved Roman administrative law, Greek philosophical texts, and silk-and-spice trade flows through the entire long collapse of Western Europe. Without Constantinople, there is no Renaissance recovery of Plato.",
      zh: "君士坦丁堡之所以重要，是因为它活过了一千年，从而让希腊-罗马知识的东向移交成为可能。公元 330 年由君士坦丁建于地中海最易防御的半岛上，它在西欧漫长的崩塌全程，保留了罗马行政法、希腊哲学文本以及丝绸-香料贸易。没有君士坦丁堡，就没有文艺复兴对柏拉图的回收。",
    },
    sections: [
      {
        heading: { en: "Why it rose", zh: "因何而兴" },
        body: {
          en: "Geography is destiny here. The Bosphorus is the only narrow water connecting the Black Sea to the Mediterranean, and Constantinople sits on the city-side of the only easily defended harbor. Triple land walls (Theodosian, 5th century) made the city un-takeable by infantry until gunpowder arrived. Add a continuous tax base, the Mediterranean's largest harbor, and an empire built around protecting that one site.",
          zh: "在这里，地理即命运。博斯普鲁斯是连通黑海与地中海的唯一狭窄水道，而君士坦丁堡正坐落于唯一便于防守的港湾的城侧。狄奥多西的三重城墙（5 世纪）让步兵在火药出现之前几乎无法攻陷此城。再加上一份持续的税基、地中海最大的港口，以及一个围绕\"守住这一处地点\" 而构建的帝国。",
        },
      },
      {
        heading: { en: "What it gave the world", zh: "它留给世界的" },
        body: {
          en: "The Justinianic Code (528–534 CE), the codification of Roman law that becomes the substrate of European legal tradition. Preservation of Greek mathematical and philosophical texts that would otherwise have been lost. Hagia Sophia (537) as a structural-engineering breakthrough that would not be matched in the West until the Florentine duomo. A thousand-year experiment in Christian Orthodox civilization that re-rooted in Moscow after 1453.",
          zh: "查士丁尼法典（528–534）——罗马法的编纂，成为欧洲法律传统的基底。希腊数学与哲学文本的保存，否则将散佚。圣索菲亚大教堂（537）作为结构工程的突破——直到佛罗伦萨穹顶之前，西方都未能匹敌。一场持续千年的东正教文明实验，1453 年之后扎根于莫斯科。",
        },
      },
      {
        heading: { en: "Why it declined", zh: "为何衰落" },
        body: {
          en: "The Fourth Crusade's sack in 1204 (a Western Christian event, not a Muslim one) destroyed the institutional core; the Black Death further halved the population; the 1453 Ottoman conquest with cannon — a Hungarian gunsmith's bronze monster — closed the era. Greek scholars fled west to Italian patrons; the texts they carried touched off the Renaissance.",
          zh: "1204 年第四次十字军的洗劫（一桩西方基督教事件，而非穆斯林事件）摧毁了制度核心；黑死病又把人口腰斩；1453 年奥斯曼借大炮——一位匈牙利铸炮师的青铜怪物——攻陷此城，终结了一个时代。希腊学者西逃到意大利赞助者那里；他们携带的文本点燃了文艺复兴。",
        },
      },
    ],
    layers: [
      { layer: "Military",     note: { en: "Theodosian walls · Greek fire", zh: "狄奥多西城墙 · 希腊火" } },
      { layer: "Financial",    note: { en: "Bosphorus toll · solidus", zh: "博斯普鲁斯通行费 · 索利都斯金币" } },
      { layer: "Information",  note: { en: "Greek text preservation · Justinianic Code", zh: "希腊文献保存 · 查士丁尼法典" } },
    ],
    figures: [],
    related: ["rome", "baghdad", "venice"],
  },
  {
    slug: "baghdad",
    name: { en: "Baghdad", zh: "巴格达" },
    region: { en: "Mesopotamia", zh: "美索不达米亚" },
    era: "medieval",
    years: "762 — c. 1258",
    yearStart: 762, yearEnd: 1258,
    coords: { x: 58, y: 41 },
    role: {
      en: "The first systematic translation civilization.",
      zh: "第一个系统性翻译的文明。",
    },
    kernel: {
      en: "Founded as the Abbasid capital in 762 on a circular plan, Baghdad became, within a century, the largest city in the world (~1 million people) and the operating site of the Bayt al-Hikma (House of Wisdom) — a state-funded translation project that rendered Greek, Persian, Indian, and Syriac scientific works into Arabic. The mathematical, astronomical, and medical knowledge re-exported westward to Europe over the next four centuries is mostly Baghdad's work, not Greece's directly.",
      zh: "公元 762 年作为阿巴斯王朝首都依圆形规划而建，巴格达在一个世纪之内成为世界上最大的城市（约百万人），也是\"智慧宫\" 的所在地——一座由国家资助的翻译工程，把希腊、波斯、印度与叙利亚的科学著作译入阿拉伯文。之后四个世纪里向西方欧洲再输出的数学、天文与医学知识，多半是巴格达的工作，而非希腊直接的。",
    },
    sections: [
      {
        heading: { en: "Why it rose", zh: "因何而兴" },
        body: {
          en: "Geography at the head of navigable Tigris commerce. Caliphal patronage. Paper, recently arrived from China via the 751 CE Battle of Talas, replaced parchment and dramatically reduced the cost of intellectual reproduction. Add an explicit civilizational ideology — that retrieving and translating foreign knowledge is a religious good — and a research city follows.",
          zh: "在底格里斯可通航段的上游地理。哈里发的赞助。来自中国的纸——经由公元 751 年怛罗斯之战引入——取代了羊皮纸，把智识复制的成本大幅压低。再加上明确的文明意识形态——\"取回并翻译外族知识\" 是宗教意义上的善——研究型城市便随之而生。",
        },
      },
      {
        heading: { en: "What it gave the world", zh: "它留给世界的" },
        body: {
          en: "Algebra (al-Khwarizmi, ninth century). The Hindu-Arabic numeral system that the West still uses. Optics (Ibn al-Haytham). Medical canons (al-Razi, Ibn Sina) that taught European doctors for five centuries. The translation infrastructure that re-introduced Aristotle to medieval Europe via Latin translations from Arabic, made in Toledo from Baghdad's source texts.",
          zh: "代数（花拉子米，9 世纪）。西方至今仍在使用的印度-阿拉伯数字。光学（海塞姆）。医学经典（拉齐、伊本·西那）教了欧洲医生五个世纪。把亚里士多德经由阿拉伯文 → 拉丁文重新介绍给中世纪欧洲的翻译基础设施——译事多发生在托莱多，源文本则来自巴格达。",
        },
      },
      {
        heading: { en: "Why it declined", zh: "为何衰落" },
        body: {
          en: "Internal fragmentation through the tenth century. The 1055 Seljuk takeover. The 1258 Mongol sack — Hülegü's siege killed perhaps 200,000 people and threw the libraries into the Tigris until, by report, the river ran black with ink for a week. The center shifted; Cairo and Damascus partially absorbed the cultural function. The institutional damage was permanent.",
          zh: "10 世纪起的内部碎裂。1055 年塞尔柱接管。1258 年蒙古洗劫——旭烈兀的围城据估计杀掉了约二十万人，并把图书馆抛入底格里斯河——据载，该河因墨水而变黑达一周之久。中心移走了；开罗与大马士革部分吸收了其文化职能。制度性损伤是永久的。",
        },
      },
    ],
    layers: [
      { layer: "Information", note: { en: "House of Wisdom · paper",  zh: "智慧宫 · 纸张" } },
      { layer: "Financial",   note: { en: "Caliphal patronage · Indian Ocean trade", zh: "哈里发赞助 · 印度洋贸易" } },
      { layer: "Ideological", note: { en: "Translation as religious good", zh: "翻译作为宗教意义上的善" } },
    ],
    figures: ["aristotle", "euclid"],
    related: ["alexandria", "cairo", "florence", "venice"],
  },
  {
    slug: "cairo",
    name: { en: "Cairo", zh: "开罗" },
    region: { en: "Nile delta", zh: "尼罗河三角洲" },
    era: "medieval",
    years: "969 — c. 1500",
    yearStart: 969, yearEnd: 1500,
    coords: { x: 53, y: 45 },
    role: {
      en: "The second translation capital and the medieval Mediterranean's largest market.",
      zh: "第二座翻译之都，中世纪地中海最大的市场。",
    },
    kernel: {
      en: "Founded by the Fatimid caliphate in 969, Cairo became the Mediterranean's largest city — perhaps half a million people by 1300 — and the hinge connecting the Indian Ocean spice trade to Venetian and Genoese merchants. Al-Azhar (970) is the oldest continuously operating university in the world. When Baghdad fell in 1258, Cairo absorbed much of the scholarly diaspora.",
      zh: "公元 969 年由法蒂玛王朝创立，开罗一度是地中海最大城市——到 1300 年约有五十万人——它把印度洋香料贸易连到威尼斯与热那亚商人那里。爱资哈尔（970）是世界上仍在持续办学的最古老大学。1258 年巴格达陷落之后，开罗吸纳了大量学者散居体。",
    },
    sections: [
      {
        heading: { en: "Why it rose", zh: "因何而兴" },
        body: {
          en: "Nile delta agriculture; the only major delta-port positioned between Indian Ocean commerce and Mediterranean shipping; Fatimid then Mamluk military protection; and a tax system that monetized the Red Sea spice route. Cairo was structurally the choke-point that the geography of medieval trade dictated.",
          zh: "尼罗河三角洲的农业；位于印度洋商务与地中海航运之间的唯一大型三角洲港口；先后由法蒂玛与马穆鲁克的军事保护；以及一套把红海香料商路货币化的税制。开罗在结构上是中世纪贸易地理所规定的那一处咽喉。",
        },
      },
      {
        heading: { en: "What it gave the world", zh: "它留给世界的" },
        body: {
          en: "Al-Azhar's century-by-century continuation of the translation tradition. Mamluk navigation manuals that quietly seeded Portuguese ocean navigation. Refinements of al-Khwarizmi's mathematics. The Mamluk-Venetian commercial axis that fed Renaissance Italy's appetite for eastern goods until Portuguese Cape navigation broke the monopoly in 1498.",
          zh: "爱资哈尔逐世纪延续的翻译传统。马穆鲁克的航海手册悄悄滋养了葡萄牙的远洋航海。对花拉子米数学的精炼。马穆鲁克-威尼斯商业轴线在 1498 年葡萄牙好望角航线打破其垄断之前，喂饱了文艺复兴意大利对东方货物的胃口。",
        },
      },
      {
        heading: { en: "Why it declined", zh: "为何衰落" },
        body: {
          en: "Vasco da Gama's 1498 rounding of the Cape of Good Hope broke the spice-route choke-point. Portuguese and later Dutch ships could carry Indian pepper directly to Lisbon, bypassing Cairo entirely. The 1517 Ottoman conquest folded Egypt into a larger empire and moved its capital function to Istanbul. Cairo remained populous; it stopped being central.",
          zh: "1498 年瓦斯科·达·伽马绕过好望角，打破了香料商路的咽喉。葡萄牙乃至后来的荷兰船只可以把印度胡椒直运里斯本，彻底绕开开罗。1517 年奥斯曼征服把埃及折入更大的帝国，并把首都职能搬到伊斯坦布尔。开罗仍人口众多，但不再是中心。",
        },
      },
    ],
    layers: [
      { layer: "Financial",   note: { en: "Spice-route monopoly · gold flows", zh: "香料商路垄断 · 黄金流" } },
      { layer: "Information", note: { en: "Al-Azhar · manuscript copyists", zh: "爱资哈尔 · 抄本工" } },
    ],
    figures: [],
    related: ["baghdad", "venice", "constantinople"],
  },

  // ─── MERCANTILE ───
  {
    slug: "venice",
    name: { en: "Venice", zh: "威尼斯" },
    region: { en: "Adriatic", zh: "亚得里亚海" },
    era: "renaissance",
    years: "c. 1000 — c. 1600 (peak)",
    yearStart: 1000, yearEnd: 1600,
    coords: { x: 51, y: 35 },
    role: {
      en: "The republic that invented modern finance.",
      zh: "发明了现代金融的共和国。",
    },
    kernel: {
      en: "Venice is the first city whose primary product was financial machinery. From the Crusades onward, Venetian galley fleets carried Mediterranean trade; from the 13th century the Rialto's marine insurance, bills of exchange, and double-entry bookkeeping (codified by Pacioli in 1494) provided Europe with its first commercial operating system. By 1500, more shipping tonnage moved through Venice than through any other port on earth.",
      zh: "威尼斯是第一座以\"金融机器\" 为首要产品的城市。从十字军东征开始，威尼斯桨帆船队承运了地中海贸易；自 13 世纪起，里亚尔托市场的海上保险、汇票与复式记账（1494 年由帕乔利成文）为欧洲提供了第一套商业操作系统。到 1500 年，经威尼斯流转的航运吨位多于地球上任何其他港口。",
    },
    sections: [
      {
        heading: { en: "Why it rose", zh: "因何而兴" },
        body: {
          en: "A lagoon, no farmland, and proximity to the Byzantine empire produced a city with no choice but to trade. The 1204 Fourth Crusade — diverted by Venetian doge Enrico Dandolo to sack Constantinople — left Venice with quarter ownership of the Byzantine empire and a generation of seized commercial infrastructure. The Arsenale (founded 1104) was the world's first industrial assembly line: at peak it produced a galley a day.",
          zh: "一片潟湖、没有农田、临近拜占庭——这造就了一座除了贸易别无选择的城市。1204 年第四次十字军被威尼斯总督丹多洛改道，洗劫了君士坦丁堡——给威尼斯留下了拜占庭帝国四分之一的产权，与一代被掠夺得来的商业基础设施。兵工厂（始建于 1104 年）是世界上第一条工业流水线：高峰时一日可造一艘桨帆船。",
        },
      },
      {
        heading: { en: "What it gave the world", zh: "它留给世界的" },
        body: {
          en: "Maritime insurance contracts. Bills of exchange that allowed money to travel without coins. Double-entry bookkeeping (Pacioli, 1494) — the substrate of modern accounting. The Aldine Press (1490s) which standardized italic type and the octavo book, putting Plato, Aristotle, and Cicero into pocketable form for European scholars. Venetian glass-making (Murano) and its lens-grinding tradition that two centuries later gave Galileo his telescope tubes.",
          zh: "海上保险合同。让钱币不必随货同行的汇票。复式记账（帕乔利，1494）——现代会计的基底。阿尔丁出版社（1490 年代）标准化了斜体与八开本，把柏拉图、亚里士多德与西塞罗变成可以揣进口袋的形式，发到欧洲学者手中。威尼斯的玻璃业（穆拉诺）与其磨镜传统，两个世纪后给了伽利略望远镜的镜筒。",
        },
      },
      {
        heading: { en: "Why it declined", zh: "为何衰落" },
        body: {
          en: "1498: Vasco da Gama at Calicut, bypassing the Mediterranean. 1571: Lepanto preserved Christian shipping but exhausted Venetian state finance. The Atlantic became the new ocean; Antwerp, then Amsterdam, then London became the new Venices. The republic itself lasted until 1797, but as commercial power it was already past after 1600.",
          zh: "1498 年：瓦斯科·达·伽马抵达卡利卡特，绕过地中海。1571 年：勒班陀之战保住了基督教海运，却耗尽了威尼斯国家财政。大西洋成为新的海洋；安特卫普，然后阿姆斯特丹，然后伦敦，成为新的威尼斯。共和国本身延续到 1797 年，但作为商业力量，它在 1600 年之后早已过气。",
        },
      },
    ],
    layers: [
      { layer: "Financial",    note: { en: "Marine insurance · bills of exchange · double-entry", zh: "海上保险 · 汇票 · 复式记账" } },
      { layer: "Information",  note: { en: "Aldine Press · italic type", zh: "阿尔丁出版社 · 斜体活字" } },
      { layer: "Military",     note: { en: "Arsenale · galley fleet", zh: "兵工厂 · 桨帆船队" } },
    ],
    figures: [],
    related: ["constantinople", "florence", "antwerp", "amsterdam"],
  },
  {
    slug: "florence",
    name: { en: "Florence", zh: "佛罗伦萨" },
    region: { en: "Tuscany", zh: "托斯卡纳" },
    era: "renaissance",
    years: "c. 1300 — c. 1600",
    yearStart: 1300, yearEnd: 1600,
    coords: { x: 50, y: 36 },
    role: {
      en: "The patron-driven research city.",
      zh: "由赞助驱动的研究型城市。",
    },
    kernel: {
      en: "Florence is the model for every later patronage-driven innovation cluster, from Medici Florence to Carnegie's Pittsburgh to the Rockefeller-Vanderbilt East Coast to the Andreessen Horowitz portfolio. Banking surplus financed art and engineering. Engineering and art recruited talent. Talent attracted more banking. The feedback loop ran for three centuries and produced Leonardo, Brunelleschi's dome, the Medici library, Galileo's patrons, and Pacioli's accounting manual.",
      zh: "佛罗伦萨是之后每一个\"赞助驱动型创新集群\" 的母版——从美第奇佛罗伦萨，到卡内基的匹兹堡，到洛克菲勒-范德比尔特的美国东岸，到 Andreessen Horowitz 的投资组合。银行盈余资助艺术与工程。工程与艺术招募人才。人才再吸引银行。这一反馈回路运行了三百年，催生了达·芬奇、布鲁内莱斯基穹顶、美第奇图书馆、伽利略的赞助人，以及帕乔利的会计手册。",
    },
    sections: [
      {
        heading: { en: "Why it rose", zh: "因何而兴" },
        body: {
          en: "Banking. The Medici (founded 1397) ran the largest bank in Europe; the gold florin (1252) had become the standard European trade coin. Tax surplus funded patronage. Patronage funded ateliers. Ateliers ran what we would now call vertically-integrated R&D — Verrocchio's workshop trained Leonardo, Botticelli, and Ghirlandaio in painting, anatomy, engineering, and music simultaneously.",
          zh: "银行业。美第奇家族（1397 创立）经营欧洲最大的银行；金弗罗林（1252）成为欧洲贸易标准币。税收盈余资助赞助；赞助资助画坊；画坊运作着我们今天会称为\"垂直整合 R&D\" 的东西——委罗基奥的工坊同时训练达·芬奇、波提切利、吉兰达约在绘画、解剖、工程与音乐方面。",
        },
      },
      {
        heading: { en: "What it gave the world", zh: "它留给世界的" },
        body: {
          en: "The dome of Santa Maria del Fiore (Brunelleschi, 1436) — the largest masonry dome ever built. Perspective in painting (Alberti, 1435). Leonardo's notebooks. The Platonic Academy under Marsilio Ficino, which re-introduced Plato to Latin Christendom. Galileo's patronage by the Medici court. Modern accounting (Pacioli). The very idea of \"the Renaissance\" as a self-conscious civilizational period.",
          zh: "圣母百花大教堂的穹顶（布鲁内莱斯基，1436）——史上最大的砌石穹顶。绘画中的透视（阿尔贝蒂，1435）。达·芬奇的笔记。马尔西利奥·费奇诺的柏拉图学园，把柏拉图重新介绍给拉丁基督教世界。美第奇宫廷对伽利略的赞助。现代会计（帕乔利）。\"文艺复兴\" 作为一个自觉文明时期的概念本身。",
        },
      },
      {
        heading: { en: "Why it declined", zh: "为何衰落" },
        body: {
          en: "Banking failure (the Medici bank collapsed in 1494). Religious crisis (Savonarola, 1494–98). Habsburg-Valois wars on Italian soil from the 1490s onward. Florence kept producing great artists into the 17th century, but the financial machinery that paid for the Renaissance moved north, first to Antwerp, then to Amsterdam.",
          zh: "银行业的崩塌（美第奇银行 1494 年破产）。宗教危机（萨佛纳罗拉，1494–98）。1490 年代起在意大利国土上展开的哈布斯堡-瓦卢瓦战争。佛罗伦萨直到 17 世纪还在出大艺术家，但为文艺复兴买单的金融机器已北迁——先到安特卫普，再到阿姆斯特丹。",
        },
      },
    ],
    layers: [
      { layer: "Financial",   note: { en: "Medici bank · florin", zh: "美第奇银行 · 弗罗林" } },
      { layer: "Information", note: { en: "Platonic Academy · Vatican–Florentine humanism", zh: "柏拉图学园 · 梵蒂冈—佛罗伦萨人文主义" } },
    ],
    figures: ["leonardo", "galileo"],
    related: ["venice", "antwerp", "amsterdam"],
  },
  {
    slug: "amsterdam",
    name: { en: "Amsterdam", zh: "阿姆斯特丹" },
    region: { en: "North Sea", zh: "北海" },
    era: "renaissance",
    years: "c. 1585 — c. 1720",
    yearStart: 1585, yearEnd: 1720,
    coords: { x: 49, y: 32 },
    role: {
      en: "The first capital-market city.",
      zh: "第一座资本市场之都。",
    },
    kernel: {
      en: "Amsterdam is the city that put the financial primitives invented in Venice and Florence into mass production. The Dutch East India Company (VOC, 1602) was the first joint-stock company tradable on a secondary market — the Amsterdam Stock Exchange (also 1602) was the first market for those shares. The Bank of Amsterdam (1609) standardized account money. For roughly a century the Dutch Republic was, per capita, the wealthiest society that had ever existed, and Amsterdam was its operating system.",
      zh: "阿姆斯特丹把威尼斯与佛罗伦萨发明的金融原语带入了量产。荷兰东印度公司（VOC，1602）是史上第一家在二级市场可交易股份的合资公司——阿姆斯特丹交易所（同样是 1602）是第一处可交易其股份的市场。阿姆斯特丹银行（1609）让账面货币标准化。约一个世纪的时间里，荷兰共和国按人均计算是史上最富裕的社会，而阿姆斯特丹是它的操作系统。",
    },
    sections: [
      {
        heading: { en: "Why it rose", zh: "因何而兴" },
        body: {
          en: "Antwerp's sack by Spanish forces in 1576 sent its Protestant merchant population, capital, and skills north to Amsterdam. The Dutch Revolt's victory secured a republic with no aristocracy, low transaction costs, and tolerant immigration policy. Add windmill-powered industrial sawing of Baltic timber, fluyt ship design (a low-crew freighter), and the world's first sustained interest rates below 4%.",
          zh: "1576 年安特卫普被西班牙军队洗劫，把其新教商人人口、资本与技能向北送到阿姆斯特丹。荷兰起义胜利缔造了一个无贵族的共和国——交易成本低、移民政策宽容。再加上风车驱动的工业化锯切波罗的海木材、用人极省的福禄特船型，以及世界上第一次持续低于 4% 的利率。",
        },
      },
      {
        heading: { en: "What it gave the world", zh: "它留给世界的" },
        body: {
          en: "The joint-stock company. The stock market. The central bank's logic of account money. The first sustained newspaper culture and a printing industry that published the European Enlightenment when it was illegal at home. Spinoza, Descartes (who wrote Discours de la méthode in Leiden), Huygens, and Leeuwenhoek were Amsterdam-network thinkers in fact if not always in residence.",
          zh: "合资公司。股票市场。央行的\"账面货币\" 逻辑。世界上第一种持续运行的报纸文化，以及一个把欧洲启蒙运动\"在其本土仍属违法\" 时印出来的出版业。斯宾诺莎、笛卡尔（在莱顿写下《方法论》）、惠更斯、列文虎克——在事实上，即便不总是常住，都是阿姆斯特丹网络的思考者。",
        },
      },
      {
        heading: { en: "Why it declined", zh: "为何衰落" },
        body: {
          en: "Three Anglo-Dutch wars (1652–74) and then the financial demands of resisting Louis XIV exhausted the republic. London, by 1700, had absorbed the Dutch financial innovations and added population, navy, and colonial demand. By the 18th century, Dutch capital was being lent to British borrowers rather than deployed by Dutch traders. The intellectual habit of finance survived; its center moved across the Channel.",
          zh: "三次英荷战争（1652–74）以及之后抵抗路易十四的财政需求，耗尽了共和国。到 1700 年，伦敦已经吸纳了荷兰金融创新，并加上了人口、海军与殖民地需求。到 18 世纪，荷兰资本是被借给英国借款人，而非由荷兰商人本身部署。金融的智识习惯活了下来，其中心搬过了英吉利海峡。",
        },
      },
    ],
    layers: [
      { layer: "Financial",   note: { en: "VOC · stock exchange · Bank of Amsterdam", zh: "VOC · 股票交易所 · 阿姆斯特丹银行" } },
      { layer: "Information", note: { en: "Newspaper culture · cartography",  zh: "报纸文化 · 制图学" } },
      { layer: "Ideological", note: { en: "Tolerance · republican commerce",  zh: "宽容 · 共和商业" } },
    ],
    figures: [],
    related: ["venice", "antwerp", "london"],
  },
  {
    slug: "antwerp",
    name: { en: "Antwerp", zh: "安特卫普" },
    region: { en: "Scheldt estuary", zh: "斯凯尔特河口" },
    era: "renaissance",
    years: "c. 1490 — 1576",
    yearStart: 1490, yearEnd: 1576,
    coords: { x: 49, y: 33 },
    role: {
      en: "The first global commodity exchange.",
      zh: "第一家全球性大宗商品交易所。",
    },
    kernel: {
      en: "For most of the 16th century, Antwerp was the central exchange of the Atlantic world. Portuguese spices arriving from the Cape, Spanish silver from Potosí, German banking capital (the Fugger), English wool, and Italian art all converged here. The 1531 Bourse was the world's first purpose-built commodity exchange. Antwerp's sack by Spanish troops in 1576 transferred its institutions wholesale to Amsterdam — a single political event that shifted Europe's financial center 200 km north for a hundred years.",
      zh: "16 世纪大部分时间里，安特卫普是大西洋世界的中央交易所。从好望角回来的葡萄牙香料、波托西的西班牙白银、德意志银行业资本（富格家族）、英国羊毛、意大利艺术品，都在此汇聚。1531 年的交易所大厅是世界上第一座专为商品交易而建的建筑。1576 年西班牙军队洗劫安特卫普，把它的制度整批转移到阿姆斯特丹——一桩政治事件把欧洲金融中心向北移了 200 公里，并持续了一百年。",
    },
    sections: [
      {
        heading: { en: "Why it rose", zh: "因何而兴" },
        body: {
          en: "Geography — the Scheldt estuary connects the North Sea to inland Europe. Habsburg patronage. The Portuguese decision to make Antwerp the entrepôt for Cape-route spices in the 1490s. The diffusion of printing through the Low Countries. Antwerp combined the commercial sophistication of the Italian city-states with Atlantic-scale trade volumes.",
          zh: "地理——斯凯尔特河口把北海与内陆欧洲连起来。哈布斯堡的赞助。葡萄牙人 1490 年代选择把安特卫普定为好望角航线香料的转口港。印刷术在低地国家的扩散。安特卫普把意大利城邦的商业精细度，与大西洋尺度的贸易吞吐量结合起来。",
        },
      },
      {
        heading: { en: "Why it declined", zh: "为何衰落" },
        body: {
          en: "The 1576 \"Spanish Fury\" — three days of unpaid Spanish soldiers sacking the city, killing perhaps 8,000 — broke commercial confidence. The 1585 fall to Parma sent the Protestant merchant class permanently north to Amsterdam. The Scheldt was eventually closed by Dutch power; Antwerp would not recover full commercial standing until the 19th century.",
          zh: "1576 年\"西班牙之怒\"——三日间未付军饷的西班牙士兵洗劫了这座城市，杀死约八千人——击碎了商业信心。1585 年被帕尔马公爵攻陷，让新教商人阶层永久北迁阿姆斯特丹。斯凯尔特河后来被荷兰势力封闭；安特卫普直到 19 世纪才恢复完整的商业地位。",
        },
      },
    ],
    layers: [
      { layer: "Financial",   note: { en: "1531 Bourse · Fugger banking", zh: "1531 年交易所 · 富格银行" } },
      { layer: "Information", note: { en: "Plantin Press · cartography",  zh: "普朗坦印刷所 · 制图" } },
    ],
    figures: [],
    related: ["venice", "amsterdam", "florence"],
  },

  // ─── INDUSTRIAL ───
  {
    slug: "london",
    name: { en: "London", zh: "伦敦" },
    region: { en: "Thames estuary", zh: "泰晤士河口" },
    era: "industrial",
    years: "c. 1700 — c. 1914",
    yearStart: 1700, yearEnd: 1914,
    coords: { x: 48, y: 30 },
    role: {
      en: "The empire that printed money for two centuries.",
      zh: "为两个世纪印钱的帝国。",
    },
    kernel: {
      en: "London is the city that converted Dutch financial innovation, English coal, and a global navy into the first planetary-scale empire. The Bank of England (1694), the East India Company (1600), Lloyd's of London (1688), and the joint-stock corporation form gave Britain a financial operating system that funded steam, rail, telegraphy, and the Royal Navy from one city. At its 1900 peak London was the largest city on earth and the clearing-house for roughly half of world trade.",
      zh: "伦敦是把荷兰金融创新、英国煤炭与一支全球海军，转化为人类第一个行星级帝国的城市。英格兰银行（1694）、东印度公司（1600）、伦敦劳合社（1688）以及合资公司形态，给了英国一套金融操作系统——以一座城市为机轴，资助了蒸汽、铁路、电报与皇家海军。1900 年峰值时，伦敦是地球上最大的城市，并担任全球约一半贸易的清算所。",
    },
    sections: [
      {
        heading: { en: "Why it rose", zh: "因何而兴" },
        body: {
          en: "The Glorious Revolution (1688) imported Dutch finance and a constitutional state. Coal under Yorkshire and Wales powered the steam revolution. The slave-and-sugar Atlantic economy financed the takeoff. The Royal Society (1660) and the Greenwich Observatory (1675) gave London an institutional science it had not previously had. Once steam multiplied per-worker productivity 50-fold (1780–1870), the Empire became financially self-reinforcing.",
          zh: "光荣革命（1688）输入了荷兰金融与一种宪政国家。约克郡与威尔士地下的煤炭驱动了蒸汽革命。奴隶与糖的大西洋经济为起飞买了单。皇家学会（1660）与格林尼治天文台（1675）给了伦敦此前没有过的制度化科学。一旦蒸汽把每个工人产能放大 50 倍（1780–1870），帝国就在财务上自我强化。",
        },
      },
      {
        heading: { en: "What it gave the world", zh: "它留给世界的" },
        body: {
          en: "The Industrial Revolution as a recognizable phenomenon. The modern joint-stock corporation. Lloyd's-style marine insurance scaled to global shipping. The gold standard (1821–1914). Newtonian physics through the Royal Society. Faraday's electromagnetism. Babbage's analytical engine (a century early). Darwin's evolutionary biology. The Greenwich meridian as a global coordinate system. Telegraphy as a planetary signaling layer.",
          zh: "作为可辨识现象的工业革命。现代合资公司。劳合社式的海上保险被扩张为全球航运保险。金本位（1821–1914）。经由皇家学会的牛顿物理。法拉第的电磁学。巴贝奇的分析机（早了一个世纪）。达尔文的进化生物学。作为全球坐标系的格林尼治子午线。作为行星级信号层的电报。",
        },
      },
      {
        heading: { en: "Why it declined (relatively)", zh: "为何（相对地）衰落" },
        body: {
          en: "World War I broke the Edwardian financial order. World War II exhausted what was left. The 1956 Suez crisis ended the imperial pretense. New York, Frankfurt, and Tokyo absorbed the financial centrality. London survived as a financial center — the Eurodollar market kept it relevant — but the empire it ran did not. The city is the textbook case of declining as center while continuing as one of the world's three financial hubs.",
          zh: "第一次世界大战击碎了爱德华时代的金融秩序。第二次世界大战把剩下的也耗尽了。1956 年的苏伊士危机终结了帝国的体面。纽约、法兰克福与东京吸纳了金融中心地位。伦敦作为金融中心存活了下来——欧洲美元市场让它仍然相关——但它运营的那个帝国并未存活。它是\"作为中心衰退、但仍是世界三大金融枢纽之一\" 的教科书案例。",
        },
      },
    ],
    layers: [
      { layer: "Energy",      note: { en: "Coal · steam · railways", zh: "煤 · 蒸汽 · 铁路" } },
      { layer: "Financial",   note: { en: "Bank of England · gold standard · Lloyd's", zh: "英格兰银行 · 金本位 · 劳合社" } },
      { layer: "Military",    note: { en: "Royal Navy · two-power standard", zh: "皇家海军 · 两强标准" } },
      { layer: "Information", note: { en: "Royal Society · global telegraph cable", zh: "皇家学会 · 全球电报海缆" } },
    ],
    figures: ["newton", "faraday", "adam-smith", "turing"],
    related: ["amsterdam", "manchester", "paris", "new-york"],
  },
  {
    slug: "manchester",
    name: { en: "Manchester", zh: "曼彻斯特" },
    region: { en: "Northwest England", zh: "英格兰西北部" },
    era: "industrial",
    years: "c. 1780 — c. 1900",
    yearStart: 1780, yearEnd: 1900,
    coords: { x: 48, y: 30 },
    role: {
      en: "The first city built by industry rather than for it.",
      zh: "第一座由工业生出、而非为工业造的城市。",
    },
    kernel: {
      en: "Manchester is the place where the Industrial Revolution becomes a city. Cottonopolis — 1.5 million spindles in 1830 — was the densest concentration of mechanized production the world had ever seen. The combination of damp climate (cotton spinning needed humidity), nearby coal, and proximity to the Liverpool slave-cotton port produced an urban form Engels and Marx walked through and called \"the first manufacturing city of the world.\"",
      zh: "曼彻斯特是工业革命变成一座城市的那处地方。\"棉都\"——1830 年时拥有 150 万纱锭——是当时世界上最稠密的机械化生产集聚。潮湿气候（棉纺需要湿度）、近邻的煤、与利物浦奴隶-棉花港的距离，三者共同塑造了一种城市形态——恩格斯与马克思走过其中，称其为\"世界上第一座制造业城市\"。",
    },
    sections: [
      {
        heading: { en: "What it gave the world", zh: "它留给世界的" },
        body: {
          en: "The factory as a building type and as a social form. The trade union (Manchester is where modern unionism was forged). The Liberal economic doctrine that Britain ran on for a century (the Anti-Corn Law League was founded here, 1839). Engels's Condition of the Working Class in England (1845), the analytical text that became Marxism's empirical core. The Manchester Guardian (1821) as a model for the serious provincial press.",
          zh: "作为建筑类型与社会形态的\"工厂\"。工会（现代工会主义在曼彻斯特成型）。让英国运行了一个世纪的自由主义经济教义（反谷物法同盟 1839 年在此创立）。恩格斯《英格兰工人阶级的状况》（1845）——成为马克思主义经验内核的那本分析文本。《曼彻斯特卫报》（1821）作为严肃地方报刊的范本。",
        },
      },
      {
        heading: { en: "Why it declined", zh: "为何衰落" },
        body: {
          en: "American cotton (after the Civil War, Indian and Egyptian alternatives), competition from Japan and later India in textile manufacture, the 20th-century shift of British manufacturing capital to services, and the 1970s collapse of the Lancashire mill economy. By 1980 the cotton industry was effectively gone. The city has since reinvented itself around services and education; the industrial pattern moved to Asia.",
          zh: "美国棉花（内战后还有印度与埃及的替代来源）、来自日本与之后印度在纺织制造上的竞争、20 世纪英国制造业资本向服务业的转移、以及 1970 年代兰开夏工厂经济的崩塌。到 1980 年，棉纺工业实际上已不在。该市此后围绕服务业与高等教育自我重塑；工业模式则东迁亚洲。",
        },
      },
    ],
    layers: [
      { layer: "Energy",      note: { en: "Coal · steam · spinning mules", zh: "煤 · 蒸汽 · 走锭精纺机" } },
      { layer: "Ideological", note: { en: "Free trade · early socialism",  zh: "自由贸易 · 早期社会主义" } },
    ],
    figures: ["faraday"],
    related: ["london", "berlin"],
  },
  {
    slug: "paris",
    name: { en: "Paris", zh: "巴黎" },
    region: { en: "Seine basin", zh: "塞纳河流域" },
    era: "industrial",
    years: "c. 1750 — c. 1914",
    yearStart: 1750, yearEnd: 1914,
    coords: { x: 49, y: 32 },
    role: {
      en: "The capital of state-rationalist science.",
      zh: "国家理性主义科学的首都。",
    },
    kernel: {
      en: "Where London is a financial city with science attached, Paris is a scientific city with finance attached. The École Polytechnique (1794), the École Normale (1794), the metric system (1795), the Académie des Sciences (1666 → modern form), and the Napoleonic Code (1804) make Paris the operational model of state-rationalist civilization. Lavoisier, Laplace, Lagrange, Fourier, Cauchy, Poincaré, Pasteur, Marie Curie — Paris is the city that produced most of the working mathematics of the 19th century.",
      zh: "若说伦敦是\"带着科学的金融城市\"，巴黎就是\"带着金融的科学城市\"。综合工科学院（1794）、高等师范（1794）、公制（1795）、科学院（1666 → 现代形态）、拿破仑法典（1804），使巴黎成为\"国家理性主义文明\" 的运行模板。拉瓦锡、拉普拉斯、拉格朗日、傅立叶、柯西、庞加莱、巴斯德、玛丽·居里——巴黎是 19 世纪可用数学之大部产出的城市。",
    },
    sections: [
      {
        heading: { en: "What it gave the world", zh: "它留给世界的" },
        body: {
          en: "Modern chemistry (Lavoisier). The metric system and the gram-second-meter physical world. Statistical mechanics (Laplace, Fourier). Microbiology (Pasteur). The Curies. The Eiffel Tower as engineering manifesto. The Academy of Sciences model that every later national academy copied. Modern urbanism (Haussmann's Paris, 1850s–60s).",
          zh: "现代化学（拉瓦锡）。公制以及那个以\"克-秒-米\" 度量的物理世界。统计力学（拉普拉斯、傅立叶）。微生物学（巴斯德）。居里夫妇。作为工程宣言的埃菲尔铁塔。每一座后来的国家科学院都翻拍的科学院模式。现代城市主义（奥斯曼的巴黎，1850–60 年代）。",
        },
      },
      {
        heading: { en: "Why it declined (as research center)", zh: "为何（作为研究中心）衰落" },
        body: {
          en: "World War I killed a generation of École graduates. World War II's occupation broke institutional continuity. Postwar physics centralized at U.S. universities and the European theory traditions migrated to Cambridge, Göttingen-in-exile, and (in CERN) to Geneva. Paris stayed culturally dominant; it stopped being where the working physics was done.",
          zh: "第一次世界大战杀掉了整整一代综合工科学院的毕业生。第二次世界大战的占领切断了制度连续性。战后物理在美国大学集中化，欧洲理论传统迁往剑桥、流亡中的哥廷根，以及（在 CERN）日内瓦。巴黎在文化上仍然主导，但\"可用物理\" 不再在此发生。",
        },
      },
    ],
    layers: [
      { layer: "Information",  note: { en: "Académie des Sciences · École Polytechnique", zh: "科学院 · 综合工科学院" } },
      { layer: "Ideological",  note: { en: "Rationalist state · Napoleonic Code", zh: "理性主义国家 · 拿破仑法典" } },
    ],
    figures: ["faraday"],
    related: ["london", "berlin", "vienna"],
  },
  {
    slug: "berlin",
    name: { en: "Berlin", zh: "柏林" },
    region: { en: "Brandenburg plain", zh: "勃兰登堡平原" },
    era: "industrial",
    years: "c. 1810 — 1933",
    yearStart: 1810, yearEnd: 1933,
    coords: { x: 50, y: 31 },
    role: {
      en: "The world's leading research university, until it wasn't.",
      zh: "世界上首屈一指的研究型大学——直到不再是。",
    },
    kernel: {
      en: "Wilhelm von Humboldt's reform of the Prussian university in 1810 invented the modern research university — teaching and research united, professors expected to publish. For a century afterward Berlin and Göttingen were where physics, chemistry, mathematics, and medicine actually advanced. The 1900–1933 generation (Planck, Einstein, Born, Hilbert, Noether, Haber, Heisenberg in his Göttingen years) is the last great central-European intellectual moment before the catastrophe.",
      zh: "1810 年威廉·冯·洪堡对普鲁士大学的改革，发明了现代研究型大学——教学与研究合一，教授被要求发表。在那之后整整一个世纪里，柏林与哥廷根是物理、化学、数学与医学实际推进的地方。1900–1933 一代（普朗克、爱因斯坦、玻恩、希尔伯特、诺特、哈伯、哥廷根时期的海森堡）是那场灾难之前中欧最后一次伟大的智识时刻。",
    },
    sections: [
      {
        heading: { en: "What it gave the world", zh: "它留给世界的" },
        body: {
          en: "The modern research university (the Humboldtian model copied by Johns Hopkins in 1876 and from there across the United States). Modern physics — quantum mechanics, general relativity, the foundations of quantum chemistry. Modern abstract mathematics (Hilbert, Noether). Industrial chemistry (BASF, Bayer). The dye-and-pharmaceutical industries that defined the late-19th-century chemical economy.",
          zh: "现代研究型大学（洪堡模式 1876 年被约翰·霍普金斯抄袭，并经其传遍美国）。现代物理——量子力学、广义相对论、量子化学基础。现代抽象数学（希尔伯特、诺特）。工业化学（BASF、拜耳）。定义了 19 世纪末化学经济的染料-制药产业。",
        },
      },
      {
        heading: { en: "Why it declined", zh: "为何衰落" },
        body: {
          en: "1933. The Nazi expulsion of Jewish and politically dissident scientists was the single greatest brain-drain event in human history; within a decade the German physics tradition was operating in Princeton, Los Alamos, Cambridge, and Tel Aviv rather than in Berlin or Göttingen. The Manhattan Project is in large measure what happened when central European physics emigrated. By 1945 the center of physics was American.",
          zh: "1933 年。纳粹对犹太与政治异见科学家的驱逐，是人类史上规模最大的单次智识外流；十年之内，德国物理传统在普林斯顿、洛斯阿拉莫斯、剑桥与特拉维夫运转，而不再在柏林或哥廷根。曼哈顿计划在很大程度上正是\"中欧物理外迁\" 之后发生的事。到 1945 年，物理学的中心已是美国的。",
        },
      },
    ],
    layers: [
      { layer: "Information",  note: { en: "Humboldt university · seminar method", zh: "洪堡大学 · 研讨班教学法" } },
      { layer: "Computational", note: { en: "Quantum mechanics formalism (1925–32)", zh: "量子力学形式化 (1925–32)" } },
    ],
    figures: ["von-neumann", "turing"],
    related: ["vienna", "paris", "boston"],
  },
  {
    slug: "new-york",
    name: { en: "New York", zh: "纽约" },
    region: { en: "Hudson estuary", zh: "哈德逊河口" },
    era: "modern",
    years: "c. 1900 — present",
    yearStart: 1900, yearEnd: 2026,
    coords: { x: 27, y: 32 },
    role: {
      en: "The 20th century's clearing-house.",
      zh: "20 世纪的清算所。",
    },
    kernel: {
      en: "New York inherits London's financial role after WW I and never gives it back. The 1929 crash, the 1944 Bretton Woods settlement, the 1971 Nixon shock that ended Bretton Woods, the 1980s eurodollar reorganization, the 2008 crisis, the 2020 pandemic monetization — every major event in 20th-century world finance is, mechanically, a New York event. Add Manhattan-based industries from advertising to publishing to media to early venture capital, and New York is the operating system through which late-modern capitalism actually runs.",
      zh: "纽约在一战之后接过伦敦的金融角色，再也没有还回去。1929 年股灾、1944 年布雷顿森林协定、1971 年终结布雷顿森林的尼克松冲击、1980 年代欧洲美元重组、2008 年金融危机、2020 年大流行病的货币化——20 世纪世界金融的每一桩重大事件，从机制上讲，都是纽约的事件。再加上从广告、出版、媒体到早期风投的曼哈顿产业群，纽约就是\"晚期现代资本主义实际运行其上的操作系统\"。",
    },
    sections: [
      {
        heading: { en: "Why it rose", zh: "因何而兴" },
        body: {
          en: "Two harbors, one of the world's largest natural ports, Erie Canal access to the Midwest, World War I converting Europe from creditor to debtor, World War II converting the United States into the dominant industrial power. Add the postwar settlement that placed the IMF, the World Bank, and the dollar's reserve role under American institutional control, and New York became the city the rest of the world dealt with whether it wanted to or not.",
          zh: "两处港湾，世界最大的天然港之一；经伊利运河直通中西部；第一次世界大战把欧洲从债权人变成债务人；第二次世界大战把美国变成主导工业强国。再加上把 IMF、世界银行与美元储备地位置于美国制度控制下的战后安排，纽约成了世界其他地方无论愿意与否都必须与之打交道的城市。",
        },
      },
      {
        heading: { en: "What it gave the world", zh: "它留给世界的" },
        body: {
          en: "The eurodollar market. Modern corporate law. The skyscraper as a building type. Madison Avenue advertising. The post-Holocaust intellectual scene (the New York Intellectuals, the New School in exile, Hannah Arendt). Modernist art (MoMA, the Abstract Expressionists). Television news. The contemporary art market. The 1990s-onward financialization of everything that could be securitized.",
          zh: "欧洲美元市场。现代公司法。作为建筑类型的摩天楼。麦迪逊大道广告业。大屠杀之后的智识场（\"纽约知识分子\"、流亡中的新学院、汉娜·阿伦特）。现代艺术（MoMA、抽象表现主义）。电视新闻。当代艺术市场。1990 年代起对一切可证券化之物的金融化。",
        },
      },
      {
        heading: { en: "Why it persists", zh: "为何持续" },
        body: {
          en: "Unlike most centers in this archive, New York has not yet entered its decline phase. The dollar's reserve role, U.S. capital-markets depth, and a self-reinforcing concentration of legal, financial, and information services keep the city central. Its open question is what happens when computation, agent payments, and possibly fragmented reserve currencies erode the foundation. The city looks confident; the foundation is more contingent than the skyline suggests.",
          zh: "与本档案中的多数中心不同，纽约尚未进入衰退期。美元的储备角色、美国资本市场的深度，以及法律、金融与信息服务的自我强化集中，让它持续居中心。其悬而未决的问题是：当计算、智能体支付以及可能的分裂储备货币侵蚀根基时，会发生什么。城市看起来自信；根基比天际线所显示的更具偶然性。",
        },
      },
    ],
    layers: [
      { layer: "Financial",   note: { en: "Wall Street · eurodollar market", zh: "华尔街 · 欧洲美元市场" } },
      { layer: "Information", note: { en: "Media-advertising-publishing axis", zh: "媒体—广告—出版轴" } },
      { layer: "Ideological", note: { en: "Liberal-democratic capitalism", zh: "自由民主资本主义" } },
    ],
    figures: ["von-neumann"],
    related: ["london", "boston", "silicon-valley"],
  },
  {
    slug: "boston",
    name: { en: "Boston", zh: "波士顿" },
    region: { en: "New England", zh: "新英格兰" },
    era: "modern",
    years: "c. 1860 — present",
    yearStart: 1860, yearEnd: 2026,
    coords: { x: 27, y: 31 },
    role: {
      en: "The university-as-economy city.",
      zh: "\"大学即经济\" 的城市。",
    },
    kernel: {
      en: "MIT (founded 1861) and Harvard (1636) form a concentration of universities that, by the mid-20th century, had been turned into a regional economy. The Route 128 corridor, the Whitehead Institute, the Broad Institute, the Lincoln Lab, Bell-Labs-adjacent talent, Polaroid, DEC, Lotus, Akamai, the modern biotech industry centered on Cambridge MA — Boston is the test case for whether \"build a university and the economy follows\" is a repeatable pattern. The answer is yes, when it works.",
      zh: "麻省理工（1861 创立）与哈佛（1636）构成了一片大学集聚——到 20 世纪中叶它已被转化为一种区域经济。128 号公路走廊、Whitehead 研究所、Broad 研究所、林肯实验室、与贝尔实验室相邻的人才、Polaroid、DEC、Lotus、Akamai，以及以剑桥（马萨诸塞）为中心的现代生物科技产业——波士顿是\"先有大学，然后经济跟上\" 这一模式是否可复制的检验案例。当它起作用时，答案是肯定的。",
    },
    sections: [
      {
        heading: { en: "Doctrine", zh: "纲领" },
        body: {
          en: "Universities are not separate from industry; they are its R&D layer, with graduate students as the most cost-efficient industrial workforce in modern history. The MIT Media Lab and the Whitehead/Broad model both extend this: a research institution becomes the front-end for a private-industry pipeline that turns publications into companies.",
          zh: "大学不是与产业分开的东西；它是产业的 R&D 层，研究生是现代史上最性价比的工业劳动力。MIT 媒体实验室与 Whitehead / Broad 模式都延伸了这一点：研究机构成为一条产业管道的前端，把论文转化为公司。",
        },
      },
      {
        heading: { en: "What it gave the world", zh: "它留给世界的" },
        body: {
          en: "The minicomputer (DEC). Modern molecular biology (Watson at Harvard via Cold Spring Harbor; the Whitehead and Broad Institutes). The human genome project's American operational center. Modern venture capital structures that fund biotech specifically (Polaris, Third Rock, Flagship). Most of the engineering culture that Silicon Valley would later refine.",
          zh: "小型机（DEC）。现代分子生物学（沃森在哈佛，经由 Cold Spring Harbor；Whitehead 与 Broad 研究所）。人类基因组计划的美国运营中心。专门资助生物科技的现代风投结构（Polaris、Third Rock、Flagship）。硅谷后来精修的多半工程文化最初都在此成型。",
        },
      },
    ],
    layers: [
      { layer: "Information",   note: { en: "MIT · Harvard · Lincoln Lab", zh: "MIT · 哈佛 · 林肯实验室" } },
      { layer: "Computational", note: { en: "Minicomputer · early ARPANET node", zh: "小型机 · 早期 ARPANET 节点" } },
      { layer: "Financial",     note: { en: "Biotech VC clusters", zh: "生物科技风投集群" } },
    ],
    figures: ["claude-shannon", "von-neumann"],
    related: ["new-york", "silicon-valley", "los-alamos"],
  },

  // ─── MODERN — COMPUTING ───
  {
    slug: "los-alamos",
    name: { en: "Los Alamos", zh: "洛斯阿拉莫斯" },
    region: { en: "New Mexico", zh: "新墨西哥" },
    era: "modern",
    years: "1943 — 1946 (Manhattan Project) · ongoing",
    yearStart: 1943, yearEnd: 2026,
    coords: { x: 20, y: 35 },
    role: {
      en: "The first compute-civilization city.",
      zh: "第一座\"计算—文明\" 城市。",
    },
    kernel: {
      en: "Los Alamos is the precise place where the relationship between a state, its science, and its weapons became total. Built from scratch in 1943 on a New Mexican mesa, run by Oppenheimer with Groves as military partner, populated by the central European physics diaspora plus the best American physicists Oppenheimer could recruit, it produced a working nuclear weapon in 27 months. The civilizational lesson — that concentrated state funding plus relocated talent plus a clear deadline can compress decades of research into months — is the operating recipe for every subsequent crash R&D program.",
      zh: "洛斯阿拉莫斯是\"国家、科学与武器三者关系彻底化\" 的精确地点。1943 年在新墨西哥的台地上从零建起，由奥本海默主持、格罗夫斯任军方搭档，人员由中欧物理散居体加上奥本海默能招到的最好美国物理学家组成，27 个月内造出了一枚可用核武。其文明级教训——\"集中的国家资金 + 重新安置的人才 + 明确的截止日，可以把数十年研究压缩到数月\"——是之后每一项紧急 R&D 项目的运行配方。",
    },
    sections: [
      {
        heading: { en: "Doctrine", zh: "纲领" },
        body: {
          en: "Compartmentalize. Hire the smartest people who can pass clearance. Run the project at deadline pressure that mirrors wartime. Treat physics, chemistry, metallurgy, engineering, and computation as a single problem rather than disciplines. Build a city where they all live next door.",
          zh: "分隔管控。雇用通得过审查的最聪明者。以模仿战时的截止日压力推进项目。把物理、化学、冶金、工程与计算当作同一个问题，而非不同学科。建一座城市，让他们都比邻而居。",
        },
      },
      {
        heading: { en: "Computation", zh: "计算" },
        body: {
          en: "Los Alamos forced the issue. Hand-cranked Marchant calculators staffed by \"human computers\" (mostly women — the wives of physicists), then IBM punch-card tabulators wired by John von Neumann's instruction, then the first electronic stored-program machine. The Monte Carlo method was invented here. ENIAC's first major real-world program was a Los Alamos hydrogen-bomb calculation in 1945. Modern scientific computing is, in lineage, a Los Alamos artifact.",
          zh: "洛斯阿拉莫斯把问题逼到了台前。手摇 Marchant 计算器由\"人形计算机\"（多为物理学家的妻子）操作，然后是 IBM 打孔卡式列表机——按冯·诺依曼的指令布线，然后是第一台电子存储程序机。蒙特卡洛方法在此发明。ENIAC 第一个重大的真实世界程序，是 1945 年洛斯阿拉莫斯的氢弹计算。现代科学计算在血缘上是洛斯阿拉莫斯的工件。",
        },
      },
      {
        heading: { en: "What it gave the world", zh: "它留给世界的" },
        body: {
          en: "The nuclear weapon, with everything that followed (deterrence, nonproliferation, MAD). The model of the national lab — Brookhaven, Argonne, Oak Ridge, Livermore, NIST, NASA Ames, JPL all descend from this. Modern scientific computing. The deep integration of state, science, and industry that the United States rode for the rest of the 20th century.",
          zh: "核武器，及由此而来的一切（威慑、核不扩散、相互保证毁灭）。\"国家实验室\" 模式——布鲁克海文、阿贡、橡树岭、利弗莫尔、NIST、NASA 艾姆斯、JPL，皆其后裔。现代科学计算。让美国驶过 20 世纪余下时间的\"国家—科学—产业\" 深度整合。",
        },
      },
    ],
    layers: [
      { layer: "Computational", note: { en: "ENIAC · Monte Carlo · von Neumann architecture seed", zh: "ENIAC · 蒙特卡洛 · 冯·诺依曼架构之种" } },
      { layer: "Military",      note: { en: "The bomb · the lab system",         zh: "原子弹 · 国家实验室体系" } },
      { layer: "Information",   note: { en: "Classified science culture",        zh: "保密科学文化" } },
    ],
    figures: ["von-neumann", "claude-shannon", "oppenheimer"],
    related: ["bell-labs", "boston", "berlin", "silicon-valley"],
  },
  {
    slug: "bell-labs",
    name: { en: "Bell Labs (Murray Hill)", zh: "贝尔实验室（默里希尔）" },
    region: { en: "New Jersey", zh: "新泽西" },
    era: "modern",
    years: "1925 — c. 1984 (peak)",
    yearStart: 1925, yearEnd: 1984,
    coords: { x: 28, y: 32 },
    role: {
      en: "The most productive research lab in human history.",
      zh: "人类史上产出最高的研究实验室。",
    },
    kernel: {
      en: "Bell Labs is the lab that proves Alexandria's model still works in industrial form. From its 1925 founding to its 1984 break-up: the transistor (1947, Shockley/Bardeen/Brattain). Information theory (Shannon, 1948). The first laser (1958). The Unix operating system and C language (Ritchie, Thompson, ~1970). CCDs (Boyle/Smith, 1969). Cosmic microwave background (Penzias/Wilson, 1964 — they discovered the Big Bang's afterglow by trying to clean their antenna). Nine Nobel Prizes. The entire substrate of the information age was, for half a century, an AT&T subsidiary in suburban New Jersey.",
      zh: "贝尔实验室证明了\"亚历山大里亚模式\" 在工业形态下仍然奏效。从 1925 年成立到 1984 年拆分：晶体管（1947，肖克利 / 巴丁 / 布拉顿）。信息论（香农，1948）。第一束激光（1958）。Unix 与 C 语言（里奇、汤普森，约 1970）。CCD（博伊尔 / 史密斯，1969）。宇宙微波背景辐射（彭齐亚斯 / 威尔逊，1964——他们是在清理天线时发现了大爆炸的余晖）。九座诺贝尔奖。整个信息时代的基底，长达半个世纪，是新泽西郊外 AT&T 的一家子公司。",
    },
    sections: [
      {
        heading: { en: "Why it worked", zh: "为何奏效" },
        body: {
          en: "A regulated telephone monopoly with guaranteed revenue, a mandate to advance the science of communication, and management discipline (Mervin Kelly, William O. Baker) that protected long-horizon research from short-horizon product pressure. The compact campus, the lunch table, the requirement that everyone publish, and the institutional patience to wait fifteen years for a payoff. Most of these conditions are now structurally impossible to recreate.",
          zh: "一家有牌照、收入有保障的电话垄断，加上\"推进通讯科学\" 的使命，加上把长视域研究保护起来、不受短视域产品压力侵蚀的管理纪律（凯利、贝克）。紧凑的园区、午餐桌、对所有人都要发表的要求，以及愿意等十五年才见回报的制度耐心。其中多数条件如今在结构上已无法再造。",
        },
      },
      {
        heading: { en: "Why it declined", zh: "为何衰落" },
        body: {
          en: "The 1984 antitrust break-up of AT&T removed the patient-capital that funded the lab. By the 1990s the research mandate had been narrowed and the talent had migrated to Silicon Valley, Microsoft Research, and university labs. The lab still exists (now Nokia Bell Labs); the institution that produced the transistor does not.",
          zh: "1984 年对 AT&T 的反垄断拆分，移除了资助实验室的耐心资本。到 1990 年代，研究使命已被收窄，人才也迁往硅谷、微软研究院与大学实验室。实验室仍存（现为诺基亚贝尔实验室）；催生晶体管的那个机构则不在了。",
        },
      },
    ],
    layers: [
      { layer: "Computational", note: { en: "Transistor · Unix · information theory", zh: "晶体管 · Unix · 信息论" } },
      { layer: "Information",   note: { en: "Shannon's foundational papers", zh: "香农的奠基论文" } },
    ],
    figures: ["claude-shannon"],
    related: ["los-alamos", "silicon-valley", "boston"],
  },
  {
    slug: "silicon-valley",
    name: { en: "Silicon Valley", zh: "硅谷" },
    region: { en: "San Francisco Bay", zh: "旧金山湾区" },
    era: "modern",
    years: "c. 1955 — present",
    yearStart: 1955, yearEnd: 2026,
    coords: { x: 14, y: 35 },
    role: {
      en: "The first venture-funded research region.",
      zh: "第一片风险投资驱动的研究区域。",
    },
    kernel: {
      en: "Silicon Valley is what happens when Bell-Labs-quality science gets unhitched from a single corporate parent and recoupled to venture capital. Shockley returns from Bell Labs to Mountain View in 1955; the \"traitorous eight\" leave him in 1957 to found Fairchild Semiconductor; the Fairchild diaspora founds Intel, AMD, National Semiconductor, KPCB, Sequoia, and roughly a hundred other companies. Add Stanford (Frederick Terman's industrial liaison), federal defense funding, and a regional culture that allows talent to recombine annually, and the most consequential industrial region of the late 20th century is up and running.",
      zh: "硅谷是\"贝尔实验室级科学\" 脱离单一公司母体、重新与风险投资耦合之后发生的事。1955 年肖克利从贝尔实验室回到山景城；1957 年\"叛逆八人组\" 离开他创立仙童半导体；仙童散居体催生了英特尔、AMD、National、KPCB、红杉，以及大约一百家其他公司。再加上斯坦福（弗雷德里克·特曼的产业联络）、联邦国防经费，以及一种允许人才每年重组的地区文化——20 世纪末最具后果的工业区域，从此运转起来。",
    },
    sections: [
      {
        heading: { en: "What it gave the world", zh: "它留给世界的" },
        body: {
          en: "The integrated circuit (1958–59, Kilby at TI and Noyce at Fairchild). The microprocessor (Intel 4004, 1971). The personal computer (Apple, 1976; the IBM PC ecosystem, 1981). The graphical user interface (Xerox PARC, 1973). The internet's commercial substrate (Cisco, Sun, Oracle). The web's commercial substrate (Netscape, Yahoo, Google). The mobile-app economy (iPhone, 2007). The cloud (AWS, the GCP, Azure-by-imitation). The frontier AI labs (OpenAI, Anthropic).",
          zh: "集成电路（1958–59，TI 的基尔比与仙童的诺伊斯）。微处理器（Intel 4004，1971）。个人电脑（苹果，1976；IBM PC 生态，1981）。图形用户界面（Xerox PARC，1973）。互联网的商业基底（思科、太阳、甲骨文）。万维网的商业基底（Netscape、雅虎、谷歌）。移动应用经济（iPhone，2007）。云（AWS、GCP、模仿而生的 Azure）。前沿 AI 实验室（OpenAI、Anthropic）。",
        },
      },
      {
        heading: { en: "Doctrine", zh: "纲领" },
        body: {
          en: "The combination of a research university (Stanford), patient federal capital (DARPA), aggressive venture capital (Sand Hill Road), tolerant law (California's prohibition on non-compete clauses), and a culture that rewards leaving the parent firm. Each of these is contingent. The fact that all five coincided in one valley for sixty years is the actual miracle.",
          zh: "研究型大学（斯坦福）+ 耐心的联邦资本（DARPA）+ 进攻型风险投资（沙山路）+ 宽容的法律（加州对竞业禁止条款的禁止）+ 一种奖赏\"离开母公司\" 的文化。这五条每一条都偶然。\"五条在同一片山谷同时存在六十年\" 才是真正的奇迹。",
        },
      },
      {
        heading: { en: "Why it persists — and what threatens it", zh: "为何持续——以及威胁因素" },
        body: {
          en: "Persistence is partly financial (deepest VC market on earth), partly cultural (continuous founder pipeline), partly demographic (talent immigration to Bay Area). Threats include compute-cost concentration around fewer labs, the 2020s migration of meaningful AI work to Seattle, Austin, New York, Shenzhen, and Beijing, and the possibility that AI agent infrastructure makes geography less determinative. Silicon Valley's next twenty years are less guaranteed than the previous twenty.",
          zh: "持续性一部分是金融的（地球上最深的 VC 市场）、一部分是文化的（持续的创始人管道）、一部分是人口的（人才向湾区的移入）。威胁包括：算力成本向更少实验室集中、2020 年代有意义的 AI 工作向西雅图、奥斯汀、纽约、深圳、北京的扩散，以及 AI 智能体基础设施可能让\"地理\" 不再具决定性。硅谷接下来的二十年，比过去二十年更没有保证。",
        },
      },
    ],
    layers: [
      { layer: "Computational", note: { en: "Integrated circuit · GPU · transformer-era compute", zh: "集成电路 · GPU · transformer 时代算力" } },
      { layer: "Financial",     note: { en: "Power-law venture capital", zh: "幂律风险投资" } },
      { layer: "Information",   note: { en: "Stanford · open-source · developer ecosystem", zh: "斯坦福 · 开源 · 开发者生态" } },
      { layer: "Ideological",   note: { en: "Founder mythology · techno-optimism", zh: "创始人神话 · 技术乐观主义" } },
    ],
    figures: ["gordon-moore", "steve-jobs", "bill-gates", "jensen-huang", "elon-musk", "sam-altman"],
    related: ["bell-labs", "seattle", "shenzhen", "beijing", "boston"],
  },
  {
    slug: "seattle",
    name: { en: "Seattle", zh: "西雅图" },
    region: { en: "Pacific Northwest", zh: "太平洋西北" },
    era: "modern",
    years: "c. 1975 — present",
    yearStart: 1975, yearEnd: 2026,
    coords: { x: 13, y: 28 },
    role: {
      en: "The platform-software capital.",
      zh: "平台软件之都。",
    },
    kernel: {
      en: "Seattle is what happens when one founder (Gates, 1975) and one extraordinary distribution decision (Microsoft, 1981, on the IBM PC) compound for forty years. Add Amazon (1994), which industrialized the commercial internet, and the cloud business (AWS, 2006) that became the substrate of the next two decades. Bellevue and Redmond are not glamorous; they are the cities that quietly run the most software-by-revenue of any region on earth.",
      zh: "西雅图是一位创始人（盖茨，1975）加上一次非凡的分发决定（微软，1981，搭载 IBM PC）持续复利四十年之后的样子。再加上工业化了商业互联网的亚马逊（1994），以及成为之后二十年基底的云业务（AWS，2006）。贝尔维尤与雷德蒙不光鲜；它们是地球上按软件收入计悄悄运行最多软件的城市。",
    },
    sections: [
      {
        heading: { en: "What it gave the world", zh: "它留给世界的" },
        body: {
          en: "MS-DOS and Windows as the default operating layer of a generation of business computing. Office. The Xbox. .NET. Azure. Amazon's logistics network. AWS as the substrate cloud. Kindle. Whole Foods's integration into Amazon. The cultural template of the founder-CEO who remains personally operational for decades (Gates, Bezos, Nadella).",
          zh: "MS-DOS 与 Windows——一代商业计算的默认操作层。Office。Xbox。.NET。Azure。亚马逊的物流网络。作为基底云的 AWS。Kindle。亚马逊对 Whole Foods 的整合。\"创始人 CEO 数十年保持亲自运营\"（盖茨、贝索斯、纳德拉）的文化模板。",
        },
      },
    ],
    layers: [
      { layer: "Computational", note: { en: "Windows · Azure · AWS",        zh: "Windows · Azure · AWS" } },
      { layer: "Financial",     note: { en: "Quiet capital concentration · low cost-of-living-for-engineers", zh: "安静的资本集中 · 工程师生活成本低" } },
    ],
    figures: ["bill-gates"],
    related: ["silicon-valley", "boston"],
  },

  // ─── PACIFIC RIM ───
  {
    slug: "tokyo",
    name: { en: "Tokyo", zh: "东京" },
    region: { en: "Kanto Plain", zh: "关东平原" },
    era: "modern",
    years: "c. 1950 — present",
    yearStart: 1950, yearEnd: 2026,
    coords: { x: 88, y: 35 },
    role: {
      en: "The postwar engineering city that almost replaced America.",
      zh: "战后那座差一点取代美国的工程之都。",
    },
    kernel: {
      en: "From 1950 to 1990 Tokyo was the engineering city that the U.S. industrial establishment worried about. Sony's transistor radio (1955), the Shinkansen (1964), Toyota's manufacturing system, the consumer electronics era (Walkman 1979, video games, the camera industry), and the 1980s bubble that briefly made Tokyo real estate more valuable than all of California — until the 1990 crash. The post-1990 \"Lost Decades\" are widely misread as failure; they are equally a story of an aging society that ran the largest non-Western technology cluster of the 20th century before slowing on schedule.",
      zh: "1950 至 1990 年间，东京是让美国工业建制忧虑的那座工程城市。索尼的晶体管收音机（1955）、新干线（1964）、丰田生产方式、消费电子时代（Walkman 1979、电子游戏、相机产业），以及让东京地产一度比全加州还贵的 1980 年代泡沫——直到 1990 年崩盘。1990 年之后的\"失去的几十年\" 常被误读为失败；它同样是一个故事——一个老龄化社会，曾经运营 20 世纪最大的非西方技术集群，按时间表减速。",
    },
    sections: [
      {
        heading: { en: "What it gave the world", zh: "它留给世界的" },
        body: {
          en: "The transistor radio and consumer electronics as a category. Toyota Production System (lean manufacturing, kanban) which reshaped global industry. The Shinkansen and modern high-speed rail. Nintendo, Sega, Sony, the entire console gaming category. The camera industry. The robotic industrial-arm market (Fanuc, Yaskawa). The aesthetic vocabulary of \"Japanese precision\" that Apple, among others, openly studied.",
          zh: "晶体管收音机以及作为品类的消费电子。重塑全球产业的丰田生产方式（精益生产、看板）。新干线与现代高速铁路。任天堂、世嘉、索尼，以及整个主机游戏品类。相机产业。工业机器人手臂市场（发那科、安川）。\"日本式精确\" 的美学词汇——苹果等公司公开研究过。",
        },
      },
      {
        heading: { en: "Why it slowed", zh: "为何减速" },
        body: {
          en: "The Plaza Accord (1985), the 1990 asset bubble's collapse, demographic aging (Japan crossed 14% over-65 in 1995; it will reach 30% by 2030), zombie banks, and an industrial structure too vertically integrated to pivot to consumer software. Korea and Taiwan captured semiconductor leadership; China captured manufacturing scale. Tokyo remained large, rich, and stable; it stopped being the city the world watched for the next thing.",
          zh: "广场协议（1985）、1990 年资产泡沫的崩塌、人口老龄化（日本 65 岁以上人口在 1995 年越过 14%，到 2030 年将达 30%）、僵尸银行，以及一种过于垂直整合、难以转向消费软件的产业结构。韩国与台湾抢下了半导体领先；中国抢下了制造规模。东京仍然庞大、富裕、稳定；但它不再是世界为\"下一件大事\" 而注视的城市。",
        },
      },
    ],
    layers: [
      { layer: "Energy",        note: { en: "Postwar industrial reconstruction", zh: "战后工业重建" } },
      { layer: "Computational", note: { en: "Industrial robotics · consumer electronics", zh: "工业机器人 · 消费电子" } },
      { layer: "Ideological",   note: { en: "Kaizen · keiretsu",        zh: "改善 · 系列企业 (keiretsu)" } },
    ],
    figures: [],
    related: ["seoul", "hsinchu", "shenzhen"],
  },
  {
    slug: "shenzhen",
    name: { en: "Shenzhen", zh: "深圳" },
    region: { en: "Pearl River Delta", zh: "珠江三角洲" },
    era: "contemporary",
    years: "1980 — present",
    yearStart: 1980, yearEnd: 2026,
    coords: { x: 81, y: 47 },
    role: {
      en: "The fastest urban civilization in history.",
      zh: "史上发展最快的城市文明。",
    },
    kernel: {
      en: "In 1980 Shenzhen was a fishing town of perhaps 30,000 people. In 2025 it is a city of 17 million producing more electronics by value than any other region on earth. Forty-five years; nothing comparable exists in the historical record. The Special Economic Zone (1980), Huaqiangbei's component market, contract manufacturing for the iPhone, Tencent, Huawei, BYD, DJI, the world's largest concentration of hardware-prototyping capacity — Shenzhen is the operational test case for whether a state can build a center on purpose.",
      zh: "1980 年的深圳是约三万人口的渔镇。2025 年的深圳是 1700 万人口的城市，产出的电子产品价值多于地球上任何其他地区。45 年；史无前例。经济特区（1980）、华强北的元器件市场、为 iPhone 代工、腾讯、华为、比亚迪、大疆，以及地球上最大的硬件打样集聚——深圳是\"国家能否有意建出一座中心\" 的运营级试验。",
    },
    sections: [
      {
        heading: { en: "Why it rose", zh: "因何而兴" },
        body: {
          en: "Deng Xiaoping's 1980 SEZ designation made the city a regulatory and tax exception. Proximity to Hong Kong supplied capital, management practice, and a working capitalist hinterland. Pearl River Delta industrial cluster effects produced supply chains that no other region could match. Add a state strategy of \"absorb the manufacturing, then move up the curve,\" and by 2020 Shenzhen owned not just hardware assembly but the engineering, design, and increasingly the IP layer of consumer electronics.",
          zh: "邓小平 1980 年划定经济特区，让该市成为监管与税务的例外。临近香港，供给资本、管理实践与一个运作中的资本主义腹地。珠江三角洲产业集群效应，造就了别处无法匹敌的供应链。再加上\"先吸纳制造、再沿曲线上行\" 的国家战略，到 2020 年，深圳已不只是硬件组装——它还拥有了消费电子的工程、设计，以及越来越多的 IP 层。",
        },
      },
      {
        heading: { en: "What it gave the world", zh: "它留给世界的" },
        body: {
          en: "WeChat (Tencent, 2011) — the first super-app, eventually copied as the template for every Asian payment-and-messaging platform. The Huawei 5G base-station ecosystem. DJI's effective monopoly on commercial drones (>70% global share for most of the 2010s). BYD's EV scale that briefly exceeded Tesla in 2024. Most of the rapid-prototyping speed that Silicon Valley hardware startups depend on. The model — replicated by Vietnam, India, Mexico — of state-policy-driven industrial cluster formation.",
          zh: "微信（腾讯，2011）——第一款\"超级应用\"，最终成为亚洲每一款支付-社交平台的模板。华为 5G 基站生态。大疆事实上的商用无人机垄断（2010 年代多半时间占全球 70% 以上份额）。比亚迪 2024 年规模一度超过特斯拉。硅谷硬件创业公司所依赖的快速打样速度，多半来自这里。\"国家政策驱动的产业集群形成\" 这一模式——已被越南、印度、墨西哥复制。",
        },
      },
      {
        heading: { en: "Open questions", zh: "开放问题" },
        body: {
          en: "The 2022–2025 chip export controls have not slowed Shenzhen's revenue but have slowed its frontier capability. Whether the city can substitute domestic chip supply (via SMIC, plus design-house ecosystem maturity) is the largest open question in industrial geography. The decoupling pressure is the largest unsolved problem the city has faced; how it plays out determines whether Shenzhen continues rising linearly or breaks the trajectory.",
          zh: "2022–2025 年的芯片出口管制并未减缓深圳的营收，但减缓了其前沿能力。该市能否以国产芯片供给（经由中芯国际，加上设计公司生态的成熟）来替代，是产业地理中最大的开放问题。脱钩压力是该市迄今面对过的最大未解难题；其走向将决定深圳是继续线性上升，还是打破其轨迹。",
        },
      },
    ],
    layers: [
      { layer: "Energy",       note: { en: "Industrial power grid · solar manufacturing base", zh: "工业电网 · 光伏制造基地" } },
      { layer: "Computational", note: { en: "Hardware prototyping · electronics IP",          zh: "硬件打样 · 电子 IP" } },
      { layer: "Financial",    note: { en: "State-directed industrial finance",               zh: "国家导向的产业金融" } },
      { layer: "Information",  note: { en: "Huaqiangbei · supply-chain knowledge graph",     zh: "华强北 · 供应链知识图谱" } },
    ],
    figures: [],
    related: ["beijing", "tokyo", "hsinchu", "silicon-valley"],
  },
  {
    slug: "beijing",
    name: { en: "Beijing", zh: "北京" },
    region: { en: "North China Plain", zh: "华北平原" },
    era: "contemporary",
    years: "c. 2000 — present",
    yearStart: 2000, yearEnd: 2026,
    coords: { x: 82, y: 35 },
    role: {
      en: "The political-AI center of the second-largest research economy on earth.",
      zh: "地球上第二大科研经济体的政治-AI 中心。",
    },
    kernel: {
      en: "Beijing is the city where Chinese AI policy, state-aligned capital, and the principal national AI labs converge. Zhongguancun's Tsinghua and Peking University corridor produces the bulk of China's top-tier ML researchers; Beihang and BAAI provide a state-research interface; ByteDance, Baidu, Meituan, Xiaomi, and most of the country's foundation-model labs (Zhipu, MiniMax, Moonshot, 01.AI, Stepfun) operate primarily here. By 2025 Beijing is, by paper count and patent volume, the largest single AI research center outside the U.S.",
      zh: "北京是中国 AI 政策、国家协调资本与主要国家级 AI 实验室的会聚之地。中关村的清华-北大走廊，产出中国大部分顶级 ML 研究员；北航与北京智源研究院提供国家-研究接口；字节、百度、美团、小米，以及国内大多数基础模型实验室（智谱、MiniMax、月之暗面、零一万物、阶跃星辰）都主要在此运营。到 2025 年，按论文与专利量计，北京是美国之外最大的单一 AI 研究中心。",
    },
    sections: [
      {
        heading: { en: "Why it rose", zh: "因何而兴" },
        body: {
          en: "Forty years of capital concentration in the political center plus the country's two best universities plus a deliberate state strategy (2017 AI Plan: dominance by 2030). The 2024 wave of indigenous foundation models — Qwen out of Hangzhou but largely Beijing-staffed at the talent level, DeepSeek out of Hangzhou, ChatGLM/Zhipu out of Tsinghua — shows the talent depth. Whether the closed-frontier-lab model survives Chinese open-weights efficiency is the central question of 2026–2028 global AI.",
          zh: "四十年来在政治中心的资本集中 + 全国最好的两所大学 + 一项审慎的国家战略（2017 AI 规划：2030 年占据主导）。2024 年本土基础模型的浪潮——总部在杭州但人才层多在北京的通义千问、杭州 DeepSeek、清华系智谱 ChatGLM——展示了人才深度。中国开放权重的效率，能否让封闭前沿实验室模式继续成立，是 2026–2028 年全球 AI 的核心问题。",
        },
      },
      {
        heading: { en: "What it is giving the world (2024–)", zh: "正在留给世界的（2024–）" },
        body: {
          en: "Open-weights frontier models at a fraction of U.S. training cost (DeepSeek R1 in early 2025). A working alternative to U.S.-stack AI infrastructure for the global south. A multi-trillion-dollar sovereign-tech demonstration: a non-Western city building frontier-AI capability against the most concentrated export-control regime since the Cold War.",
          zh: "以远低于美国训练成本生产的开放权重前沿模型（2025 年初的 DeepSeek R1）。一套面向全球南方的、可用的非美国 AI 基础设施替代方案。一项数万亿美元规模的主权技术演示：一座非西方城市，在自冷战以来最集中的出口管制体制之下，建出前沿 AI 能力。",
        },
      },
    ],
    layers: [
      { layer: "AI",          note: { en: "Tsinghua–Peking corridor · BAAI", zh: "清华—北大走廊 · 智源" } },
      { layer: "Financial",   note: { en: "State-aligned capital · sovereign funds", zh: "国家协调资本 · 主权基金" } },
      { layer: "Ideological", note: { en: "Indigenous innovation doctrine", zh: "自主创新教义" } },
    ],
    figures: [],
    related: ["shenzhen", "hsinchu", "silicon-valley"],
  },
  {
    slug: "hsinchu",
    name: { en: "Hsinchu (TSMC)", zh: "新竹（台积电）" },
    region: { en: "Taiwan", zh: "台湾" },
    era: "contemporary",
    years: "1980 — present",
    yearStart: 1980, yearEnd: 2026,
    coords: { x: 84, y: 43 },
    role: {
      en: "The most strategically important small city on earth.",
      zh: "地球上战略意义最重大的小城市。",
    },
    kernel: {
      en: "Hsinchu is the city that fabricates roughly 90% of the world's most advanced semiconductors. The Hsinchu Science Park (1980) and TSMC (founded 1987, by Morris Chang, with state co-investment) created the foundry-business model — TSMC manufactures, fabless companies (NVIDIA, AMD, Apple, Qualcomm) design. By 2025 a single firm in a single city makes the silicon every AI model trains on. The asymmetry between Hsinchu's population (~450,000) and its civilizational importance is unprecedented in the history of cities.",
      zh: "新竹是为全世界制造大约 90% 最先进半导体的城市。新竹科学园（1980）与台积电（1987 由张忠谋创立，由政府共同出资）共同造出了\"代工\" 商业模式——台积电制造，无晶圆厂公司（英伟达、AMD、苹果、高通）设计。到 2025 年，地球上每一个 AI 模型所训练用的硅片，都是一座城市里的一家公司制造的。新竹的人口（约 45 万）与其文明重要性之间的不对称，在城市史上前所未有。",
    },
    sections: [
      {
        heading: { en: "Why it matters strategically", zh: "为何战略上至关重要" },
        body: {
          en: "ASML (Veldhoven, Netherlands) ships the EUV machines. TSMC (Hsinchu) operates them at scale. NVIDIA (Santa Clara) buys the output. The compute-supply chain that powers every frontier AI lab runs through three places on earth, and Hsinchu is the most exposed of the three. The 2022 Pelosi visit, the 2024 election cycle, and the chip-export-control regime all revolve around the question of what happens to this city.",
          zh: "ASML（荷兰费尔德霍芬）发出 EUV 光刻机。台积电（新竹）大规模运行这些机器。英伟达（圣克拉拉）买下产出。供给所有前沿 AI 实验室算力的供应链，落在地球上的三个地点之上，而新竹是其中最暴露的一处。2022 年佩洛西访问、2024 年选举周期、以及芯片出口管制体制，无不围绕着一个问题——这座城市会发生什么。",
        },
      },
      {
        heading: { en: "What it gives the world", zh: "它留给世界的" },
        body: {
          en: "Every NVIDIA H100, every Apple A18, every AMD MI300, every Tesla FSD chip, every TPU. The foundry model that decoupled design from manufacturing and made the modern fabless industry possible. A demonstration of small-state industrial policy at maximum effectiveness.",
          zh: "每一颗英伟达 H100、每一颗苹果 A18、每一颗 AMD MI300、每一颗 Tesla FSD 芯片、每一颗 TPU。把设计与制造解耦、让现代无晶圆厂产业成为可能的代工模式。一项在最高效能下运作的\"小国家产业政策\" 演示。",
        },
      },
    ],
    layers: [
      { layer: "Computational", note: { en: "EUV foundry · 3nm + below", zh: "EUV 代工 · 3nm 及以下" } },
      { layer: "Military",      note: { en: "Strategic-asset status · Silicon Shield", zh: "战略资产地位 · 矽盾" } },
      { layer: "Financial",     note: { en: "State co-investment · global fabless customers", zh: "政府共同出资 · 全球无晶圆厂客户" } },
    ],
    figures: ["jensen-huang"],
    related: ["shenzhen", "tokyo", "seoul", "silicon-valley"],
  },
  {
    slug: "seoul",
    name: { en: "Seoul", zh: "首尔" },
    region: { en: "Korean peninsula", zh: "朝鲜半岛" },
    era: "contemporary",
    years: "c. 1970 — present",
    yearStart: 1970, yearEnd: 2026,
    coords: { x: 86, y: 35 },
    role: {
      en: "The memory and display capital.",
      zh: "存储与显示之都。",
    },
    kernel: {
      en: "Seoul is the city that owns memory. Samsung Semiconductor and SK Hynix together produce roughly 70% of the world's HBM (the high-bandwidth memory that frontier-AI GPUs require) and ~60% of DRAM and NAND. LG and Samsung Display dominate OLED. The Hyundai-Kia automotive concentration makes Korea the fourth-largest auto producer. None of this was inevitable in 1970, when South Korea's per-capita GDP was below Ghana's.",
      zh: "首尔是\"拥有存储\" 的城市。三星半导体与 SK 海力士合计生产全球约 70% 的 HBM（前沿 AI GPU 所需的高带宽存储），以及约 60% 的 DRAM 与 NAND。LG 与三星显示主导 OLED。现代-起亚的汽车集中让韩国成为全球第四大汽车生产国。在 1970 年——那时韩国人均 GDP 还低于加纳——这些都不是必然的。",
    },
    sections: [
      {
        heading: { en: "Why it rose", zh: "因何而兴" },
        body: {
          en: "Park Chung-hee's developmental-state industrial policy (1961–79). Forced concentration of capital into chaebol conglomerates. State coordination of technology licensing and reverse engineering. A culture of educational intensity. The strategic decision to enter DRAM in the 1980s when Japan was dominant — and to keep investing through three downturns until Japan was gone.",
          zh: "朴正熙的发展型国家产业政策（1961–79）。把资本强行集中到财阀。国家协调技术许可与逆向工程。教育强度文化。1980 年代日本主导时进入 DRAM 的战略决定——并坚持穿越三次下行周期，直到日本不在。",
        },
      },
      {
        heading: { en: "What it gives the world", zh: "它留给世界的" },
        body: {
          en: "HBM (the memory layer of every modern AI training stack). DRAM and NAND at scale. OLED displays for every premium phone, laptop, and TV. The chaebol model of intergenerational family-state-industry alignment, for better and worse. The cultural-industry export complex (Korean pop, drama, beauty) that quietly funds much of the country's soft power.",
          zh: "HBM（每一套现代 AI 训练栈的存储层）。规模化的 DRAM 与 NAND。每一台高端手机、笔电、电视上的 OLED。\"代际家族-国家-产业一致\" 的财阀模式——好坏皆有。文化产业出口综合体（韩流、韩剧、美妆）安静地资助了该国大部分软实力。",
        },
      },
    ],
    layers: [
      { layer: "Computational", note: { en: "HBM · DRAM · NAND · OLED",   zh: "HBM · DRAM · NAND · OLED" } },
      { layer: "Financial",     note: { en: "Chaebol concentration",      zh: "财阀集中" } },
      { layer: "Ideological",   note: { en: "Developmental state",        zh: "发展型国家" } },
    ],
    figures: [],
    related: ["tokyo", "hsinchu", "shenzhen"],
  },
  {
    slug: "singapore",
    name: { en: "Singapore", zh: "新加坡" },
    region: { en: "Strait of Malacca", zh: "马六甲海峡" },
    era: "contemporary",
    years: "c. 1965 — present",
    yearStart: 1965, yearEnd: 2026,
    coords: { x: 78, y: 55 },
    role: {
      en: "The neutral node of the Pacific century.",
      zh: "太平洋世纪的中立节点。",
    },
    kernel: {
      en: "Singapore is the city-state that turned itself into infrastructure. Lee Kuan Yew's government took a swampy port at the Strait of Malacca and built, deliberately, a transit, finance, manufacturing, biotech, and now AI-cloud hub. By 2025 Singapore hosts the regional headquarters of every major U.S. tech company, the Asian back-office of every major bank, the world's third-largest currency-trading market, and (in NUS and NTU) two universities consistently in the global top 30.",
      zh: "新加坡是把自己变成基础设施的城市国家。李光耀的政府接过一座位于马六甲海峡的沼泽港口，并刻意造出一座转口、金融、制造、生物科技，以及现在的 AI-云枢纽。到 2025 年，新加坡承载了每一家主要美国科技公司的区域总部、每一家主要银行的亚洲后台、全球第三大外汇交易市场，以及（新加坡国立大学与南洋理工）两所稳定位列全球前 30 的大学。",
    },
    sections: [
      {
        heading: { en: "What it is now becoming", zh: "正在变成什么" },
        body: {
          en: "The neutral cloud-and-AI hub of the U.S.-China bifurcation. Both sides operate substantial infrastructure here; neither side can credibly demand exclusion of the other. Sovereign-AI initiatives from across the region (Indonesia, Vietnam, Australia) often anchor in Singapore for diplomatic reasons. The city-state's role for the next twenty years may be the geopolitical analog of Switzerland's role in 20th-century banking.",
          zh: "美中两极分化之中的中立云-AI 枢纽。两边都在此运行可观基础设施；任何一方都无法可信地要求把另一方排除在外。区域内（印尼、越南、澳大利亚）的主权 AI 计划，常出于外交原因把锚抛在新加坡。这座城市国家在未来二十年的角色，可能是 20 世纪瑞士在银行业角色的地缘版。",
        },
      },
    ],
    layers: [
      { layer: "Financial",   note: { en: "FX hub · sovereign wealth · neutral capital", zh: "外汇枢纽 · 主权财富 · 中立资本" } },
      { layer: "AI",          note: { en: "Sovereign-AI host · cloud-region neutrality", zh: "主权 AI 托管 · 云区中立" } },
      { layer: "Ideological", note: { en: "Authoritarian-meritocratic city-state", zh: "威权-精英主义城市国家" } },
    ],
    figures: [],
    related: ["shenzhen", "tokyo", "dubai"],
  },
  {
    slug: "dubai",
    name: { en: "Dubai", zh: "迪拜" },
    region: { en: "Persian Gulf", zh: "波斯湾" },
    era: "contemporary",
    years: "c. 2000 — present",
    yearStart: 2000, yearEnd: 2026,
    coords: { x: 64, y: 44 },
    role: {
      en: "The first sovereign-AI city of the 2020s.",
      zh: "2020 年代的第一座\"主权 AI\" 城市。",
    },
    kernel: {
      en: "Dubai (and Abu Dhabi adjacent to it) is the most successful 21st-century example of a state buying its way into the front rank of technology centers. Mubadala's G42, the country's $1.5T+ sovereign capital, the 2023–25 NVIDIA H100 procurement at scale, the active courtship of OpenAI, Anthropic, and academic AI institutes — Dubai is attempting to compress 30 years of Silicon-Valley-style hub formation into a decade by writing checks. It's too early to tell whether it works, but it is now too well-funded to ignore.",
      zh: "迪拜（与紧邻的阿布扎比一起）是 21 世纪国家\"用钱买入技术中心前列\" 最成功的案例。Mubadala 旗下的 G42、该国超过 1.5 万亿美元的主权资本、2023–25 年大规模采购 NVIDIA H100、对 OpenAI、Anthropic 与学术 AI 研究院的主动接洽——迪拜正在尝试用十年时间，凭借写支票把硅谷式枢纽形成的三十年压缩完成。是否奏效尚言之过早，但其资金充足程度已不容忽视。",
    },
    sections: [
      {
        heading: { en: "The strategy", zh: "战略" },
        body: {
          en: "Sovereign-AI as foreign-policy positioning. Compute as a strategic reserve. Education partnerships (MBZUAI in Abu Dhabi) that compress the talent-import cycle. Visas designed to make permanent residence trivial for the right researchers. A regulatory environment that competes with Singapore for U.S.-China neutrality but with cheaper energy and lower tax.",
          zh: "把\"主权 AI\" 当作外交政策定位。把算力当作战略储备。教育合作（阿布扎比 MBZUAI）压缩人才进口周期。设计成让合适研究者的永久居留几乎无障碍的签证。一种与新加坡争夺\"美中中立\" 的监管环境——能源更便宜，税更低。",
        },
      },
    ],
    layers: [
      { layer: "Energy",    note: { en: "Hydrocarbon-funded compute · solar build-out", zh: "由油气资助的算力 · 光伏建设" } },
      { layer: "Financial", note: { en: "Sovereign wealth · ADIA · Mubadala",            zh: "主权财富 · ADIA · Mubadala" } },
      { layer: "AI",        note: { en: "G42 · MBZUAI · frontier-lab partnerships",      zh: "G42 · MBZUAI · 前沿实验室合作" } },
    ],
    figures: [],
    related: ["singapore", "beijing", "silicon-valley"],
  },

  // ─── FUTURE ───
  {
    slug: "compute-empire",
    name: { en: "The Compute Empire", zh: "算力帝国" },
    region: { en: "Distributed", zh: "分布式" },
    era: "future",
    years: "2030 — ?",
    yearStart: 2030, yearEnd: 2100,
    coords: { x: 50, y: 50 },
    role: {
      en: "The first center that is not a city.",
      zh: "第一个不是\"城市\" 的中心。",
    },
    kernel: {
      en: "The plausible 2035 successor to every center in this archive is not a city but a distributed infrastructure: 200,000-GPU training clusters in Phoenix, Memphis, Inner Mongolia, the Gulf, Pori, the Hebrides; the agent-economy interfaces those clusters expose; the legal and capital structures that own them. If the 21st-century pattern holds — and it might not — the \"center\" of civilization for the next several decades may be the polity that owns the most compute.",
      zh: "本档案中所有中心的合理 2035 年继承者，不是一座城市，而是一片分布式基础设施：凤凰城、孟菲斯、内蒙古、海湾、波里、赫布里底的 20 万卡 GPU 训练集群；这些集群对外暴露的智能体经济接口；持有它们的法律与资本结构。若 21 世纪的模式成立——它也可能不——接下来几十年文明的\"中心\"，可能就是\"拥有最多算力的政体\"。",
    },
    sections: [
      {
        heading: { en: "What it could look like", zh: "可能的样貌" },
        body: {
          en: "The Compute Empire is structurally different from every historical center: it is not a city, it has no commute, it has no marketplace, it has no agora. Its visible surface is regulatory and capital — which jurisdiction it incorporates in, which sovereign signed off on the next training run, which AI lab's safety case the regulator accepted. The cathedral-as-data-center essay applies: this is a center organized around producing artifacts, not around housing citizens.",
          zh: "算力帝国在结构上与每一个历史中心都不同：它不是一座城市，没有通勤，没有市场，没有阿戈拉。它的可见表面是监管与资本——它在哪个法域注册、哪一国主权批准了下一次训练、监管者接受了哪家 AI 实验室的安全论证。\"数据中心即大教堂\" 那篇文章在此适用：这是一座围绕\"生产器物\" 而非\"安置市民\" 组织起来的中心。",
        },
      },
      {
        heading: { en: "Where it might fail", zh: "可能的失败之处" },
        body: {
          en: "Concentration risk. If compute centralizes around a small number of vendors and jurisdictions, the resulting fragility is comparable to the 17th-century Dutch peat industry — one shock and the substrate collapses. Decentralized alternatives (local inference, open weights, agent-to-agent commerce) may erode the empire faster than centralized infrastructure can extend. The history of every center in this archive suggests the empire phase ends.",
          zh: "集中风险。若算力围绕少数厂商与法域集中，由此产生的脆弱性可与 17 世纪荷兰泥煤产业相比——一次冲击，基底就塌。去中心化的替代（本地推理、开放权重、智能体对智能体商务）可能比中心化基础设施的延伸更快侵蚀这一帝国。本档案中每一个中心的历史都暗示：帝国阶段会结束。",
        },
      },
    ],
    layers: [
      { layer: "Energy",        note: { en: "100 TWh+ class training clusters", zh: "10⁵ TWh 级训练集群" } },
      { layer: "Computational", note: { en: "GPU + TPU + future architectures", zh: "GPU + TPU + 未来架构" } },
      { layer: "AI",            note: { en: "Frontier models · agent economy",  zh: "前沿模型 · 智能体经济" } },
      { layer: "Ideological",   note: { en: "Sovereign-AI as legitimacy claim", zh: "主权 AI 作为合法性诉求" } },
    ],
    figures: ["jensen-huang", "sam-altman", "demis-hassabis"],
    related: ["silicon-valley", "beijing", "dubai", "mars-engineering"],
  },
  {
    slug: "mars-engineering",
    name: { en: "Mars Engineering Civilization", zh: "火星工程文明" },
    region: { en: "Off-Earth", zh: "地外" },
    era: "future",
    years: "2040 — ?",
    yearStart: 2040, yearEnd: 2100,
    coords: { x: 95, y: 5 },
    role: {
      en: "The first center beyond Earth.",
      zh: "第一个地球之外的中心。",
    },
    kernel: {
      en: "If reusable orbital launch becomes ordinary infrastructure (cost-per-kg under $1,000 sustained), and if there is a sustained political appetite for off-world programs, a permanently inhabited Martian engineering settlement is the most natural next center in this archive's lineage. It would not look like an existing city. Closer to: Antarctic stations × a 19th-century railway town × Los Alamos × a research university. The civilizational question is whether such a place develops its own intellectual culture or remains a logistical extension of Earth.",
      zh: "若可复用入轨成为寻常基础设施（每千克成本稳定低于 1000 美元），且对地外项目有持续的政治胃口，那么一处永久有人居住的火星工程聚落，是本档案谱系中最自然的下一个中心。它不会像现存任何城市。更接近：南极站 × 19 世纪铁路镇 × 洛斯阿拉莫斯 × 研究型大学。文明级的问题是：这样的地方会发展出自身的智识文化，还是仍然只是地球的物流延伸。",
    },
    sections: [
      {
        heading: { en: "Why it would matter", zh: "为何重要" },
        body: {
          en: "Distance creates institutional autonomy. A 4-to-24-minute light-lag between Earth and Mars makes real-time control impossible; whatever lives on the surface develops its own administrative reflexes. Historically, this is the condition under which provincial centers (Alexandria from Macedon, Boston from London) eventually become metropolitan centers in their own right. Mars Engineering would be the first center for which the parent civilization is on a different planet.",
          zh: "距离造成制度自主。地球与火星之间 4 至 24 分钟的光延迟使实时控制不可能；任何在火星表面生活的东西，都会发展出自己的行政反射。在历史上，这正是地方中心（从马其顿独立出来的亚历山大里亚、从伦敦独立出来的波士顿）最终成为各自大都市中心的条件。火星工程将是第一个\"母文明在另一颗行星上\" 的中心。",
        },
      },
    ],
    layers: [
      { layer: "Energy",       note: { en: "Nuclear + solar arrays · in-situ resource utilization", zh: "核 + 光伏阵列 · 就地资源利用 (ISRU)" } },
      { layer: "Computational", note: { en: "Edge AI · light-lag-tolerant autonomy",                 zh: "边缘 AI · 抗光延迟自主" } },
      { layer: "Ideological",  note: { en: "Frontier mythology · planetary sovereignty",            zh: "前沿神话 · 行星主权" } },
    ],
    figures: ["elon-musk"],
    related: ["silicon-valley", "compute-empire"],
  },
];

export const CITY_BY_SLUG: Record<string, CityNode> = Object.fromEntries(
  CITIES.map((c) => [c.slug, c])
);
