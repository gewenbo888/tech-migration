"use client";
import { notFound } from "next/navigation";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { CITY_BY_SLUG } from "@/data/cities";
import { ERA_META } from "@/lib/types";
import type { Era } from "@/lib/types";
import RelatedRail from "@/components/RelatedRail";
import Reveal from "@/components/Reveal";

const ERA_COLOR: Record<Era, string> = {
  ancient: "#e4b56f",
  medieval: "#e4b56f",
  renaissance: "#f4cf95",
  industrial: "#67d4ec",
  modern: "#9be4f3",
  contemporary: "#a98ce0",
  future: "#a98ce0",
};

export default function CityPage({ params }: { params: { slug: string } }) {
  const { t } = useLang();
  const c = CITY_BY_SLUG[params.slug];
  if (!c) notFound();
  const color = ERA_COLOR[c.era];

  return (
    <article>
      <section className="border-b border-line">
        <div className="mx-auto max-w-[1500px] px-6 pt-12 pb-10 md:pt-16">
          <Link href="/cities" className="inline-block micro text-dim hover:text-gold transition-colors mb-6">
            ← {t({ en: "all cities", zh: "全部城市" })}
          </Link>
          <Reveal>
            <div className="grid md:grid-cols-[1fr_320px] gap-10">
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span
                    className="font-mono text-[10.5px] uppercase tracking-[0.18em] px-2 py-0.5 border"
                    style={{ color, borderColor: color + "55" }}
                  >
                    ◇ {t(ERA_META[c.era] as { en: string; zh: string })}
                  </span>
                  <span className="font-mono text-[11px] text-dim">{c.years}</span>
                  <span className="font-mono text-[11px] text-dim">·</span>
                  <span className="font-mono text-[11px] text-dim">{t(c.region)}</span>
                </div>
                <h1 className="display text-[clamp(36px,6vw,80px)] leading-[0.97] tracking-tightest text-text mb-3 text-balance">
                  {t(c.name)}
                </h1>
                <p className="font-display italic text-xl md:text-2xl text-muted leading-snug max-w-3xl text-pretty">
                  {t(c.role)}
                </p>
              </div>
              <div className="border border-line p-5 bg-bg-2/50 self-start">
                <h5 className="label mb-2 text-gold">{t({ en: "Kernel", zh: "内核" })}</h5>
                <p className="text-[14px] leading-relaxed text-text">{t(c.kernel)}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-[1500px] px-6 py-12 md:py-16 grid md:grid-cols-[1fr_280px] gap-12">
          <div className="space-y-10 max-w-3xl">
            {c.sections.map((s, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <div>
                  <div className="micro text-dim mb-2">§ {String(i + 1).padStart(2, "0")}</div>
                  <h2 className="display text-2xl md:text-3xl text-text leading-tight mb-3">{t(s.heading)}</h2>
                  <p className="text-[16.5px] leading-[1.78] text-muted">{t(s.body)}</p>
                </div>
              </Reveal>
            ))}

            {/* Civilization-OS layer card */}
            {c.layers.length > 0 && (
              <Reveal>
                <div className="border border-line bg-bg-2/40 p-5">
                  <div className="label mb-3">{t({ en: "Civilization OS · layers opened or extended", zh: "文明操作系统 · 打开或延伸的层" })}</div>
                  <div className="space-y-2">
                    {c.layers.map((l, i) => (
                      <div key={i} className="grid grid-cols-[120px_1fr] gap-4 items-baseline pb-2 border-b border-line/60 last:border-b-0">
                        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-cyan">{l.layer}</div>
                        <div className="text-[14px] text-text leading-relaxed">{t(l.note)}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            )}
          </div>
          <RelatedRail cities={c.related} figures={c.figures} />
        </div>
      </section>
    </article>
  );
}
