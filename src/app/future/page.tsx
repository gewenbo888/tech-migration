"use client";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { CITIES } from "@/data/cities";
import LayerStack from "@/components/LayerStack";

export default function FuturePage() {
  const { t } = useLang();
  const futures = CITIES.filter((c) => c.era === "future");

  return (
    <section className="mx-auto max-w-[1500px] px-6 py-12 md:py-16">
      <div className="mb-10">
        <div className="micro text-violet mb-2">{t({ en: "Forecast", zh: "前瞻" })}</div>
        <h1 className="display text-4xl md:text-6xl tracking-tightest leading-tight text-text">
          {t({ en: "Centers that may not be cities.", zh: "可能不再是城市的中心。" })}
        </h1>
        <p className="text-muted text-[16px] leading-relaxed max-w-2xl mt-4">
          {t({
            en: "Two future entries appear in this archive: the Compute Empire and Mars Engineering Civilization. The first dissolves the metropolitan form into distributed infrastructure. The second crosses an atmospheric boundary. Both are speculative; both are structurally serious.",
            zh: "本档案中有两条未来条目：算力帝国与火星工程文明。第一种把大都市形态溶解为分布式基础设施。第二种跨越一道大气层边界。两者都是思辨的；两者也都在结构上是严肃的。",
          })}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-16">
        {futures.map((c) => (
          <Link
            key={c.slug}
            href={`/city/${c.slug}`}
            className="group block border border-line bg-bg-2/40 hover:bg-surface hover:border-violet/40 p-6 transition-colors"
          >
            <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-violet mb-2">{c.years}</div>
            <div className="display text-2xl md:text-3xl text-text group-hover:text-violet transition-colors leading-tight mb-2">
              {t(c.name)}
            </div>
            <div className="text-muted text-[14px] leading-relaxed mb-4">{t(c.role)}</div>
            <div className="text-muted text-[13.5px] leading-relaxed line-clamp-4 italic">{t(c.kernel)}</div>
          </Link>
        ))}
      </div>

      <div className="mt-12">
        <div className="micro text-cyan mb-2">{t({ en: "Civilization OS · what the new center opens", zh: "文明操作系统 · 新中心所打开的层" })}</div>
        <h2 className="display text-2xl md:text-4xl text-text leading-tight mb-6">
          {t({ en: "The seven layers, restated.", zh: "再述七层。" })}
        </h2>
        <LayerStack />
      </div>
    </section>
  );
}
