"use client";
import { notFound } from "next/navigation";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { THEORY_BY_SLUG } from "@/data/theories";
import { CITY_BY_SLUG } from "@/data/cities";
import { THEORIES } from "@/data/theories";
import RelatedRail from "@/components/RelatedRail";
import Reveal from "@/components/Reveal";

export default function TheoryPage({ params }: { params: { slug: string } }) {
  const { t } = useLang();
  const th = THEORY_BY_SLUG[params.slug];
  if (!th) notFound();

  const paragraphs = t(th.body).split(/\n\n+/);

  // Split related into cities vs theories
  const relatedCities = th.related.filter((s) => CITY_BY_SLUG[s]);
  const relatedTheories = th.related.filter((s) => THEORIES.find((x) => x.slug === s));

  return (
    <article>
      <section className="border-b border-line">
        <div className="mx-auto max-w-[1500px] px-6 pt-12 pb-10 md:pt-16">
          <Link href="/theories" className="inline-block micro text-dim hover:text-violet transition-colors mb-6">
            ← {t({ en: "all theories", zh: "全部理论" })}
          </Link>
          <Reveal>
            <div className="micro text-violet mb-4">✠ {t({ en: "Theory · long form", zh: "理论 · 长文" })}</div>
            <h1 className="display text-[clamp(36px,6vw,84px)] leading-[0.97] tracking-tightest text-text mb-3 text-balance max-w-4xl">
              {t(th.title)}
            </h1>
            <p className="font-display italic text-xl md:text-2xl text-muted leading-snug max-w-3xl text-pretty">
              {t(th.subtitle)}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-[1500px] px-6 py-12 md:py-16 grid md:grid-cols-[1fr_280px] gap-12">
          <div className="space-y-7 max-w-3xl">
            <Reveal>
              <p className="font-display italic text-[20px] md:text-[22px] leading-snug text-text border-l-2 border-violet pl-5">
                {t(th.kernel)}
              </p>
            </Reveal>
            {paragraphs.map((p, i) => (
              <Reveal key={i} delay={Math.min(i * 0.05, 0.4)}>
                <p className="text-[16.5px] leading-[1.85] text-muted">{p}</p>
              </Reveal>
            ))}
          </div>
          <RelatedRail cities={relatedCities} theories={relatedTheories} />
        </div>
      </section>
    </article>
  );
}
