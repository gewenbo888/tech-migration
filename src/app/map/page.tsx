"use client";
import { useLang } from "@/lib/i18n";
import MigrationMap from "@/components/MigrationMap";

export default function MapPage() {
  const { t } = useLang();
  return (
    <section className="mx-auto max-w-[1500px] px-6 py-12 md:py-16">
      <div className="mb-8">
        <div className="micro text-gold mb-2">{t({ en: "World migration atlas", zh: "世界迁移图册" })}</div>
        <h1 className="display text-4xl md:text-6xl tracking-tightest leading-tight text-text">
          {t({ en: "The migration of centers, mapped.", zh: "把中心的迁移绘成图。" })}
        </h1>
        <p className="text-muted text-[16px] leading-relaxed max-w-2xl mt-4">
          {t({
            en: "Each arc is a generational hand-off — the moment one center transferred its operational role to the next. Filter by era to watch the pattern unfold; hover a node to read its dossier.",
            zh: "每一道弧线都是一次代际交棒——某一个中心把它的运营角色让渡给下一个的时刻。按时代筛选以观察模式展开；把鼠标停在节点上以读取其卷宗。",
          })}
        </p>
      </div>
      <MigrationMap />
    </section>
  );
}
