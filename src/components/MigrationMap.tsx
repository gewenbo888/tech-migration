"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { CITIES, CITY_BY_SLUG } from "@/data/cities";
import { MIGRATION } from "@/data/migration";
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

// Build a quadratic-bezier arc between two points
function arcPath(x1: number, y1: number, x2: number, y2: number) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  // bulge perpendicular to the chord
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len === 0) return `M ${x1} ${y1}`;
  // perpendicular unit vector, pointed "northward"
  const px = -dy / len;
  const py = dx / len;
  const lift = Math.min(18, Math.max(6, len * 0.18)); // arc height scales with distance
  const cx = mx + px * lift;
  const cy = my + py * lift - lift * 0.6; // bias upward
  return `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;
}

const ERA_ORDER: Era[] = ["ancient", "medieval", "renaissance", "industrial", "modern", "contemporary", "future"];

export default function MigrationMap() {
  const { t, lang } = useLang();
  const [activeEra, setActiveEra] = useState<Era | "all">("all");
  const [hover, setHover] = useState<string | null>(null);

  const visibleCities = useMemo(() => {
    if (activeEra === "all") return CITIES;
    return CITIES.filter((c) => c.era === activeEra);
  }, [activeEra]);

  const visibleEdges = useMemo(() => {
    if (activeEra === "all") return MIGRATION;
    const allowed = ERA_ORDER.slice(0, ERA_ORDER.indexOf(activeEra) + 1);
    return MIGRATION.filter((e) => allowed.includes(e.era));
  }, [activeEra]);

  return (
    <div className="relative">
      {/* Era filter chips */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <button
          onClick={() => setActiveEra("all")}
          className={`font-mono text-[10.5px] uppercase tracking-[0.16em] px-2.5 py-1 border rounded-sm transition-colors ${
            activeEra === "all" ? "border-gold text-gold bg-gold/10" : "border-line-2 text-muted hover:text-text"
          }`}
        >{t({ en: "All eras", zh: "全部时代" })}</button>
        {ERA_ORDER.map((era) => (
          <button
            key={era}
            onClick={() => setActiveEra(era)}
            className="font-mono text-[10.5px] uppercase tracking-[0.16em] px-2.5 py-1 border rounded-sm transition-colors"
            style={{
              borderColor: activeEra === era ? ERA_COLOR[era] : "#2d3445",
              color: activeEra === era ? ERA_COLOR[era] : undefined,
              background: activeEra === era ? `${ERA_COLOR[era]}10` : "transparent",
            }}
          >
            {t(ERA_META[era] as { en: string; zh: string })}
          </button>
        ))}
      </div>

      <div className="relative w-full border border-line bg-bg-2/40 rounded-sm overflow-hidden">
        <svg viewBox="0 0 100 60" preserveAspectRatio="xMidYMid meet" className="w-full aspect-[100/60]">
          {/* stylized landmass hints — vague continent outlines */}
          <g fill="#1a1f2b" opacity="0.6">
            {/* Eurasia */}
            <path d="M 38 18 Q 50 14, 64 16 Q 82 14, 92 22 Q 94 32, 86 42 Q 70 48, 54 44 Q 42 42, 36 34 Z" />
            {/* Africa */}
            <path d="M 46 38 Q 56 44, 60 56 Q 52 60, 46 56 Q 44 48, 46 38 Z" />
            {/* Americas */}
            <path d="M 6 18 Q 18 16, 22 28 Q 18 38, 14 50 Q 8 56, 4 46 Q 0 32, 6 18 Z" />
            {/* Australasia */}
            <path d="M 86 48 Q 92 46, 94 52 Q 90 56, 84 52 Z" />
          </g>

          {/* graticule */}
          <g stroke="rgba(155,155,170,0.06)" strokeWidth="0.08">
            {[10, 20, 30, 40, 50].map((y) => (
              <line key={y} x1="0" y1={y * 0.6} x2="100" y2={y * 0.6} />
            ))}
            {[10, 20, 30, 40, 50, 60, 70, 80, 90].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="60" />
            ))}
          </g>

          {/* arcs */}
          <g>
            {visibleEdges.map((e, i) => {
              const a = CITY_BY_SLUG[e.from];
              const b = CITY_BY_SLUG[e.to];
              if (!a || !b) return null;
              const x1 = a.coords.x;
              const y1 = a.coords.y * 0.6;
              const x2 = b.coords.x;
              const y2 = b.coords.y * 0.6;
              const color = ERA_COLOR[e.era];
              const isActive = hover === e.from || hover === e.to;
              return (
                <g key={`${e.from}-${e.to}-${i}`}>
                  <path
                    d={arcPath(x1, y1, x2, y2)}
                    fill="none"
                    stroke={color}
                    strokeWidth={isActive ? 0.5 : 0.22}
                    opacity={isActive ? 1 : 0.55}
                    strokeDasharray="0.8 0.6"
                  >
                    <animate
                      attributeName="stroke-dashoffset"
                      from="0" to="-2.8"
                      dur={`${5 + (i % 5)}s`} repeatCount="indefinite"
                    />
                  </path>
                </g>
              );
            })}
          </g>

          {/* city nodes */}
          <g>
            {visibleCities.map((c) => {
              const x = c.coords.x;
              const y = c.coords.y * 0.6;
              const isHover = hover === c.slug;
              const color = ERA_COLOR[c.era];
              return (
                <g
                  key={c.slug}
                  className="cursor-pointer"
                  onMouseEnter={() => setHover(c.slug)}
                  onMouseLeave={() => setHover(null)}
                >
                  <Link href={`/city/${c.slug}`}>
                    <circle cx={x} cy={y} r={isHover ? 1.8 : 1.1} fill={color} className="transition-all" />
                    <circle cx={x} cy={y} r={isHover ? 3.4 : 2.2} fill="none" stroke={color} strokeWidth="0.15" opacity="0.55" />
                    {(isHover || activeEra !== "all") && (
                      <text
                        x={x + 2.2}
                        y={y + 0.6}
                        fontSize="1.6"
                        fill={isHover ? "#f0ecdf" : "#a09a8c"}
                        fontFamily={lang === "zh" ? "Noto Sans SC, sans-serif" : "Manrope, sans-serif"}
                        style={{ fontWeight: 500, pointerEvents: "none" }}
                      >
                        {t(c.name)}
                      </text>
                    )}
                  </Link>
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      {/* Hover detail */}
      <div className="mt-3 min-h-[88px]">
        {hover ? (
          (() => {
            const c = CITY_BY_SLUG[hover];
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
            {t({
              en: "Hover any node to highlight its connections · click to open the dossier",
              zh: "把鼠标停在任一节点上，可高亮其连接 · 点击打开卷宗",
            })}
          </div>
        )}
      </div>
    </div>
  );
}
