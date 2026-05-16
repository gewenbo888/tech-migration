"use client";
import { useLang } from "@/lib/i18n";
import type { Bi } from "@/lib/i18n";

type Layer = {
  key: string;
  name: Bi;
  blurb: Bi;
  color: string;
};

const LAYERS: Layer[] = [
  {
    key: "ideological",
    name: { en: "Ideological", zh: "意识形态层" },
    blurb: {
      en: "The legitimacy story a civilization tells itself — religion, founder myth, sovereign-AI doctrine.",
      zh: "一种文明对自身讲述的合法性故事——宗教、创始人神话、主权 AI 教义。",
    },
    color: "#a98ce0",
  },
  {
    key: "ai",
    name: { en: "AI", zh: "AI 层" },
    blurb: {
      en: "The cognition substrate. Frontier-model weights, agent runtimes, alignment regimes.",
      zh: "认知基底。前沿模型权重、智能体运行时、对齐体制。",
    },
    color: "#67d4ec",
  },
  {
    key: "computational",
    name: { en: "Computational", zh: "计算层" },
    blurb: {
      en: "Silicon, software, networks. The information layer's physical embodiment since 1947.",
      zh: "硅、软件、网络。自 1947 年起，信息层的物理化身。",
    },
    color: "#9be4f3",
  },
  {
    key: "information",
    name: { en: "Information", zh: "信息层" },
    blurb: {
      en: "Writing, printing, libraries, the internet. The reproduction-cost layer.",
      zh: "文字、印刷、图书馆、互联网。\"复制成本\" 层。",
    },
    color: "#a4c9a4",
  },
  {
    key: "financial",
    name: { en: "Financial", zh: "金融层" },
    blurb: {
      en: "Capital aggregation: temple redistribution, the Medici bank, the VOC, modern VC.",
      zh: "资本聚合：神庙再分配、美第奇银行、VOC、现代风投。",
    },
    color: "#e4b56f",
  },
  {
    key: "military",
    name: { en: "Military", zh: "军事层" },
    blurb: {
      en: "Coercion infrastructure: walls, navies, nuclear weapons, autonomy systems.",
      zh: "强制基础设施：城墙、海军、核武器、自主作战系统。",
    },
    color: "#e07a6e",
  },
  {
    key: "energy",
    name: { en: "Energy", zh: "能源层" },
    blurb: {
      en: "Caloric throughput: grain, coal, oil, electricity, nuclear, datacenter-grade gigawatts.",
      zh: "卡路里吞吐：粮食、煤、石油、电、核、数据中心级吉瓦。",
    },
    color: "#f4cf95",
  },
];

export default function LayerStack() {
  const { t } = useLang();
  return (
    <div className="space-y-2">
      {LAYERS.map((l, i) => (
        <div
          key={l.key}
          className="grid grid-cols-[100px_180px_1fr] gap-4 items-center border border-line bg-bg-2/40 rounded-sm p-4 hover:bg-surface transition-colors"
        >
          <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-dim">
            {String(LAYERS.length - i).padStart(2, "0")} / {String(LAYERS.length).padStart(2, "0")}
          </div>
          <div>
            <div className="display text-xl text-text leading-tight" style={{ color: l.color }}>
              {t(l.name)}
            </div>
          </div>
          <div className="text-muted text-[14px] leading-relaxed">{t(l.blurb)}</div>
        </div>
      ))}
    </div>
  );
}
