"use client";
import Link from "next/link";
import { useLang } from "@/lib/i18n";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="border-t border-line/70 mt-20 relative">
      <div className="mx-auto max-w-[1500px] px-6 py-14 grid grid-cols-2 md:grid-cols-5 gap-8 text-sm">
        <div className="col-span-2 md:col-span-2 space-y-3">
          <div className="display text-2xl text-text leading-tight">
            {t({ en: "The Migration of Technological Centers", zh: "技术中心的迁移" })}
          </div>
          <p className="text-muted leading-relaxed max-w-md text-[14px]">
            {t({
              en: "Five thousand years of civilization centers, mapped as one bilingual archive. Mesopotamia to Mars. Independent · research-oriented · still writing.",
              zh: "五千年的文明中心，绘成一份双语档案——从美索不达米亚到火星。独立 · 研究取向 · 持续书写中。",
            })}
          </p>
        </div>
        <div className="space-y-2">
          <h5 className="micro text-dim">{t({ en: "Atlases", zh: "图册" })}</h5>
          <ul className="space-y-1">
            <li><Link href="/timeline" className="text-text hover:text-gold transition-colors">{t({ en: "Mega timeline", zh: "巨型时间线" })}</Link></li>
            <li><Link href="/map" className="text-text hover:text-gold transition-colors">{t({ en: "Migration map", zh: "迁移图" })}</Link></li>
          </ul>
        </div>
        <div className="space-y-2">
          <h5 className="micro text-dim">{t({ en: "Archive", zh: "档案" })}</h5>
          <ul className="space-y-1">
            <li><Link href="/cities" className="text-text hover:text-gold transition-colors">{t({ en: "Cities", zh: "城市" })}</Link></li>
            <li><Link href="/figures" className="text-text hover:text-gold transition-colors">{t({ en: "Figures", zh: "人物" })}</Link></li>
            <li><Link href="/theories" className="text-text hover:text-gold transition-colors">{t({ en: "Theories", zh: "理论" })}</Link></li>
            <li><Link href="/future" className="text-text hover:text-gold transition-colors">{t({ en: "Futures", zh: "未来" })}</Link></li>
          </ul>
        </div>
        <div className="space-y-2">
          <h5 className="micro text-dim">{t({ en: "Series & Sovereign", zh: "系列与主权" })}</h5>
          <ul className="space-y-1">
            <li><a href="https://psyverse.fun/pay?src=tech-migration&sku=master" target="_blank" rel="noopener noreferrer" className="text-gold hover:opacity-80 transition-opacity">{t({ en: "Reality Sovereignty ($29/$49)", zh: "《现实主权》(¥99/¥199)" })}</a></li>
            <li><a href="https://psyverse.fun/pay?src=tech-migration&sku=sovereign-ai#arsenal" target="_blank" rel="noopener noreferrer" className="text-cyan hover:opacity-80 transition-opacity">{t({ en: "128 AI Kits ($59 Bundle)", zh: "128 套 AI 源码 ($59)" })}</a></li>
            <li><a href="https://sovereign-ai.psyverse.fun/?src=tech-migration&tier=starter#bundle-checkout" target="_blank" rel="noopener noreferrer" className="text-text hover:text-gold transition-colors">{t({ en: "$9 Starter Pack", zh: "$9 核心 5 件套" })}</a></li>
            <li><a href="https://sovereign-ai.psyverse.fun/?src=tech-migration" target="_blank" rel="noopener noreferrer" className="text-text hover:text-gold transition-colors">{t({ en: "130 Live x402 APIs", zh: "130 款在线 x402 工具" })}</a></li>
            <li><a href="https://ai-for-money.psyverse.fun/?src=tech-migration" target="_blank" rel="noopener noreferrer" className="text-text hover:text-gold transition-colors">{t({ en: "AI for Money", zh: "AI 搞钱配方库" })}</a></li>
            <li><a href="https://psyverse.fun/payment?src=tech-migration" target="_blank" rel="noopener noreferrer" className="text-text hover:text-gold transition-colors">{t({ en: "Direct Payment", zh: "统一收款通道" })}</a></li>
            <li><a href="https://psyverse.fun" className="text-text hover:text-gold transition-colors">psyverse.fun</a></li>
            <li><a href="https://psyverse.fun/atlas.html" className="text-text hover:text-gold transition-colors">{t({ en: "Atlas", zh: "图册" })}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line/70">
        <div className="mx-auto max-w-[1500px] px-6 py-5 flex flex-wrap items-center justify-between gap-3 font-mono text-[10.5px] uppercase tracking-[0.18em] text-dim">
          <span>{t({ en: "v01 · 2026", zh: "v01 · 2026" })}</span>
          <span>{t({ en: "21 cities · 14 figures · 7 theories", zh: "21 城市 · 14 人物 · 7 理论" })}</span>
          <span>{t({ en: "Bilingual EN · 中文", zh: "双语 EN · 中文" })}</span>
        </div>
      </div>
    </footer>
  );
}
