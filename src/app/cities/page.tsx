"use client";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { CITIES } from "@/data/cities";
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

export default function CitiesIndex() {
  const { t } = useLang();
  return (
    <section className="mx-auto max-w-[1500px] px-6 py-12 md:py-16">
      <div className="mb-10">
        <div className="micro text-gold mb-2">{t({ en: "Index", zh: "目录" })}</div>
        <h1 className="display text-4xl md:text-6xl tracking-tightest leading-tight text-text">
          {t({ en: "All 21 cities.", zh: "全部 21 座城市。" })}
        </h1>
      </div>
      <div className="space-y-14">
        {ERA_ORDER.map((era) => {
          const cities = CITIES.filter((c) => c.era === era);
          if (!cities.length) return null;
          return (
            <div key={era} className="grid md:grid-cols-[200px_1fr] gap-8 items-start">
              <div className="md:sticky md:top-24 md:self-start">
                <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] mb-2" style={{ color: ERA_COLOR[era] }}>
                  ◇ {t(ERA_META[era] as { en: string; zh: string })}
                </div>
                <div className="display text-2xl text-text leading-tight">{ERA_META[era].range}</div>
              </div>
              <ol className="border-l border-line pl-6 space-y-4">
                {cities.map((c) => (
                  <li key={c.slug} className="relative">
                    <span
                      className="absolute -left-[31px] top-1.5 inline-block w-2.5 h-2.5 rounded-full ring-2 ring-bg"
                      style={{ background: ERA_COLOR[era] }}
                    />
                    <Link href={`/city/${c.slug}`} className="group block hover:bg-surface/60 -ml-3 pl-3 py-1.5 transition-colors rounded-sm">
                      <div className="flex flex-wrap items-baseline gap-3 mb-0.5">
                        <span className="font-mono text-[11px] text-gold">{c.years}</span>
                        <span className="font-mono text-[10.5px] text-dim">· {t(c.region)}</span>
                      </div>
                      <div className="display text-xl md:text-2xl text-text group-hover:text-gold transition-colors leading-tight">
                        {t(c.name)}
                      </div>
                      <div className="text-muted text-[14px] mt-0.5">{t(c.role)}</div>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          );
        })}
      </div>
    </section>
  );
}
