"use client";
import Link from "next/link";
import LangToggle from "./LangToggle";
import { useLang } from "@/lib/i18n";

export default function Header() {
  const { t } = useLang();
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1500px] items-center justify-between px-6 py-3 md:py-4">
        <Link href="/" className="flex items-center gap-3 group">
          <span className="relative inline-flex h-7 w-7 items-center justify-center">
            <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
              <g fill="none" stroke="currentColor" strokeWidth="1.05" opacity=".9" className="text-gold">
                <path d="M5 22 Q 11 6 16 16 Q 21 26 27 10" />
              </g>
              <g fill="currentColor" className="text-gold">
                <circle cx="5" cy="22" r="1.25" />
                <circle cx="11" cy="11.5" r="1.25" />
                <circle cx="16" cy="16" r="1.4" />
                <circle cx="21" cy="20.5" r="1.25" />
                <circle cx="27" cy="10" r="1.25" />
              </g>
              <circle cx="16" cy="16" r="3" fill="none" stroke="currentColor" strokeWidth="0.55" opacity=".65" className="text-cyan" />
            </svg>
          </span>
          <div className="leading-tight">
            <div className="display text-[18px] md:text-[20px] tracking-tightest text-text">
              {t({ en: "The Migration of Technological Centers", zh: "技术中心的迁移" })}
            </div>
            <div className="micro text-dim">
              {t({ en: "−3000 / 2100 · bilingual archive", zh: "公元前 3000 / 公元 2100 · 双语档案" })}
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          <Link href="/timeline" className="hover:text-gold transition-colors">{t({ en: "Timeline", zh: "时间线" })}</Link>
          <Link href="/map" className="hover:text-gold transition-colors">{t({ en: "Atlas", zh: "图册" })}</Link>
          <Link href="/cities" className="hover:text-gold transition-colors">{t({ en: "Cities", zh: "城市" })}</Link>
          <Link href="/figures" className="hover:text-gold transition-colors">{t({ en: "Figures", zh: "人物" })}</Link>
          <Link href="/theories" className="hover:text-gold transition-colors">{t({ en: "Theories", zh: "理论" })}</Link>
          <Link href="/future" className="hover:text-gold transition-colors">{t({ en: "Futures", zh: "未来" })}</Link>
        </nav>
        <LangToggle />
      </div>
    </header>
  );
}
