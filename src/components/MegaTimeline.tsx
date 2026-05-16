"use client";
import { useMemo, useState } from "react";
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

// Linear date → percent on the timeline (−3500 → 2100)
const MIN_YEAR = -3500;
const MAX_YEAR = 2100;
function yearToPct(y: number) {
  return ((y - MIN_YEAR) / (MAX_YEAR - MIN_YEAR)) * 100;
}

const ERA_BOUNDS: { era: Era; start: number; end: number }[] = [
  { era: "ancient",      start: -3500, end: 500 },
  { era: "medieval",     start: 500,   end: 1450 },
  { era: "renaissance",  start: 1450,  end: 1700 },
  { era: "industrial",   start: 1700,  end: 1900 },
  { era: "modern",       start: 1900,  end: 2000 },
  { era: "contemporary", start: 2000,  end: 2030 },
  { era: "future",       start: 2030,  end: 2100 },
];

// Major year ticks shown along the axis
const TICKS = [-3000, -2000, -1000, 0, 500, 1000, 1450, 1700, 1900, 2000, 2050, 2100];

export default function MegaTimeline() {
  const { t, lang } = useLang();
  const [hover, setHover] = useState<string | null>(null);

  // Pack city rows so they don't overlap visually
  const rows = useMemo(() => {
    const sorted = [...CITIES].sort((a, b) => a.yearStart - b.yearStart);
    const lanes: { end: number; items: typeof CITIES }[] = [];
    const out: { city: typeof CITIES[0]; lane: number }[] = [];
    for (const c of sorted) {
      const padding = (MAX_YEAR - MIN_YEAR) * 0.012;
      let placed = false;
      for (let i = 0; i < lanes.length; i++) {
        if (lanes[i].end + padding < c.yearStart) {
          lanes[i].end = c.yearEnd;
          lanes[i].items.push(c);
          out.push({ city: c, lane: i });
          placed = true;
          break;
        }
      }
      if (!placed) {
        lanes.push({ end: c.yearEnd, items: [c] });
        out.push({ city: c, lane: lanes.length - 1 });
      }
    }
    return { items: out, laneCount: lanes.length };
  }, []);

  const LANE_H = 36;
  const HEAD_H = 64;
  const TOTAL_H = HEAD_H + rows.laneCount * LANE_H + 24;

  return (
    <div className="relative w-full">
      <div
        className="relative w-full overflow-x-auto overflow-y-hidden border border-line bg-bg-2/40 rounded-sm"
        style={{ height: TOTAL_H }}
      >
        {/* Era band stripes */}
        <div className="absolute inset-0">
          {ERA_BOUNDS.map((eb) => (
            <div
              key={eb.era}
              className="absolute top-0 bottom-0"
              style={{
                left: `${yearToPct(eb.start)}%`,
                width: `${yearToPct(eb.end) - yearToPct(eb.start)}%`,
                background: `linear-gradient(180deg, rgba(228,181,111,0.04), transparent 70%)`,
                borderRight: "1px dashed rgba(255,255,255,0.06)",
              }}
            >
              <div
                className="absolute top-2 left-2 font-mono text-[10px] uppercase tracking-[0.15em]"
                style={{ color: ERA_COLOR[eb.era] }}
              >
                {t(ERA_META[eb.era] as { en: string; zh: string })}
              </div>
            </div>
          ))}
        </div>

        {/* Ticks */}
        <div className="absolute inset-x-0 top-10 h-px bg-line" />
        {TICKS.map((y) => (
          <div
            key={y}
            className="absolute top-0"
            style={{ left: `${yearToPct(y)}%`, transform: "translateX(-50%)" }}
          >
            <div className="font-mono text-[10px] text-dim pt-7">
              {y < 0 ? `${Math.abs(y)} BCE` : y === 0 ? "1 CE" : `${y}`}
            </div>
            <div className="absolute top-10 h-2 w-px bg-line-2" />
          </div>
        ))}

        {/* City bars */}
        {rows.items.map(({ city, lane }) => {
          const left = yearToPct(city.yearStart);
          const right = yearToPct(city.yearEnd);
          const width = Math.max(right - left, 0.4);
          const isHover = hover === city.slug;
          const color = ERA_COLOR[city.era];
          const top = HEAD_H + lane * LANE_H + 4;
          return (
            <Link
              href={`/city/${city.slug}`}
              key={city.slug}
              className="absolute group"
              style={{
                left: `${left}%`,
                top,
                width: `${width}%`,
                height: LANE_H - 8,
                minWidth: 4,
              }}
              onMouseEnter={() => setHover(city.slug)}
              onMouseLeave={() => setHover(null)}
            >
              <div
                className="h-full rounded-sm transition-all"
                style={{
                  background: isHover
                    ? `linear-gradient(90deg, ${color}aa, ${color}55)`
                    : `linear-gradient(90deg, ${color}55, ${color}22)`,
                  border: `1px solid ${isHover ? color : color + "55"}`,
                  boxShadow: isHover ? `0 0 16px ${color}66` : "none",
                }}
              />
              <div
                className="absolute left-2 top-1/2 -translate-y-1/2 whitespace-nowrap font-display text-[13px] leading-none transition-colors"
                style={{
                  color: isHover ? color : "#e8e3d6",
                  fontFamily: lang === "zh" ? "Noto Serif SC, serif" : "Fraunces, serif",
                }}
              >
                {t(city.name)}
              </div>
            </Link>
          );
        })}
      </div>

      {/* Hover dossier */}
      <div className="mt-3 min-h-[88px]">
        {hover ? (
          (() => {
            const c = CITIES.find((x) => x.slug === hover)!;
            return (
              <div className="border border-line bg-surface rounded-sm p-4 flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em]" style={{ color: ERA_COLOR[c.era] }}>
                      {t(ERA_META[c.era] as { en: string; zh: string })}
                    </span>
                    <span className="font-mono text-[10px] text-dim">{c.years}</span>
                    <span className="font-mono text-[10px] text-dim">·</span>
                    <span className="font-mono text-[10px] text-dim">{t(c.region)}</span>
                  </div>
                  <div className="display text-2xl text-text leading-tight">{t(c.name)}</div>
                  <div className="text-muted text-[14px] mt-0.5">{t(c.role)}</div>
                </div>
                <Link
                  href={`/city/${c.slug}`}
                  className="self-start font-mono text-[11px] uppercase tracking-[0.16em] text-gold hover:text-gold-2 transition-colors"
                >
                  {t({ en: "Open dossier →", zh: "打开卷宗 →" })}
                </Link>
              </div>
            );
          })()
        ) : (
          <div className="border border-line border-dashed rounded-sm p-4 text-dim text-[13px] font-mono">
            {t({ en: "Hover any bar to surface its dossier · −3500 → 2100 CE", zh: "把鼠标停在任一条上，查看其卷宗 · 公元前 3500 至公元 2100" })}
          </div>
        )}
      </div>
    </div>
  );
}
