"use client";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { FIGURES } from "@/data/figures";

export default function FiguresIndex() {
  const { t } = useLang();
  return (
    <section className="mx-auto max-w-[1500px] px-6 py-12 md:py-16">
      <div className="mb-10">
        <div className="micro text-gold mb-2">{t({ en: "Index", zh: "目录" })}</div>
        <h1 className="display text-4xl md:text-6xl tracking-tightest leading-tight text-text">
          {t({ en: "The figures.", zh: "人物。" })}
        </h1>
        <p className="text-muted text-[16px] leading-relaxed max-w-2xl mt-4">
          {t({
            en: "Each profile examines worldview, contribution, lineage, and civilization-scale significance — not biography. The interest is in what the city and the figure built together.",
            zh: "每一份档案审视世界观、贡献、谱系与文明级意义——而非传记。其兴趣在于：城市与人物共同建造了什么。",
          })}
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {FIGURES.map((f) => (
          <Link
            key={f.slug}
            href={`/figure/${f.slug}`}
            className="group block border border-line bg-bg-2/40 hover:bg-surface hover:border-line-2 transition-colors p-6"
          >
            <div className="flex items-start justify-between mb-3">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-gold">{f.born}</span>
              <span className="micro text-dim">/city/{f.city}</span>
            </div>
            <div className="display text-2xl text-text group-hover:text-gold transition-colors leading-tight mb-1">{f.name}</div>
            <div className="text-muted text-[14px] leading-snug mb-3">{t(f.field)}</div>
            <div className="text-muted text-[13.5px] leading-relaxed line-clamp-3">{t(f.kernel)}</div>
          </Link>
        ))}
      </div>
    </section>
  );
}
