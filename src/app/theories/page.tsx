"use client";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { THEORIES } from "@/data/theories";

export default function TheoriesIndex() {
  const { t } = useLang();
  return (
    <section className="mx-auto max-w-[1500px] px-6 py-12 md:py-16">
      <div className="mb-10">
        <div className="micro text-violet mb-2">{t({ en: "Long-form", zh: "长文" })}</div>
        <h1 className="display text-4xl md:text-6xl tracking-tightest leading-tight text-text">
          {t({ en: "Civilization theories.", zh: "文明理论。" })}
        </h1>
        <p className="text-muted text-[16px] leading-relaxed max-w-2xl mt-4">
          {t({
            en: "Seven long-form essays. The Civilization OS thesis at the top; six structural patterns (port cities, finance-tech convergence, war as accelerant, printing, semiconductors, AI vs. geopolitics) below it.",
            zh: "七篇长文。\"文明操作系统\" 论题居首；其下是六种结构性模式（港口城市、金融-技术交汇、战争作为加速剂、印刷、半导体、AI vs. 地缘）。",
          })}
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {THEORIES.map((th) => (
          <Link
            key={th.slug}
            href={`/theory/${th.slug}`}
            className="group block border border-line bg-bg-2/40 hover:bg-surface hover:border-violet/40 p-6 transition-colors"
          >
            <div className="micro text-violet mb-2">✠ {t({ en: "Theory", zh: "理论" })}</div>
            <div className="display text-2xl md:text-3xl text-text group-hover:text-violet transition-colors leading-tight mb-2">
              {t(th.title)}
            </div>
            <div className="text-muted text-[14px] leading-relaxed mb-4">{t(th.subtitle)}</div>
            <div className="text-muted text-[13.5px] leading-relaxed line-clamp-3 italic">{t(th.kernel)}</div>
          </Link>
        ))}
      </div>
    </section>
  );
}
