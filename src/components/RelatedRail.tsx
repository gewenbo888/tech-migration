"use client";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { CITY_BY_SLUG } from "@/data/cities";
import { FIGURE_BY_SLUG } from "@/data/figures";
import { THEORY_BY_SLUG } from "@/data/theories";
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

export default function RelatedRail({
  cities = [],
  figures = [],
  theories = [],
}: {
  cities?: string[];
  figures?: string[];
  theories?: string[];
}) {
  const { t } = useLang();
  return (
    <aside className="space-y-6 border-l border-line pl-6">
      {cities.length > 0 && (
        <div>
          <h5 className="label mb-2">{t({ en: "Related cities", zh: "相关城市" })}</h5>
          <ul className="space-y-1.5">
            {cities.map((slug) => {
              const c = CITY_BY_SLUG[slug];
              if (!c) return null;
              return (
                <li key={slug}>
                  <Link href={`/city/${slug}`} className="group flex items-baseline gap-2 hover:text-gold transition-colors">
                    <span className="inline-block w-1.5 h-1.5 rounded-full mt-1.5" style={{ background: ERA_COLOR[c.era] }} />
                    <span className="text-[14px] text-text group-hover:text-gold">{t(c.name)}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
      {figures.length > 0 && (
        <div>
          <h5 className="label mb-2">{t({ en: "Figures", zh: "人物" })}</h5>
          <ul className="space-y-1.5">
            {figures.map((slug) => {
              const f = FIGURE_BY_SLUG[slug];
              if (!f) return null;
              return (
                <li key={slug}>
                  <Link href={`/figure/${slug}`} className="group flex items-baseline gap-2 hover:text-gold transition-colors">
                    <span className="inline-block w-1.5 h-1.5 rounded-full mt-1.5 bg-gold" />
                    <span className="text-[14px] text-text group-hover:text-gold">{f.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
      {theories.length > 0 && (
        <div>
          <h5 className="label mb-2">{t({ en: "Theories", zh: "理论" })}</h5>
          <ul className="space-y-1.5">
            {theories.map((slug) => {
              const th = THEORY_BY_SLUG[slug];
              if (!th) return null;
              return (
                <li key={slug}>
                  <Link href={`/theory/${slug}`} className="group flex items-baseline gap-2 hover:text-gold transition-colors">
                    <span className="inline-block w-1.5 h-1.5 rounded-full mt-1.5 bg-violet" />
                    <span className="text-[14px] text-text group-hover:text-gold">{t(th.title)}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </aside>
  );
}
