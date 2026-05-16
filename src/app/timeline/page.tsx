"use client";
import { useLang } from "@/lib/i18n";
import MegaTimeline from "@/components/MegaTimeline";

export default function TimelinePage() {
  const { t } = useLang();
  return (
    <section className="mx-auto max-w-[1500px] px-6 py-12 md:py-16">
      <div className="mb-10">
        <div className="micro text-gold mb-2">{t({ en: "−3500 → 2100", zh: "公元前 3500 → 公元 2100" })}</div>
        <h1 className="display text-4xl md:text-6xl tracking-tightest leading-tight text-text">
          {t({ en: "The mega timeline.", zh: "巨型时间线。" })}
        </h1>
        <p className="text-muted text-[16px] leading-relaxed max-w-2xl mt-4">
          {t({
            en: "Twenty-one centers on a single linear axis. Lane-packed for legibility. Hover any bar to surface its dossier; click to open it.",
            zh: "二十一个中心放在同一条线性轴上。按车道排版以便阅读。把鼠标停在任一条上以浮现卷宗；点击则打开。",
          })}
        </p>
      </div>
      <MegaTimeline />
    </section>
  );
}
