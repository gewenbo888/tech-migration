import type { Bi } from "./i18n";

export type Era =
  | "ancient"      // pre-500 CE
  | "medieval"     // 500–1450 CE
  | "renaissance"  // 1450–1700
  | "industrial"   // 1700–1900
  | "modern"       // 1900–2000
  | "contemporary" // 2000–2030
  | "future";      // 2030+

export const ERA_META: Record<Era, { en: string; zh: string; range: string; tint: string }> = {
  ancient:      { en: "Antiquity",        zh: "古代",        range: "−3000 → 500 CE",  tint: "gold" },
  medieval:     { en: "Medieval",         zh: "中世纪",      range: "500 → 1450",       tint: "gold" },
  renaissance:  { en: "Mercantile",       zh: "商业革命",    range: "1450 → 1700",      tint: "gold" },
  industrial:   { en: "Industrial",       zh: "工业时代",    range: "1700 → 1900",      tint: "cyan" },
  modern:       { en: "Atomic & Digital", zh: "原子与数字",  range: "1900 → 2000",      tint: "cyan" },
  contemporary: { en: "Networked",        zh: "网络时代",    range: "2000 → 2030",      tint: "violet" },
  future:       { en: "Post-Geography",   zh: "后地理",      range: "2030 →",           tint: "violet" },
};

export type Section = { heading: Bi; body: Bi };

export type CityNode = {
  slug: string;
  name: Bi;          // canonical city name
  region: Bi;        // "Mesopotamia", "Mediterranean", "Pacific Rim"
  era: Era;          // primary era of dominance
  years: string;     // "c. 600 BCE — 539 BCE" — a label
  yearStart: number; // numeric for sorting / timeline (BCE negative)
  yearEnd: number;
  coords: { x: number; y: number }; // 0-100 on stylized world map (x: 0=west, 100=east; y: 0=north, 100=south)
  role: Bi;          // one-line role e.g. "First astronomical empire"
  kernel: Bi;        // 80-120 words core paragraph
  sections: Section[]; // Rise, Peak, Decline, What it gave the world
  layers: { layer: string; note: Bi }[]; // Energy / Information / Financial / Military / Computational / AI / Ideological
  figures: string[]; // figure slugs that emerged here
  related: string[]; // related city slugs
};

export type FigureNode = {
  slug: string;
  name: string;        // canonical
  nameZh?: string;
  born: string;        // "287–212 BCE" or "1942–"
  city: string;        // primary city slug (where their lineage ran)
  field: Bi;
  kernel: Bi;
  contribution: Bi;    // what they actually did
  lineage: Bi;         // mentors and successors
  significance: Bi;    // why they matter at civilization scale
  cities: string[];    // city slugs touched
  related: string[];   // figure slugs
};

export type TheoryNode = {
  slug: string;
  title: Bi;
  subtitle: Bi;
  kernel: Bi;
  body: Bi;          // long-form essay with \n\n paragraphs
  related: string[]; // city slugs + theory slugs
};

export type MigrationEdge = {
  from: string;
  to: string;
  era: Era;
  note?: Bi;
};
