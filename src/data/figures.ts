import type { FigureNode } from "@/lib/types";

export const FIGURES: FigureNode[] = [
  {
    slug: "aristotle",
    name: "Aristotle",
    nameZh: "亚里士多德",
    born: "384–322 BCE",
    city: "athens",
    field: { en: "Philosophy · Natural science · Logic", zh: "哲学 · 自然科学 · 逻辑" },
    kernel: {
      en: "Aristotle is the figure who systematizes Greek thought into a curriculum. The Lyceum's lectures cover physics, biology, ethics, politics, rhetoric, and the formal logic that becomes the operating syntax of Western reasoning for two thousand years. He is also the tutor of Alexander the Great, whose imperial expansion will fund the Library of Alexandria — the institution that preserves much of his work for posterity.",
      zh: "亚里士多德把希腊思想系统化为一门课程。吕克昂的讲课覆盖物理、生物、伦理、政治、修辞，以及在之后两千年里成为西方推理\"运行语法\" 的形式逻辑。他同时是亚历山大大帝的导师——亚历山大的帝国扩张，将资助亚历山大里亚图书馆，而那座机构将为后世保留他大部分的著作。",
    },
    contribution: {
      en: "Formal logic (syllogism), the principle of non-contradiction, the empirical method in zoology, four-cause analysis (material/formal/efficient/final), the Politics's classification of regimes. The corpus runs to roughly a million words and frames every subsequent Western philosophical tradition either by extending it or rebelling against it.",
      zh: "形式逻辑（三段论）、矛盾律、动物学中的经验方法、四因分析（质料 / 形式 / 动力 / 目的）、《政治学》中的政体分类。其文集约一百万字，构成此后每一种西方哲学传统的框架——要么延伸它、要么反叛它。",
    },
    lineage: {
      en: "Mentored by Plato (Plato by Socrates). Tutored Alexander. His texts re-emerge in medieval Europe through Arabic translations made in Baghdad and re-Latinized in Toledo and Bologna in the 12th–13th centuries. Aquinas reconciles him with Christianity. Galileo argues against him; Newton, in part, replaces him.",
      zh: "师从柏拉图（柏拉图师从苏格拉底）。曾任亚历山大的导师。其文本经由巴格达的阿拉伯文翻译、在 12–13 世纪的托莱多与博洛尼亚再被译回拉丁文，在中世纪欧洲重现。阿奎那让他与基督教调和。伽利略与他辩论；牛顿在某种程度上取代他。",
    },
    significance: {
      en: "The single figure whose vocabulary the West argues with for the longest time. Most undergraduate philosophy is still organized around \"things Aristotle said and things people said in response.\"",
      zh: "西方用最长时间与之争辩其词汇的那位唯一人物。多数本科哲学课程，仍按\"亚里士多德说过什么，以及别人针对它说过什么\" 来组织。",
    },
    cities: ["athens", "alexandria"],
    related: ["euclid", "archimedes"],
  },
  {
    slug: "euclid",
    name: "Euclid",
    nameZh: "欧几里得",
    born: "fl. c. 300 BCE",
    city: "alexandria",
    field: { en: "Geometry · Mathematical method", zh: "几何 · 数学方法" },
    kernel: {
      en: "Euclid wrote the Elements at Alexandria — thirteen books that organize Greek geometry as a deductive system flowing from five postulates. It is the single most successful textbook ever produced; it remains a working pedagogy for two millennia and is the formal model for Newton's Principia and Spinoza's Ethics, both of which are structured \"more geometrico\" (in the geometrical manner).",
      zh: "欧几里得在亚历山大里亚写就《几何原本》——十三卷把希腊几何组织为一套从五条公设出发的演绎系统。它是史上最成功的教科书；作为可用教学法持续两千年，并成为牛顿《自然哲学的数学原理》与斯宾诺莎《伦理学》的形式范本——这两部都以\"几何式 (more geometrico)\" 结构写成。",
    },
    contribution: {
      en: "The axiomatic method as it is still taught. The Pythagorean theorem in its rigorous form. Proofs of irrationality. The infinity of primes. Algorithmic computation (the Euclidean algorithm). The very notion that mathematics consists of theorems derived from clearly stated premises.",
      zh: "至今仍按其方式教授的公理化方法。严格形式的勾股定理。无理性的证明。素数的无穷。算法计算（欧几里得算法）。\"数学由从明确前提演绎而来的定理构成\" 这一观念本身。",
    },
    lineage: {
      en: "The Elements travels: Greek → Arabic (Baghdad, 9th century) → Latin (Toledo, 12th century) → printed editions all across Europe from 1482 onwards. Newton studied it; so did Spinoza; so did Lincoln (who taught himself by reading it). Modern computer-assisted proof systems still cite it as the canonical first axiom system.",
      zh: "《几何原本》上路：希腊文 → 阿拉伯文（巴格达，9 世纪）→ 拉丁文（托莱多，12 世纪）→ 1482 年起在欧洲各地印刷出版。牛顿读它，斯宾诺莎读它，林肯（自学时通过它训练自己）也读它。现代计算机辅助证明系统仍以它为首条公理系统的范本。",
    },
    significance: {
      en: "The format Euclid invented — definition, postulate, theorem, proof — is so successful that we forget it was invented. It is the single most exported intellectual artifact of antiquity.",
      zh: "欧几里得发明的格式——定义、公设、定理、证明——成功到我们忘了它是被发明的。它是古代输出最多的单一智识工件。",
    },
    cities: ["alexandria"],
    related: ["aristotle", "archimedes", "newton"],
  },
  {
    slug: "archimedes",
    name: "Archimedes",
    nameZh: "阿基米德",
    born: "c. 287–212 BCE",
    city: "alexandria",
    field: { en: "Mathematics · Mechanics · Engineering", zh: "数学 · 力学 · 工程" },
    kernel: {
      en: "Archimedes is antiquity's only figure who combines first-rate mathematician, first-rate physicist, and first-rate engineer in one person. The law of the lever, the calculation of π to within a hair, the hydrostatic principle that bears his name, the Archimedean screw still in use today — and a death at Roman hands in besieged Syracuse that became a permanent parable about war and learning.",
      zh: "阿基米德是古代唯一一位一身兼顶级数学家、顶级物理学家与顶级工程师的人。杠杆原理、把 π 计算到极接近真值、以他命名的流体静力学原理、至今仍在使用的阿基米德螺旋——以及在被围攻的叙拉古死于罗马士兵之手——这一死亡，成为关于\"战争与学问\" 的永久寓言。",
    },
    contribution: {
      en: "Method of exhaustion (a forerunner of integral calculus, 1,900 years before Newton). The Method, a long-lost text recovered from a 13th-century palimpsest in 1906, shows Archimedes using mechanical reasoning to anticipate integration. The siege engines, mirror-arrays (probably mythologized), and screw pumps that engineered ancient warfare and irrigation.",
      zh: "穷竭法（积分的先驱，比牛顿早 1900 年）。1906 年从一份 13 世纪重写本中重现的《方法》一书显示，阿基米德用机械推理预演了积分。攻城器械、镜阵（多半已被神话化）以及把古代战争与灌溉工程化的螺旋抽水机。",
    },
    lineage: {
      en: "Studied at Alexandria, returned to Syracuse, corresponded with Eratosthenes. His texts travel west via Roman compilers, then to Arabic mathematicians, then back to Renaissance Italy where they decisively influence Galileo's mechanics.",
      zh: "在亚历山大里亚求学，回到叙拉古，与埃拉托色尼通信。其文本西传至罗马汇编者、再到阿拉伯数学家、再回到文艺复兴意大利——在那里决定性地影响伽利略的力学。",
    },
    significance: {
      en: "The figure to whom Newton was implicitly compared by every European mathematician until calculus rendered the comparison moot. Even now, what Archimedes was trying to do in The Method reads as modern.",
      zh: "在微积分让此类比较失去意义之前，欧洲每一位数学家都隐含地把牛顿与他相比较。即便现在，《方法》里阿基米德所试图做的事，读起来仍然是现代的。",
    },
    cities: ["alexandria"],
    related: ["euclid", "newton"],
  },
  {
    slug: "leonardo",
    name: "Leonardo da Vinci",
    nameZh: "列奥纳多·达·芬奇",
    born: "1452–1519",
    city: "florence",
    field: { en: "Painting · Anatomy · Engineering", zh: "绘画 · 解剖 · 工程" },
    kernel: {
      en: "Leonardo is the type-specimen of the Renaissance polymath. Apprenticed at Verrocchio's workshop in Florence — a vertically integrated atelier where painting, sculpture, anatomy, and engineering were taught as one subject — he leaves behind around 7,000 pages of notebooks containing flying machines, anatomical drawings ahead of their time by 300 years, hydraulic engineering proposals, and the Mona Lisa.",
      zh: "达·芬奇是文艺复兴博学者的标本。在佛罗伦萨委罗基奥的工坊学艺——一座垂直整合的画坊，绘画、雕塑、解剖与工程被当作同一学科教授——他留下约七千页笔记，内含飞行器、领先时代 300 年的解剖图、水利工程方案，以及《蒙娜丽莎》。",
    },
    contribution: {
      en: "Painting (a small finished corpus, but every one a candidate masterpiece). Anatomical drawing more accurate than anything else produced until the 19th century. Engineering studies of fluid flow, wave motion, gear design, and flight. The first systematic combination of geometric precision and observational naturalism.",
      zh: "绘画（已完成的作品不多，但每一件都堪称杰作候选）。比 19 世纪之前所有任何作品都更精确的解剖图。流体流动、波动、齿轮设计与飞行的工程研究。\"几何精度与观察自然主义\" 的第一次系统结合。",
    },
    lineage: {
      en: "Verrocchio in Florence; brief stints in Milan (Ludovico Sforza), Rome, then France under François I where he died at Amboise. His notebooks scattered after his death and were not assembled in their current form until the 19th century, which is part of why his engineering ideas largely did not propagate — they were rediscovered after they had been independently re-invented.",
      zh: "佛罗伦萨的委罗基奥；先后短暂效力于米兰（卢多维科·斯福尔扎）、罗马，最后是法国——在弗朗索瓦一世的支持下殁于昂布瓦兹。其笔记在他身后散佚，直到 19 世纪才以现有形式被汇聚起来——这部分解释了为何他的工程思想多半未能传播：被重新发现时，它们已经被独立地重新发明出来了。",
    },
    significance: {
      en: "The cultural archetype of the universal genius. Whether or not the actual historical Leonardo deserves that status, the archetype he installed structures every subsequent claim that one person can hold all the technologies of an age in their head.",
      zh: "\"通才天才\" 的文化原型。无论历史上的真实达·芬奇是否当得起这一地位，他所安装的这一原型，构造了之后每一项\"一个人能把一个时代所有技术装进自己脑袋里\" 的主张。",
    },
    cities: ["florence"],
    related: ["galileo", "newton"],
  },
  {
    slug: "galileo",
    name: "Galileo Galilei",
    nameZh: "伽利略",
    born: "1564–1642",
    city: "florence",
    field: { en: "Physics · Astronomy · Mechanics", zh: "物理 · 天文 · 力学" },
    kernel: {
      en: "Galileo is the figure who turns Italian instrument-making into experimental physics. He builds his own telescope (improving on Dutch designs), discovers Jupiter's moons in 1610 — a direct empirical refutation of the Aristotelian geocentric model — formulates the law of free fall, the principle of relativity in mechanics, and writes Two New Sciences (1638), the founding text of modern physics. Patronage from the Medici and condemnation by the Inquisition (1633) make him the archetype of the scientist confronting institutional power.",
      zh: "伽利略把意大利的仪器制造转化为实验物理。他自己造望远镜（在荷兰设计的基础上改良），1610 年发现木星卫星——直接经验地反驳了亚里士多德的地心模型——并表述自由落体定律、力学中的相对性原理，写下现代物理奠基文本《关于两门新科学的对话》（1638）。来自美第奇的赞助与宗教裁判所的定罪（1633），让他成为\"科学家与制度权力对抗\" 的原型。",
    },
    contribution: {
      en: "The first systematic use of mathematics to describe terrestrial motion. The law of falling bodies. The discovery of Jupiter's moons, the phases of Venus, sunspots, and lunar craters. The mathematical principle of relativity that Newton extends and Einstein generalizes. The very methodology of \"do the experiment first.\"",
      zh: "首次系统地用数学描述地面运动。落体定律。木星卫星、金星相位、太阳黑子、月坑的发现。被牛顿延伸、爱因斯坦推广的数学相对性原理。\"先做实验\" 这一方法论本身。",
    },
    lineage: {
      en: "Studied at Pisa; appointed by the Medici to Florence; corresponded with Kepler. His mechanics is the direct precondition for Newton: when Newton says he stands on the shoulders of giants, Galileo is the first giant on the list.",
      zh: "在比萨学习；被美第奇家族延揽至佛罗伦萨；与开普勒通信。他的力学是牛顿的直接前提：牛顿说自己站在巨人肩上时，伽利略是名单上的第一位巨人。",
    },
    significance: {
      en: "The figure in whom the church-vs-science conflict first becomes legible to modernity. Also the figure whose specific results most directly produced Newton.",
      zh: "在他身上，教会与科学的冲突第一次以现代可读的形式出现。也是其具体成果最直接催生牛顿的那位人物。",
    },
    cities: ["florence"],
    related: ["leonardo", "newton"],
  },
  {
    slug: "newton",
    name: "Isaac Newton",
    nameZh: "牛顿",
    born: "1642–1727",
    city: "london",
    field: { en: "Physics · Mathematics · Alchemy · Mint Master", zh: "物理 · 数学 · 炼金术 · 铸币厂主" },
    kernel: {
      en: "Newton is the singular figure of the scientific revolution. Calculus (independently with Leibniz). The Principia Mathematica (1687) deriving Kepler's laws from a single inverse-square gravitational principle. Optics. The reflecting telescope. Forty years of alchemy and chronology that he took at least as seriously as the physics. President of the Royal Society from 1703; Master of the Mint from 1699; the only scientific figure in this archive who was also responsible for the monetary policy of an emerging empire.",
      zh: "牛顿是科学革命的奇点人物。微积分（与莱布尼茨独立创立）。从单一平方反比引力原理推出开普勒定律的《自然哲学的数学原理》（1687）。光学。反射式望远镜。四十年的炼金术与年代学——他至少与物理同等认真地对待之。1703 年起任皇家学会会长；1699 年起任铸币厂主——是本档案中唯一一位同时为一个崛起中的帝国担当货币政策之人的科学人物。",
    },
    contribution: {
      en: "Universal gravitation; the laws of motion; the calculus that makes them tractable; the reflecting telescope; the white-light spectral decomposition; the mathematics underlying classical mechanics for the next two centuries.",
      zh: "万有引力；运动定律；让这些定律可解的微积分；反射式望远镜；白光光谱分解；之后两个世纪经典力学背后的数学。",
    },
    lineage: {
      en: "Trinity College Cambridge; influenced by Galileo and Descartes; corresponded antagonistically with Leibniz and Hooke. His students and successors (Halley, Brook Taylor, Maclaurin, the French rationalists who translated him via Émilie du Châtelet) shape the entire 18th century. Modern physics begins by accepting Newton, ends by replacing him.",
      zh: "剑桥三一学院；受伽利略与笛卡尔影响；与莱布尼茨、胡克展开敌对通信。其学生与继承者（哈雷、布鲁克·泰勒、麦克劳林、经由埃米莉·杜·夏特莱翻译的法国理性主义者）塑造了整个 18 世纪。现代物理始于接受牛顿，终于取代牛顿。",
    },
    significance: {
      en: "The civilizational figure of mathematized natural law. The compound of Newton's authority, Bank of England finance, and Royal Navy reach is, structurally, the operating system that powered the British 18th century.",
      zh: "\"自然规律可数学化\" 的文明级人物。牛顿的权威、英格兰银行的金融与皇家海军的覆盖，三者合成的复合体在结构上就是驱动 18 世纪英国的操作系统。",
    },
    cities: ["london"],
    related: ["euclid", "archimedes", "galileo", "faraday"],
  },
  {
    slug: "adam-smith",
    name: "Adam Smith",
    nameZh: "亚当·斯密",
    born: "1723–1790",
    city: "london",
    field: { en: "Moral philosophy · Political economy", zh: "道德哲学 · 政治经济学" },
    kernel: {
      en: "Smith's The Theory of Moral Sentiments (1759) and The Wealth of Nations (1776) bracket the philosophical and the economic projects that, taken together, found modern social science. The pin-factory passage in Wealth — division of labor as the engine of productivity — is the single most-cited paragraph in 250 years of economic writing.",
      zh: "斯密的《道德情操论》（1759）与《国富论》（1776）合起来括起了现代社会科学的哲学与经济双重计划。《国富论》中关于制针工厂的那一段——把分工视作生产力的引擎——是 250 年经济学写作中被引用最多的单一段落。",
    },
    contribution: {
      en: "Division of labor; the \"invisible hand\" (mentioned three times in his corpus, expanded into civilizational doctrine by his successors); the theory of moral sentiments as the empirical foundation of ethics; the systematic critique of mercantilism that underwrites the 19th-century free-trade order.",
      zh: "分工；\"看不见的手\"（在其文集中仅出现三次，由其后继者扩展为文明级教义）；把道德情感论作为伦理学经验基础的理论；对重商主义的系统批判——为 19 世纪自由贸易秩序背书。",
    },
    lineage: {
      en: "Edinburgh and Glasgow; close intellectual partnership with David Hume; influenced French Physiocrats via his time in Paris (1764–66). His successors are Ricardo, Mill, Marx (who reads Smith very carefully), Marshall, Keynes — the whole of subsequent political economy is a series of footnotes.",
      zh: "爱丁堡与格拉斯哥；与休谟有紧密的智识合作；在巴黎的两年（1764–66）经由其与法国重农学派的接触留下影响。其继承者有李嘉图、密尔、马克思（极仔细地阅读斯密）、马歇尔、凯恩斯——之后整部政治经济学只是一连串脚注。",
    },
    significance: {
      en: "The figure in whom economic reasoning crosses the threshold from policy advice into a self-conscious discipline. Smith is what makes \"the market\" thinkable as a system rather than a metaphor.",
      zh: "经济推理从\"政策建议\" 越过门槛、变成自觉学科的那位人物。斯密让\"市场\" 不再是隐喻，而是一个可被思考的系统。",
    },
    cities: ["london"],
    related: ["newton"],
  },
  {
    slug: "faraday",
    name: "Michael Faraday",
    nameZh: "法拉第",
    born: "1791–1867",
    city: "london",
    field: { en: "Electricity · Magnetism · Chemistry", zh: "电学 · 磁学 · 化学" },
    kernel: {
      en: "Faraday is the experimentalist who built modern electromagnetism without any university mathematics. Apprenticed as a bookbinder, hired by Humphry Davy as a lab assistant, he discovers electromagnetic induction (1831), magneto-optical rotation, the field concept (later mathematized by Maxwell), and benzene. By the time he dies, his discoveries underlie the electrical industry that will rebuild the world.",
      zh: "法拉第是\"未受大学数学训练却建立了现代电磁学\" 的实验家。装订工出身，由汉弗里·戴维招为实验室助手，他发现电磁感应（1831）、磁光旋转、\"场\" 概念（之后由麦克斯韦数学化），还有苯。他死时，他的发现支撑起将重塑世界的电气工业。",
    },
    contribution: {
      en: "Electromagnetic induction → every electric generator and motor in existence. The field as a concept rather than as a calculational device. Faraday's law. The first electric motor (1821). Chemistry contributions including benzene's discovery and electrochemistry's quantitative foundation (Faraday's laws of electrolysis).",
      zh: "电磁感应 → 史上每一台发电机与电动机。\"场\" 作为概念、而非仅作为计算工具。法拉第定律。第一台电动机（1821）。化学贡献——包括苯的发现，以及电化学的定量基础（法拉第电解定律）。",
    },
    lineage: {
      en: "Royal Institution under Davy; Maxwell mathematizes his field concept (1865). Tesla and Edison build industries on his discoveries; the entire 1880s–1930s electrification of the world is, technically, Faraday's lineage.",
      zh: "在戴维门下的英国皇家学会；麦克斯韦把他的场概念数学化（1865）。特斯拉与爱迪生在他的发现之上建立产业；1880–1930 年代世界的电气化，在技术上是法拉第的谱系。",
    },
    significance: {
      en: "The single most influential experimentalist of the 19th century. The fact that he did this without mathematical training has shaped the self-image of every working scientist who is suspicious of theory.",
      zh: "19 世纪影响最大的实验家。他在没有数学训练的情况下做到这些这一事实，塑造了之后每一位\"对纯理论持怀疑态度\" 的工作中科学家的自我形象。",
    },
    cities: ["london", "paris"],
    related: ["newton"],
  },
  {
    slug: "turing",
    name: "Alan Turing",
    nameZh: "图灵",
    born: "1912–1954",
    city: "london",
    field: { en: "Logic · Computation · Cryptography", zh: "逻辑 · 计算 · 密码学" },
    kernel: {
      en: "Turing is the figure who turns mathematical logic into the substrate of an industrial civilization. \"On Computable Numbers\" (1936) defines the universal Turing machine. The Bletchley Park work (1939–45) breaks Enigma and shortens World War II by, per a common estimate, two to four years and millions of deaths. The 1950 \"Computing Machinery and Intelligence\" paper poses the question still being argued in every AI lab in 2026.",
      zh: "图灵把数理逻辑变成了一个工业文明的基底。《论可计算数》（1936）定义了通用图灵机。布莱切利园的工作（1939–45）破解了 Enigma，并按通行估计把二战缩短了二到四年，挽回了数百万条生命。1950 年《计算机器与智能》一文，提出了 2026 年每一个 AI 实验室仍在争论的问题。",
    },
    contribution: {
      en: "The universal computing machine — the abstract framework that every modern processor instantiates. The decision-problem proof (1936) that bounds what computation can do. The Bombe (the electromechanical Enigma-breaker). The Turing Test. The foundational paper of theoretical computer science.",
      zh: "通用计算机——每一台现代处理器所实例化的抽象框架。1936 年的判定问题证明，限定了计算能做什么。Bombe（破解 Enigma 的机电装置）。图灵测试。理论计算机科学的奠基论文。",
    },
    lineage: {
      en: "Cambridge under Hardy; Princeton under Church; Bletchley Park under Bletchley. Influenced by Gödel's incompleteness. Influences von Neumann directly (von Neumann's 1945 EDVAC report explicitly cites Turing's universal-machine construction).",
      zh: "在剑桥师从哈代；在普林斯顿师从邱奇；在布莱切利园隶属布莱切利。受哥德尔不完备性的影响。直接影响了冯·诺依曼（冯·诺依曼 1945 年 EDVAC 报告明确引用图灵的通用机构造）。",
    },
    significance: {
      en: "The civilizational figure of computation. His prosecution and chemical castration for homosexuality (1952) and probable suicide (1954) became, half a century later, the moral test case the British government failed and then formally apologized for.",
      zh: "计算的文明级人物。1952 年因同性恋而被起诉并接受化学阉割、1954 年大概率自杀——半个世纪后，这成了英国政府未能通过、并最终正式道歉的那道道德试题。",
    },
    cities: ["london"],
    related: ["von-neumann", "claude-shannon"],
  },
  {
    slug: "von-neumann",
    name: "John von Neumann",
    nameZh: "冯·诺依曼",
    born: "1903–1957",
    city: "los-alamos",
    field: { en: "Mathematics · Physics · Computing · Game theory", zh: "数学 · 物理 · 计算 · 博弈论" },
    kernel: {
      en: "Von Neumann is the figure who, between 1925 and 1955, contributed first-rate work to seven distinct disciplines: pure mathematics (functional analysis, operator theory, set theory), quantum mechanics (the Hilbert-space formulation), game theory, computer architecture (the stored-program design that bears his name), nuclear weapons, weather modeling, and the theory of self-replicating automata. He is the supplier of the operational architecture of modern computing.",
      zh: "冯·诺依曼是 1925–1955 年间在七个截然不同学科都做出顶级工作的那位：纯数学（泛函分析、算子理论、集合论）、量子力学（希尔伯特空间表述）、博弈论、计算机体系结构（以他命名的存储程序设计）、核武器、天气模拟、自复制自动机理论。他是现代计算\"运行架构\" 的供应者。",
    },
    contribution: {
      en: "Stored-program architecture (the 1945 EDVAC draft, the basis of essentially every general-purpose computer since). Operator-theoretic foundation of quantum mechanics. The 1944 Theory of Games with Morgenstern. The Manhattan Project implosion-lens design. Cellular automata. The mean-value theorem in functional analysis that bears his name.",
      zh: "存储程序架构（1945 年 EDVAC 草稿——之后几乎每一台通用计算机的基础）。量子力学的算子论基础。1944 年与摩根斯坦合著的《博弈论》。曼哈顿计划的内爆透镜设计。元胞自动机。以他命名的泛函分析中值定理。",
    },
    lineage: {
      en: "Budapest's Lutheran Gymnasium (Eugene Wigner and Edward Teller as classmates), Berlin and Göttingen for his mathematics training, Princeton's Institute for Advanced Study from 1933. The Manhattan Project mathematics group reports through him. Most of the computing tradition runs through his 1945 architecture.",
      zh: "布达佩斯路德高级中学（同学包括维格纳与爱德华·泰勒）；在柏林与哥廷根接受数学训练；1933 年起在普林斯顿高等研究院。曼哈顿计划的数学组经他汇报。大部分计算传统经其 1945 年架构而流传。",
    },
    significance: {
      en: "If there is one figure whose intellectual output explains the postwar U.S. technical supremacy, it is von Neumann. Modern computing, the bomb, and game theory are his three foundational contributions; any one would be sufficient.",
      zh: "如果有一位人物，其智识产出能解释战后美国的技术霸权，那就是冯·诺依曼。现代计算、原子弹与博弈论是他三项奠基贡献；任何一项都已足够。",
    },
    cities: ["los-alamos", "new-york", "boston", "berlin"],
    related: ["turing", "claude-shannon", "oppenheimer"],
  },
  {
    slug: "claude-shannon",
    name: "Claude Shannon",
    nameZh: "克劳德·香农",
    born: "1916–2001",
    city: "bell-labs",
    field: { en: "Information theory · Cryptography", zh: "信息论 · 密码学" },
    kernel: {
      en: "Shannon is the figure who founded information theory in a single 1948 paper at Bell Labs — \"A Mathematical Theory of Communication.\" Every subsequent digital technology, from compact discs to the internet to wireless to deep learning, rests on his definition of the bit and his quantification of channel capacity. The paper has no antecedents; it has only descendants.",
      zh: "香农是 1948 年在贝尔实验室以一篇论文奠定信息论的人——《通讯的数学理论》。之后每一项数字技术——从光盘到互联网、从无线通讯到深度学习——都依赖他对\"比特\" 的定义与对信道容量的量化。这篇论文没有前身；它只有后裔。",
    },
    contribution: {
      en: "The bit as the unit of information. Channel capacity (Shannon-Hartley theorem). The mathematical theory of secrecy systems (1949, the founding paper of modern cryptography). The Boolean-algebra-as-circuit-design move (his 1937 master's thesis, the substrate of all digital logic). Information theory itself.",
      zh: "作为信息单位的比特。信道容量（香农—哈特利定理）。保密系统的数学理论（1949，现代密码学的奠基论文）。把布尔代数当作电路设计的动作（他 1937 年的硕士论文，是所有数字逻辑的基底）。信息论本身。",
    },
    lineage: {
      en: "MIT undergraduate, MIT master's thesis, Bell Labs from 1941. The most consequential master's thesis in any field, ever; the 1948 paper is the most consequential single technical paper of the 20th century.",
      zh: "麻省理工本科、麻省理工硕士论文、1941 年起在贝尔实验室。或许是任何领域、任何时期最重要的硕士论文；1948 年那篇论文，是 20 世纪最重要的单篇技术论文。",
    },
    significance: {
      en: "Without Shannon, no digital civilization. The fact that he is much less famous than physicists of comparable importance says more about who gets to be famous than about what he did.",
      zh: "没有香农，就没有数字文明。他远没有同等重要性的物理学家有名——这件事说的更多是\"谁配出名\"，而不是\"他做了什么\"。",
    },
    cities: ["bell-labs", "boston"],
    related: ["turing", "von-neumann"],
  },
  {
    slug: "oppenheimer",
    name: "J. Robert Oppenheimer",
    nameZh: "奥本海默",
    born: "1904–1967",
    city: "los-alamos",
    field: { en: "Physics · Scientific administration", zh: "物理 · 科学管理" },
    kernel: {
      en: "Oppenheimer is not the greatest physicist of his generation; he is the figure who, by improbable temperamental fit, can manage a collection of greater physicists. The 27-month run of Los Alamos under his direction is the most successful crash R&D program in history. His subsequent 1954 security-clearance revocation is the United States' clearest signal that its own technical class can be disciplined by political authority.",
      zh: "奥本海默不是他那一代最伟大的物理学家；他是\"以一种不大可能的气质契合，能管理比自己更伟大的物理学家们\" 的那位人物。1943–1946 年间他领导的洛斯阿拉莫斯，是史上最成功的紧急 R&D 项目。1954 年他被吊销安全许可，是美国向其本国技术阶层发出的最清晰信号：你们可以被政治权威约束。",
    },
    contribution: {
      en: "Operational management of the Manhattan Project at Los Alamos. The institutional template that became Argonne, Oak Ridge, Brookhaven, Livermore. His postwar role chairing the General Advisory Committee of the AEC. The Bhagavad Gita reference (\"Now I am become Death\") that gives the era its literary moment.",
      zh: "在洛斯阿拉莫斯对曼哈顿计划的运营管理。之后成为阿贡、橡树岭、布鲁克海文、利弗莫尔的制度模板。战后任原子能委员会一般顾问委员会主席。\"我现在成了死神\"——他对《薄伽梵歌》的引用，给这一时代留下其文学时刻。",
    },
    lineage: {
      en: "Harvard, Cambridge (briefly, unhappily, with Rutherford), Göttingen with Born. Returned to Berkeley as the de facto leader of American theoretical physics in the 1930s. Recruited by Groves for Los Alamos. The 1954 hearing strips his clearance; the 2022 declassification confirms the hearing was politically motivated.",
      zh: "哈佛、剑桥（短暂、不愉快地师从卢瑟福）、哥廷根师从玻恩。回到伯克利，1930 年代成为美国理论物理事实上的领袖。被格罗夫斯招募至洛斯阿拉莫斯。1954 年听证会剥夺其安全许可；2022 年的解密确认该听证有政治动机。",
    },
    significance: {
      en: "The civilizational figure of the modern scientist-administrator. His career arc is the founding narrative of every research-policy debate since.",
      zh: "\"现代科学家-行政官\" 的文明级人物。他的生涯弧线，是此后每一场研究政策辩论的奠基叙事。",
    },
    cities: ["los-alamos", "berlin"],
    related: ["von-neumann", "claude-shannon"],
  },
  {
    slug: "gordon-moore",
    name: "Gordon Moore",
    nameZh: "戈登·摩尔",
    born: "1929–2023",
    city: "silicon-valley",
    field: { en: "Semiconductor industry · Empirical forecasting", zh: "半导体产业 · 经验性预测" },
    kernel: {
      en: "Moore is the chemist who, in a 1965 Electronics magazine essay, observed that transistor density on integrated circuits had been doubling every two years and would continue to do so. The empirical regularity he named — Moore's Law — became the planning constant of the global electronics industry for 50 years. He also co-founded Intel (1968), which executed that planning constant for most of those 50 years.",
      zh: "摩尔是这样一位化学家：1965 年在《电子学》杂志的一篇文章中观察到，集成电路上的晶体管密度每两年翻一番，并将持续下去。他命名的这一经验规律——摩尔定律——成为全球电子产业 50 年的规划常数。他还联合创立了英特尔（1968），并在这 50 年的大部分时间里执行了这一规划常数。",
    },
    contribution: {
      en: "The empirical observation and naming of Moore's Law (1965). Intel's founding (with Robert Noyce). The metal-oxide-semiconductor (MOS) process technology that powered the integrated-circuit industry. A philanthropy (the Gordon and Betty Moore Foundation) that funds large-scale science at a level rivaling federal agencies.",
      zh: "对摩尔定律的经验性观察与命名（1965）。英特尔的创立（与诺伊斯一同）。驱动集成电路产业的金属-氧化物-半导体（MOS）工艺。一个慈善基金会（戈登与贝蒂·摩尔基金会），其资助大规模科学的力度足以与联邦机构相提并论。",
    },
    lineage: {
      en: "Shockley Semiconductor's \"traitorous eight\" → Fairchild Semiconductor → Intel. The diaspora from Fairchild produced AMD, National Semiconductor, KPCB, Sequoia, and dozens of other companies, making Moore one of the structural sources of Silicon Valley's actual corporate genealogy.",
      zh: "肖克利半导体的\"叛逆八人组\"→ 仙童半导体 → 英特尔。来自仙童的散居体催生了 AMD、National、KPCB、红杉，以及数十家其他公司——这让摩尔成为硅谷实际公司谱系的结构性源头之一。",
    },
    significance: {
      en: "The naming convention that ran electronics planning for half a century is his. The industry that paid for it is partly his. Whether Moore's Law has truly ended (or merely entered a slower regime) is the most consequential open empirical question in 2026 industrial policy.",
      zh: "把电子产业规划运行了半个世纪的命名规则，是他的。为之买单的产业，部分是他的。摩尔定律是否真的终结（还是只是进入更慢的阶段），是 2026 年产业政策中最重要的开放经验问题。",
    },
    cities: ["silicon-valley"],
    related: ["jensen-huang", "steve-jobs"],
  },
  {
    slug: "steve-jobs",
    name: "Steve Jobs",
    nameZh: "乔布斯",
    born: "1955–2011",
    city: "silicon-valley",
    field: { en: "Consumer technology · Industrial design", zh: "消费技术 · 工业设计" },
    kernel: {
      en: "Jobs is the figure who, more than any other, makes design literacy a precondition of consumer technology. Apple I (1976), Macintosh (1984), the NeXT detour, the 1997 return, iMac (1998), iPod (2001), iPhone (2007), iPad (2010), Apple Watch (announced 2014). The pattern is consistent: arrive late to a category, redefine it through subtraction, install your firm as the default.",
      zh: "乔布斯——比任何人都更彻底地——把\"设计素养\" 变成消费技术的前提。Apple I（1976）、麦金塔（1984）、NeXT 弯路、1997 年回归、iMac（1998）、iPod（2001）、iPhone（2007）、iPad（2010）、Apple Watch（2014 宣布）。模式一以贯之：晚到一个品类、通过减法重新定义它、把自己的公司装为默认。",
    },
    contribution: {
      en: "The personal computer with a graphical interface as a consumer object. The smartphone-as-platform. The post-Walkman portable music industry. The 21st-century industrial-design vocabulary that every premium electronics company now imitates. The retail-as-cathedral store format.",
      zh: "带图形界面、作为消费品的个人电脑。作为平台的智能手机。后 Walkman 时代的便携音乐产业。每一家高端电子公司都在模仿的 21 世纪工业设计词汇。\"零售即教堂\" 的门店形态。",
    },
    lineage: {
      en: "Mentored loosely by Bushnell at Atari and by Mike Markkula at Apple. Re-shaped industrial design via Hartmut Esslinger (frog) and later Jony Ive. The cultural echo runs through every founder since who has tried to ship \"taste-driven\" technology.",
      zh: "在 Atari 受布什内尔、在苹果受马库拉的松散指导。先后经由哈穆特·埃斯林格（frog）与后来的乔尼·艾夫重塑工业设计。此后每一位试图发出\"品味驱动\" 技术的创始人身上，都能听到这一文化回响。",
    },
    significance: {
      en: "The cultural figure through whom the founder-as-prophet trope is installed at civilizational scale. The iPhone, more than any other single product, defines what is now meant by \"contemporary life.\"",
      zh: "\"创始人即先知\" 这一文化原型，在文明尺度上由他完成安装的那位人物。iPhone 比任何其他单一产品都更彻底地定义了今日所说的\"当代生活\"。",
    },
    cities: ["silicon-valley"],
    related: ["bill-gates", "elon-musk", "jensen-huang"],
  },
  {
    slug: "bill-gates",
    name: "Bill Gates",
    nameZh: "比尔·盖茨",
    born: "1955–",
    city: "seattle",
    field: { en: "Software · Platforms · Philanthropy", zh: "软件 · 平台 · 慈善" },
    kernel: {
      en: "Gates is the founder whose 1980 IBM contract — licensing rather than selling DOS — became the most consequential single business decision in the history of software. Microsoft's subsequent four-decade dominance of operating systems and productivity software paid for the largest private philanthropy in human history (Gates Foundation, $80B+ committed) and partly funded global public-health infrastructure.",
      zh: "盖茨是这样一位创始人——他 1980 年与 IBM 的合约（许可而非出售 DOS）成为软件史上最具后果的单一商业决定。微软之后四十年对操作系统与生产力软件的主导，资助了人类史上规模最大的私人慈善（盖茨基金会，承诺逾 800 亿美元），并部分资助了全球公共卫生基础设施。",
    },
    contribution: {
      en: "DOS as the IBM-PC default. Windows. Office. The licensing-not-selling business model. The PC-on-every-desk doctrine. The Gates Foundation's reshaping of global vaccination and malaria response. The model of the founder who becomes a senior global health bureaucrat.",
      zh: "把 DOS 作为 IBM PC 的默认。Windows。Office。\"许可而非出售\" 的商业模式。\"每张桌子上一台电脑\" 的教义。盖茨基金会对全球疫苗与疟疾应对的重塑。\"创始人变成高级全球卫生官僚\" 的范本。",
    },
    lineage: {
      en: "Harvard dropout; influenced by IBM's blindness to software value; competed with Apple, beat Netscape (via the Internet Explorer bundling that triggered the 2000 antitrust case), lost the search era to Google, lost the mobile era to Apple, won the cloud era with Azure under Nadella.",
      zh: "哈佛肄业；受 IBM 对软件价值之失察的启发；与苹果竞争；击败 Netscape（经由触发 2000 年反垄断案的 IE 捆绑）；输给谷歌的搜索时代；输给苹果的移动时代；在纳德拉手下凭 Azure 赢回云时代。",
    },
    significance: {
      en: "The 20th-century technology figure whose post-CEO career most explicitly redefined what a founder can be after the company. The 21st-century template for tech-philanthropy global health funding rests largely on the Gates Foundation's institutional precedent.",
      zh: "20 世纪技术人物中，其卸任 CEO 后的生涯最明确地重新定义\"创始人离开公司之后可以是谁\" 的那位。21 世纪科技-慈善全球卫生资助的模板，主要建立在盖茨基金会的制度先例之上。",
    },
    cities: ["seattle"],
    related: ["steve-jobs", "jensen-huang"],
  },
  {
    slug: "jensen-huang",
    name: "Jensen Huang (黄仁勋)",
    nameZh: "黄仁勋",
    born: "1963–",
    city: "silicon-valley",
    field: { en: "Compute infrastructure", zh: "算力基础设施" },
    kernel: {
      en: "Huang founded NVIDIA in 1993 to make consumer graphics cards. Thirty years later his company is by market capitalization the largest in the world, the supplier of the silicon that every frontier AI model trains on, and an effective geopolitical actor whose chip-export decisions are negotiated with U.S. and Chinese state apparatuses simultaneously. The 2006 decision to build CUDA — a general-purpose programming layer on top of graphics silicon — is in retrospect the single most consequential corporate strategic move of the early 21st century.",
      zh: "1993 年黄仁勋创立英伟达造消费级显卡。三十年后，他的公司按市值是全球最大，是每一个前沿 AI 模型所训练之硅片的供应者，也是事实上的地缘政治行动者——其芯片出口决定，同时与美中两国国家机器谈判。2006 年决定建造 CUDA（图形硅之上的通用编程层）这一动作，事后看是 21 世纪初最具后果的单一企业战略决定。",
    },
    contribution: {
      en: "GPU as a general-purpose accelerator. CUDA as the software platform that locks the world to that hardware. Tesla, Pascal, Volta, Ampere, Hopper, Blackwell, Rubin — six architecture generations in a row that have shaped what is computationally possible. DGX systems as a turnkey AI lab. The omniverse simulation platform. The Hopper-and-after generation that defines the agent-economy substrate.",
      zh: "把 GPU 作为通用加速器。把 CUDA 作为把世界锁定在该硬件上的软件平台。Tesla、Pascal、Volta、Ampere、Hopper、Blackwell、Rubin——连续六代架构，塑造了\"什么在计算上可能\"。DGX 系统作为交钥匙 AI 实验室。Omniverse 仿真平台。Hopper 及之后的世代，定义智能体经济的基底。",
    },
    lineage: {
      en: "Stanford master's degree; co-founded NVIDIA with Chris Malachowsky and Curtis Priem. Personally architected the firm's pivot from graphics to AI infrastructure. By 2025 the world's senior technology operator most likely to be in the room when a head of state plans national AI policy.",
      zh: "斯坦福硕士；与 Chris Malachowsky、Curtis Priem 联合创立英伟达。亲自架构公司从图形到 AI 基础设施的转型。到 2025 年，他是当一国元首规划国家 AI 政策时最可能在房间里的那位资深技术运营者。",
    },
    significance: {
      en: "The figure whose company is currently the choke-point of the AI economy. If Moore's Law is the rate, NVIDIA is the gauge.",
      zh: "其公司目前是 AI 经济咽喉点的那位人物。若摩尔定律是\"速率\"，英伟达就是\"刻度\"。",
    },
    cities: ["silicon-valley", "hsinchu"],
    related: ["gordon-moore", "sam-altman", "elon-musk"],
  },
  {
    slug: "elon-musk",
    name: "Elon Musk",
    nameZh: "马斯克",
    born: "1971–",
    city: "silicon-valley",
    field: { en: "Aerospace · EV · Brain-machine · AI · Communications", zh: "航天 · 电动车 · 脑机接口 · AI · 通讯" },
    kernel: {
      en: "Musk is the only figure in this archive who is currently attempting a Mars-scale civilizational reorganization in real time. SpaceX (2002) made reusable orbital launch ordinary. Tesla (2008) made the EV transition unavoidable. Starlink (2019–) became, by 2022, a de facto national-security asset of multiple states. xAI (2023) is one of four serious frontier-AI labs. The 2024 political-realignment role is unprecedented for any 21st-century industrialist.",
      zh: "马斯克是本档案中唯一一位\"正在实时尝试火星级文明重组\" 的人物。SpaceX（2002）让可复用入轨成为寻常。Tesla（2008）让电动车转型不可逆。Starlink（2019–）到 2022 年成为多国事实上的国家安全资产。xAI（2023）是四家严肃前沿 AI 实验室之一。2024 年的政治重组角色，对任何 21 世纪工业家而言都是史无前例的。",
    },
    contribution: {
      en: "Reusable orbital launch as infrastructure. Mass-market EVs (Tesla Model 3 / Y as the highest-volume non-Chinese EVs of the 2020s). The low-orbit broadband constellation. xAI's Grok and the X distribution platform. Boring Company tunnels. Neuralink brain-machine interface.",
      zh: "把可复用入轨当作基础设施。量产电动车（Tesla Model 3 / Y 是 2020 年代销量最高的非中国电动车）。低轨宽带星座。xAI 的 Grok 与 X 分发平台。Boring 隧道公司。Neuralink 脑机接口。",
    },
    lineage: {
      en: "PayPal-Mafia origin (Thiel, Levchin, Hoffman). The SpaceX engineering culture builds the operating template that Anduril, Relativity, and Stoke later refine. Most defense-tech founders of the 2020s cite him as the precondition. The 2024 political role is downstream of the same operating mode applied to a non-engineering domain.",
      zh: "PayPal 黑帮起源（Thiel、Levchin、Hoffman）。SpaceX 的工程文化所建之运营模板，被 Anduril、Relativity 与 Stoke 等后辈精修。2020 年代多数国防科技创始人都把他视作前提。2024 年的政治角色，是同一运营模式被施加于非工程领域的下游产物。",
    },
    significance: {
      en: "If multi-planetary becomes ordinary discourse by 2040 it will be because of him. If it does not, he is still the most operationally consequential industrialist of the 2010s and 2020s. The political role complicates the legacy in ways the engineering does not.",
      zh: "若到 2040 年\"多行星\" 成为日常话语，那将归功于他。若不成，他仍是 2010 与 2020 年代运营上最具后果的工业家。其政治角色，以工程不会做到的方式让其遗产复杂化。",
    },
    cities: ["silicon-valley", "mars-engineering"],
    related: ["steve-jobs", "sam-altman"],
  },
  {
    slug: "sam-altman",
    name: "Sam Altman",
    nameZh: "山姆·奥尔特曼",
    born: "1985–",
    city: "silicon-valley",
    field: { en: "AI infrastructure · Capital allocation", zh: "AI 基础设施 · 资本配置" },
    kernel: {
      en: "Altman is the principal political-commercial architect of the AGI moment. YC president 2014–2019. OpenAI CEO from 2019. The 2022 ChatGPT launch is the consumer event that shifted public discourse on AI from speculation to operational fact. The 2023 board firing and immediate restoration is the canonical demonstration of his political surface area.",
      zh: "Altman 是 AGI 时刻的首要政治-商业建筑师。2014–2019 年 YC 总裁。2019 年起任 OpenAI CEO。2022 年 ChatGPT 发布，是把公共话语从\"猜测\" 推向\"运营事实\" 的消费事件。2023 年董事会解雇与立刻复职，是其政治表面积的典型演示。",
    },
    contribution: {
      en: "ChatGPT as the consumer product that placed AI on every desk. The OpenAI alumni diaspora that staffed Anthropic, Adept, Imbue, Inflection, Character. The 2024 sovereign-AI partnerships (UAE, Japan, the Stargate compute project). The Senate-and-EU mental model of AI is largely the one he has cultivated.",
      zh: "ChatGPT——把 AI 放上每张桌子的消费产品。OpenAI 校友散居体——为 Anthropic、Adept、Imbue、Inflection、Character 提供人员。2024 年的主权 AI 合作（阿联酋、日本、Stargate 算力项目）。美国参议院与欧盟对 AI 的心智模型，大体是他培育出来的那个。",
    },
    lineage: {
      en: "Paul Graham's YC tradition (Altman is Graham's chosen successor as YC president). Influenced operationally by Musk-and-Thiel's Founders-Fund formation. The OpenAI alumni who left to found Anthropic, Adept, Imbue, Inflection, Character are now structurally his lineage in the same way Fairchild's was Shockley's.",
      zh: "Paul Graham 的 YC 传统（Altman 是 Graham 钦点的 YC 总裁继任者）。在运营上受 Musk 与 Thiel 的 Founders Fund 形成所影响。从 OpenAI 出走、创立 Anthropic、Adept、Imbue、Inflection、Character 的校友，如今在结构上是他的谱系——正如仙童之于肖克利。",
    },
    significance: {
      en: "If frontier AI continues to centralize, Altman's historical analogue is Rockefeller in 1900. If decentralization wins, he is the figure who scaled the technology and then watched it slip his grasp. Either outcome writes the 2020s.",
      zh: "若前沿 AI 继续集中，Altman 的历史类比是 1900 年的洛克菲勒。若去中心化获胜，他就是\"把技术规模化、然后看着它溜出掌心\" 的那位。无论哪种结局，都写下 2020 年代。",
    },
    cities: ["silicon-valley"],
    related: ["jensen-huang", "elon-musk", "demis-hassabis"],
  },
  {
    slug: "demis-hassabis",
    name: "Demis Hassabis",
    nameZh: "戴密斯·哈萨比斯",
    born: "1976–",
    city: "london",
    field: { en: "AI research · Reinforcement learning · Protein structure", zh: "AI 研究 · 强化学习 · 蛋白结构" },
    kernel: {
      en: "Hassabis is the figure who, more than any other, has carried the British research tradition into the AI era. Child chess prodigy, video-game designer (Theme Park, 1994), neuroscience PhD at UCL, founded DeepMind in 2010, sold it to Google in 2014. AlphaGo's 2016 defeat of Lee Sedol; AlphaFold's 2020–24 solution of protein structure prediction at near-experimental accuracy; the 2024 Nobel Prize in Chemistry for the latter.",
      zh: "比任何人都更彻底地把英国研究传统带入 AI 时代的那位。少年时代是国际象棋神童，电子游戏设计师（Theme Park，1994），伦敦大学学院神经科学博士，2010 年创立 DeepMind，2014 年卖给 Google。AlphaGo 2016 年击败李世石；AlphaFold 在 2020–24 年以接近实验精度解决蛋白结构预测；后者获 2024 年诺贝尔化学奖。",
    },
    contribution: {
      en: "AlphaGo and its successors (AlphaZero, MuZero) as the canonical proof that reinforcement learning can master complex domains. AlphaFold's protein-structure prediction (now used by every structural biology lab on earth). Gemini's frontier-model family. A research culture that preserves academic seriousness inside a Google subsidiary.",
      zh: "AlphaGo 及其继承者（AlphaZero、MuZero）——证明强化学习能精通复杂领域的范例。AlphaFold 的蛋白结构预测（如今地球上每一个结构生物学实验室都在用）。Gemini 前沿模型族。在 Google 子公司内部保留学术严肃性的研究文化。",
    },
    lineage: {
      en: "UCL neuroscience (Eleanor Maguire). The British AI tradition that runs from Turing → I. J. Good → DeepMind's early hires. Larry Page's 2014 acquisition placed DeepMind inside Google's compute and capital substrate, which permitted the AlphaFold scale. The lineage now seeds Isomorphic Labs and a generation of AI-for-science startups.",
      zh: "UCL 神经科学（Eleanor Maguire）。英国 AI 传统——从图灵 → I. J. Good → DeepMind 早期员工。Larry Page 2014 年的收购，让 DeepMind 进入 Google 的算力与资本基底——这使 AlphaFold 规模成为可能。这条谱系如今催生了 Isomorphic Labs 与一代\"AI 助科学\" 创业公司。",
    },
    significance: {
      en: "The 2024 Nobel for AlphaFold is the first Nobel won by a working machine-learning system. It is also the formal endorsement by the Swedish Academy that frontier AI has crossed into the natural-science contribution category.",
      zh: "2024 年 AlphaFold 获得的诺贝尔奖，是史上第一座由一套运转中的机器学习系统赢得的诺贝尔奖。这也是瑞典皇家科学院对\"前沿 AI 已跨入自然科学贡献范畴\" 的正式背书。",
    },
    cities: ["london", "silicon-valley"],
    related: ["sam-altman", "turing", "jensen-huang"],
  },
];

export const FIGURE_BY_SLUG: Record<string, FigureNode> = Object.fromEntries(
  FIGURES.map((f) => [f.slug, f])
);
