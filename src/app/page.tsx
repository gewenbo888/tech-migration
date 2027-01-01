"use client";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import MegaTimeline from "@/components/MegaTimeline";
import MigrationMap from "@/components/MigrationMap";
import LayerStack from "@/components/LayerStack";
import Reveal from "@/components/Reveal";
import { CITIES } from "@/data/cities";
import { FIGURES } from "@/data/figures";
import { THEORIES } from "@/data/theories";
import { ERA_META } from "@/lib/types";
import type { Era } from "@/lib/types";

const ERA_COLOR: Record<Era, string> = {
  ancient: "#e4b56f",
  medieval: "#e4b56f",
  renaissance: "#f4cf95",
  industrial: "#67d4ec",
  modern: "#9be4f3",
  contemporary: "#a98ce0",
  future: "#a98ce0",
};

const ERA_ORDER: Era[] = ["ancient", "medieval", "renaissance", "industrial", "modern", "contemporary", "future"];

export default function HomePage() {
  const { t, lang } = useLang();

  return (
    <>
      {/* ─────────── HERO ─────────── */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="mx-auto max-w-[1500px] px-6 pt-16 md:pt-24 pb-20 md:pb-28 relative">
          <Reveal>
            <div className="font-mono text-[11px] uppercase tracking-[0.24em] text-gold flex items-center gap-3 flex-wrap mb-7">
              <span className="inline-block w-2 h-2 bg-gold animate-pulse-soft" />
              <span>{t({ en: "Bilingual archive · 5,000 years · 21 centers", zh: "双语档案 · 五千年 · 21 个中心" })}</span>
              <span className="text-dim">·</span>
              <span className="text-dim">{t({ en: "Last write: 2026", zh: "上次写入：2026" })}</span>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="display text-[clamp(40px,7.4vw,108px)] leading-[0.96] tracking-tightest text-text text-balance max-w-[18ch]">
              {lang === "zh" ? (
                <>技术中心的<em className="text-gold italic">迁移</em>。</>
              ) : (
                <>The <em className="text-gold italic">migration</em> of technological centers.</>
              )}
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="font-display italic text-[20px] md:text-[26px] leading-snug text-muted max-w-2xl mt-6 text-pretty">
              {t({
                en: "Mesopotamia · Alexandria · Baghdad · Venice · Amsterdam · London · New York · Silicon Valley · Shenzhen · the Compute Empire · Mars. Every center is an interface through which civilization briefly reads the laws of the universe — and then moves on.",
                zh: "美索不达米亚 · 亚历山大里亚 · 巴格达 · 威尼斯 · 阿姆斯特丹 · 伦敦 · 纽约 · 硅谷 · 深圳 · 算力帝国 · 火星。每一个中心都是文明短暂读取宇宙规律的接口——然后就走了。",
              })}
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/timeline"
                className="inline-flex items-center gap-2 border border-gold/40 bg-gold/10 hover:bg-gold/20 text-gold-2 px-5 py-2.5 font-mono text-[12px] uppercase tracking-[0.16em] transition-colors"
              >{t({ en: "Enter the timeline →", zh: "进入时间线 →" })}</Link>
              <Link
                href="/map"
                className="inline-flex items-center gap-2 border border-line hover:border-line-2 text-text hover:text-cyan px-5 py-2.5 font-mono text-[12px] uppercase tracking-[0.16em] transition-colors"
              >{t({ en: "Migration atlas", zh: "迁移图册" })}</Link>
              <Link
                href="/theories"
                className="inline-flex items-center gap-2 border border-line hover:border-violet/60 text-text hover:text-violet px-5 py-2.5 font-mono text-[12px] uppercase tracking-[0.16em] transition-colors"
              >{t({ en: "The Civilization OS", zh: "文明操作系统" })}</Link>
            </div>
          </Reveal>

          {/* Era ribbon */}
          <Reveal delay={0.4}>
            <div className="mt-14 grid grid-cols-7 gap-px border border-line">
              {ERA_ORDER.map((era) => {
                const cnt = CITIES.filter((c) => c.era === era).length;
                return (
                  <div key={era} className="bg-bg-2/60 p-3" style={{ borderTop: `2px solid ${ERA_COLOR[era]}` }}>
                    <div className="font-mono text-[9.5px] uppercase tracking-[0.16em]" style={{ color: ERA_COLOR[era] }}>
                      {t(ERA_META[era] as { en: string; zh: string })}
                    </div>
                    <div className="display text-2xl text-text mt-1">{cnt}</div>
                    <div className="micro text-dim mt-0.5">{ERA_META[era].range}</div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─────────── MIGRATION MAP ─────────── */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-[1500px] px-6 py-16 md:py-24">
          <Reveal>
            <div className="grid md:grid-cols-[1fr_auto] items-end gap-6 mb-8">
              <div>
                <div className="micro text-gold mb-2">§ 01 · {t({ en: "World migration atlas", zh: "世界迁移图册" })}</div>
                <h2 className="display text-3xl md:text-5xl text-text leading-tight tracking-tightest">
                  {t({ en: "The center moves. Slowly, then suddenly.", zh: "中心会移动——慢慢地，然后突然地。" })}
                </h2>
                <p className="text-muted mt-3 max-w-2xl text-[15.5px] leading-relaxed">
                  {t({
                    en: "Each arc is a hand-off — a generation when one center transferred its operational role to the next. The 5,000-year picture: Mesopotamian writing → Greek geometry → Islamic translation → Italian banking → Dutch capital markets → British industry → American capital → Pacific Rim manufacturing → distributed compute.",
                    zh: "每一道弧线都是一次交棒——某一代人间，一个中心把它的运营角色转移给了下一个。五千年的整体图景：美索不达米亚的文字 → 希腊几何 → 伊斯兰翻译 → 意大利银行 → 荷兰资本市场 → 英国工业 → 美国资本 → 太平洋制造 → 分布式算力。",
                  })}
                </p>
              </div>
              <Link href="/map" className="font-mono text-[12px] uppercase tracking-[0.16em] text-gold hover:text-gold-2 transition-colors">
                {t({ en: "Open full atlas →", zh: "打开完整图册 →" })}
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <MigrationMap />
          </Reveal>
        </div>
      </section>

      {/* ─────────── MEGA TIMELINE ─────────── */}
      <section className="border-b border-line bg-bg-2/30">
        <div className="mx-auto max-w-[1500px] px-6 py-16 md:py-24">
          <Reveal>
            <div className="grid md:grid-cols-[1fr_auto] items-end gap-6 mb-8">
              <div>
                <div className="micro text-cyan mb-2">§ 02 · {t({ en: "Mega timeline", zh: "巨型时间线" })}</div>
                <h2 className="display text-3xl md:text-5xl text-text leading-tight tracking-tightest">
                  {t({ en: "From −3500 to 2100, in one scroll.", zh: "从公元前 3500 到公元 2100，在一次滚动里。" })}
                </h2>
                <p className="text-muted mt-3 max-w-2xl text-[15.5px] leading-relaxed">
                  {t({
                    en: "Linear time. No periodization tricks. The Bronze Age and the GPU age on the same axis, scaled honestly.",
                    zh: "线性时间。不玩分期把戏。青铜时代与 GPU 时代被诚实地放在同一条轴上。",
                  })}
                </p>
              </div>
              <Link href="/timeline" className="font-mono text-[12px] uppercase tracking-[0.16em] text-cyan hover:text-cyan-2 transition-colors">
                {t({ en: "Open full timeline →", zh: "打开完整时间线 →" })}
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <MegaTimeline />
          </Reveal>
        </div>
      </section>

      {/* ─────────── CITIES BY ERA ─────────── */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-[1500px] px-6 py-16 md:py-24 space-y-16">
          <Reveal>
            <div className="max-w-3xl">
              <div className="micro text-gold mb-2">§ 03 · {t({ en: "The cities", zh: "城市" })}</div>
              <h2 className="display text-3xl md:text-5xl text-text leading-tight tracking-tightest">
                {t({
                  en: "Twenty-one centers. One archive.",
                  zh: "二十一个中心。一份档案。",
                })}
              </h2>
            </div>
          </Reveal>
          {ERA_ORDER.map((era) => {
            const cities = CITIES.filter((c) => c.era === era);
            if (cities.length === 0) return null;
            return (
              <Reveal key={era}>
                <div className="grid md:grid-cols-[200px_1fr] gap-8 items-start">
                  <div className="md:sticky md:top-24 md:self-start">
                    <div
                      className="font-mono text-[10.5px] uppercase tracking-[0.18em] mb-2"
                      style={{ color: ERA_COLOR[era] }}
                    >◇ {t(ERA_META[era] as { en: string; zh: string })}</div>
                    <div className="display text-3xl md:text-4xl text-text leading-tight">{ERA_META[era].range}</div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {cities.map((c) => (
                      <Link
                        key={c.slug}
                        href={`/city/${c.slug}`}
                        className="group block border border-line bg-bg-2/40 hover:bg-surface hover:border-line-2 transition-colors p-5"
                      >
                        <div className="flex items-baseline justify-between mb-2">
                          <span className="font-mono text-[10px] uppercase tracking-[0.16em]" style={{ color: ERA_COLOR[era] }}>
                            {c.years}
                          </span>
                          <span className="micro text-dim">{t(c.region)}</span>
                        </div>
                        <div className="display text-xl md:text-2xl text-text group-hover:text-gold transition-colors leading-tight mb-1">
                          {t(c.name)}
                        </div>
                        <div className="text-muted text-[14px] leading-relaxed">{t(c.role)}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ─────────── FIGURES ─────────── */}
      <section className="border-b border-line bg-bg-2/30">
        <div className="mx-auto max-w-[1500px] px-6 py-16 md:py-24">
          <Reveal>
            <div className="grid md:grid-cols-[1fr_auto] items-end gap-6 mb-8">
              <div>
                <div className="micro text-gold mb-2">§ 04 · {t({ en: "The figures", zh: "人物" })}</div>
                <h2 className="display text-3xl md:text-5xl text-text leading-tight tracking-tightest">
                  {t({ en: "Cities and individuals shaped each other.", zh: "城市与个体彼此塑造。" })}
                </h2>
                <p className="text-muted mt-3 max-w-2xl text-[15.5px] leading-relaxed">
                  {t({
                    en: "Aristotle is unimaginable without Athens, Athens unimaginable without the silver of Laurion. Euclid is unimaginable without Alexandria's Library. Newton without London's Royal Society. Shannon without Bell Labs. Each figure here is also an argument about the city that produced them.",
                    zh: "没有雅典，亚里士多德不可想象；没有劳里翁的银矿，雅典不可想象。没有亚历山大里亚图书馆，欧几里得不可想象。没有伦敦皇家学会，牛顿不可想象。没有贝尔实验室，香农不可想象。这里的每一位人物，同时也是关于催生他们那座城市的一项论证。",
                  })}
                </p>
              </div>
              <Link href="/figures" className="font-mono text-[12px] uppercase tracking-[0.16em] text-gold hover:text-gold-2 transition-colors">
                {t({ en: "All figures →", zh: "全部人物 →" })}
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {FIGURES.map((f) => (
                <Link
                  key={f.slug}
                  href={`/figure/${f.slug}`}
                  className="group border border-line bg-bg p-4 hover:border-line-2 hover:bg-surface transition-colors"
                >
                  <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-gold mb-1">{f.born}</div>
                  <div className="display text-lg md:text-xl text-text group-hover:text-gold transition-colors leading-tight">{f.name}</div>
                  <div className="text-muted text-[13px] mt-1.5 leading-snug">{t(f.field)}</div>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─────────── CIVILIZATION OS LAYER STACK ─────────── */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-[1500px] px-6 py-16 md:py-24">
          <Reveal>
            <div className="grid md:grid-cols-2 gap-12 items-start mb-10">
              <div>
                <div className="micro text-violet mb-2">§ 05 · {t({ en: "The Civilization OS", zh: "文明操作系统" })}</div>
                <h2 className="display text-3xl md:text-5xl text-text leading-tight tracking-tightest text-balance">
                  {t({ en: "Seven layers, one stack.", zh: "七层，一栈。" })}
                </h2>
              </div>
              <p className="font-display italic text-[19px] md:text-[22px] leading-relaxed text-muted text-pretty">
                {t({
                  en: "Read each historical center as opening one specific layer. Mesopotamia opened information. Alexandria opened mathematics. London opened energy. Los Alamos and Silicon Valley opened computation. The next center will open the AI layer — and we don't know yet whether that center is a city at all.",
                  zh: "把每一个历史中心读作\"打开了某一层\"。美索不达米亚打开了信息层。亚历山大里亚打开了数学层。伦敦打开了能源层。洛斯阿拉莫斯与硅谷打开了计算层。下一个中心将打开 AI 层——而我们还不知道那个中心是否是一座城市。",
                })}
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <LayerStack />
          </Reveal>
        </div>
      </section>

      {/* ─────────── THEORIES ─────────── */}
      <section className="border-b border-line bg-bg-2/30">
        <div className="mx-auto max-w-[1500px] px-6 py-16 md:py-24">
          <Reveal>
            <div className="grid md:grid-cols-[1fr_auto] items-end gap-6 mb-8">
              <div>
                <div className="micro text-violet mb-2">§ 06 · {t({ en: "Civilization theories", zh: "文明理论" })}</div>
                <h2 className="display text-3xl md:text-5xl text-text leading-tight tracking-tightest text-balance">
                  {t({ en: "Why centers rise, why centers fall.", zh: "中心为何兴起，中心为何衰落。" })}
                </h2>
              </div>
              <Link href="/theories" className="font-mono text-[12px] uppercase tracking-[0.16em] text-violet hover:opacity-80 transition-opacity">
                {t({ en: "All theories →", zh: "全部理论 →" })}
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="grid md:grid-cols-2 gap-4">
              {THEORIES.map((th) => (
                <Link
                  key={th.slug}
                  href={`/theory/${th.slug}`}
                  className="group block border border-line bg-bg p-6 hover:bg-surface hover:border-violet/40 transition-colors"
                >
                  <div className="micro text-violet mb-2">✠ {t({ en: "Theory", zh: "理论" })}</div>
                  <div className="display text-2xl md:text-3xl text-text group-hover:text-violet transition-colors leading-tight mb-2">
                    {t(th.title)}
                  </div>
                  <div className="text-muted text-[14px] leading-relaxed mb-3">{t(th.subtitle)}</div>
                  <div className="text-muted text-[13.5px] leading-relaxed line-clamp-3 italic">{t(th.kernel)}</div>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─────────── FUTURE ─────────── */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-[1500px] px-6 py-16 md:py-24">
          <Reveal>
            <div className="max-w-3xl mb-8">
              <div className="micro text-violet mb-2">§ 07 · {t({ en: "Futures", zh: "未来" })}</div>
              <h2 className="display text-3xl md:text-5xl text-text leading-tight tracking-tightest">
                {t({ en: "And the next center?", zh: "下一个中心？" })}
              </h2>
              <p className="text-muted mt-3 max-w-2xl text-[15.5px] leading-relaxed">
                {t({
                  en: "Three plausible 2050s. (a) Distributed compute infrastructure replaces metropolitan centers altogether. (b) Existing centers (Silicon Valley, Beijing, Dubai, Singapore) reorganize around the new layer and persist. (c) A new center we do not yet have a name for becomes the answer. The Future section of this archive holds the working hypotheses.",
                  zh: "三种合理的 2050 年代。(a) 分布式算力基础设施彻底取代大都市中心。(b) 既有中心（硅谷、北京、迪拜、新加坡）围绕新一层重组，并持续存在。(c) 一个我们尚没有名字的新中心成为答案。本档案的\"未来\" 部分，承载着工作假设。",
                })}
              </p>
              <div className="mt-6">
                <Link
                  href="/future"
                  className="inline-flex items-center gap-2 border border-violet/40 bg-violet/10 hover:bg-violet/20 text-violet px-5 py-2.5 font-mono text-[12px] uppercase tracking-[0.16em] transition-colors"
                >
                  {t({ en: "Enter the futures →", zh: "进入未来 →" })}
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─────────── SOVEREIGN INFRASTRUCTURE ─────────── */}
      <section className="border-b border-line bg-bg-2">
        <div className="mx-auto max-w-[1500px] px-6 py-16 md:py-24">
          <Reveal>
            <div className="max-w-3xl mb-10">
              <div className="micro text-gold mb-2">§ 08 · {t({ en: "Sovereign Infrastructure", zh: "主权基础设施" })}</div>
              <h2 className="display text-3xl md:text-5xl text-text leading-tight tracking-tightest">
                {t({ en: "Build your own center instead of renting one.", zh: "与其租用既有中心，不如自建主权节点。" })}
              </h2>
              <p className="text-muted mt-3 max-w-2xl text-[15.5px] leading-relaxed">
                {t({
                  en: "Fragmented SaaS drains $2,632 and 20+ hours a week, however most builders stay locked in rented centers. After 30 days testing 130 live MCP/x402 tools, step 1 is locking in owned rails via two direct paths.",
                  zh: "只读历史却没有自有执行系统，每周仍会白白烧掉 20 小时与 $2,632 分散软件订阅成本；但是大多数团队仍停在租用既有中心。经过 30 天实测 130 套在线 MCP/x402 工具，第一步就是通过两条直达路径把结构洞察变成自有基础设施。",
                })}
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="grid md:grid-cols-2 gap-4">
              <a
                href="https://psyverse.fun/pay?src=tech-migration&sku=master"
                target="_blank"
                rel="noopener noreferrer"
                className="group block border border-gold/40 bg-bg p-6 hover:bg-surface hover:border-gold transition-colors"
              >
                <div className="micro text-gold mb-2">{t({ en: "Master Edition · $29 / $49 · 1v1 $499", zh: "五卷全集 · ¥99 / ¥199 · 1v1 ¥2,999" })}</div>
                <div className="display text-2xl md:text-3xl text-text group-hover:text-gold transition-colors leading-tight mb-2">
                  {t({ en: "Reality Sovereignty", zh: "《现实主权：一人工业联合体》" })}
                </div>
                <div className="text-muted text-[14px] leading-relaxed mb-4">
                  {t({
                    en: "180,000-word 5-volume treatise + offline Web-Book + Obsidian dual-link vault for building an autonomous AI-native operation.",
                    zh: "18 万字五卷本实践论 + 离线交互 Web-Book + Obsidian 双链知识库，面向个人工业联合体与硅基智能体架构。",
                  })}
                </div>
                <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
                  {t({ en: "Unlock Master Edition via ?sku=master →", zh: "直达自贩机解锁 ?sku=master →" })}
                </div>
              </a>
              <a
                href="https://psyverse.fun/pay?src=tech-migration&sku=sovereign-ai#arsenal"
                target="_blank"
                rel="noopener noreferrer"
                className="group block border border-cyan/40 bg-bg p-6 hover:bg-surface hover:border-cyan transition-colors"
              >
                <div className="micro text-cyan mb-2">{t({ en: "All-128-Kit Bundle · $59 vs $2,632 (Save $2,573)", zh: "128 件套源码 · $59 打包（单买 $2,632 · 省 $2,573）" })}</div>
                <div className="display text-2xl md:text-3xl text-text group-hover:text-cyan transition-colors leading-tight mb-2">
                  {t({ en: "Sovereign AI Hub (130 Tools · 128 Kits)", zh: "Sovereign AI Hub（130 工具 · 128 源码包）" })}
                </div>
                <div className="text-muted text-[14px] leading-relaxed mb-4">
                  {t({
                    en: "130 live Base USDC x402 APIs & MCP endpoints plus 128 self-hosted Node/CLI kits with 5-chain USDC/USDT verification and 0% platform cut.",
                    zh: "130 款在线 Base USDC x402 API 与 MCP 端点 + 128 套自托管 Node/CLI 源码包，支持 5 链 USDC/USDT 验签，零平台抽成。",
                  })}
                </div>
                <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-cyan">
                  {t({ en: "Unlock All-128-Kit ($59) via ?sku=sovereign-ai →", zh: "直达解锁 128 件套 ($59) →" })}
                </div>
              </a>
            </div>
            <div className="mt-5 flex flex-wrap gap-5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              <a href="https://sovereign-ai.psyverse.fun/?src=tech-migration" target="_blank" rel="noopener noreferrer" className="text-cyan hover:text-gold transition-colors">
                {t({ en: "Browse 130 Live x402 Tools ↗", zh: "浏览 130 款在线 x402 工具 ↗" })}
              </a>
              <a href="https://sovereign-ai.psyverse.fun/?src=tech-migration&tier=starter#bundle-checkout" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:text-gold transition-colors">
                {t({ en: "Start Small: $9 Top-5 Starter Pack ↗", zh: "$9 核心 5 件套体验包 ↗" })}
              </a>
              <a href="https://psyverse.fun/pay?src=tech-migration&sku=solofoundry#arsenal" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
                {t({ en: "Solo Foundry Kit ($29) ↗", zh: "Solo Foundry 独立建造包 (¥99/$29) ↗" })}
              </a>
              <a href="https://ai-for-money.psyverse.fun/?src=tech-migration" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
                {t({ en: "AI for Money Playbooks ↗", zh: "AI 搞钱实战配方库 ↗" })}
              </a>
              <a href="https://psyverse.fun/payment?src=tech-migration" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
                {t({ en: "WeChat · Alipay · Base USDC · PayPal ↗", zh: "微信 · 支付宝 · Base USDC · PayPal ↗" })}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
