export type IsoDate = `${number}-${number}-${number}`;

/** Optional 1200x675 (16:9) editorial hero photo for a post, stored under
 *  public/images/articles/ with a descriptive lowercase hyphenated filename.
 *  Shown below the article header and used for og:image, twitter:image and
 *  the Article JSON-LD image. Posts without one keep the site seal card. */
export type HeroImage = {
  /** Site path, e.g. "/images/articles/golden-retriever-dock-diving-lake.webp". */
  src: `/${string}`;
  alt: string;
  caption?: string;
};

export type Source = {
  title: string;
  publisher: string;
  url: string;
};

export type SectionLink = {
  href: string;
  label: string;
};

export type Section = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  links?: SectionLink[];
};

export type SiteLink = {
  href: string;
  label: string;
  description: string;
};

export type LifeStage = "puppy" | "adolescent" | "adult" | "senior" | "all";

export type StageInfo = {
  id: LifeStage;
  label: string;
  ages: string;
  title: string;
  description: string;
  milestone: string;
};

export type ArticleSlug =
  | "healthy-growth-puppy-feeding"
  | "crate-and-house-training"
  | "puppy-socialization"
  | "teething-and-mouthing"
  | "training-the-teenage-golden"
  | "exercise-while-growing"
  | "hip-and-elbow-clearances-at-24-months"
  | "weight-exercise-and-lean-living"
  | "grooming-and-shedding"
  | "eyes-and-pigmentary-uveitis"
  | "cancer-awareness-in-goldens"
  | "senior-comfort-and-mobility"
  | "quality-of-life-and-saying-goodbye"
  | "reading-a-health-clearance";

export type ChapterSlug =
  | "is-a-golden-right-for-you"
  | "breeder-or-rescue"
  | "reading-health-clearances"
  | "questions-and-red-flags"
  | "getting-the-home-ready"
  | "the-first-week"
  | "vet-visits-nutrition-and-growth"
  | "training-and-socialization"
  | "the-first-year-month-by-month"
  | "gotcha-day-start-a-chronicle";

export type Entry<Slug extends string> = {
  slug: Slug;
  title: string;
  summary: string;
  /** Search-result title (<= ~60 chars, brand included). Falls back to the page title. */
  metaTitle?: string;
  /** Search-result description (<= ~155 chars). Falls back to the summary. */
  metaDescription?: string;
  reviewed: IsoDate;
  readingMinutes: number;
  sections: Section[];
  sources: Source[];
  links?: SiteLink[];
};

export type ArticleFaq = { question: string; answer: string };

export type Article = Entry<ArticleSlug> & {
  stage: LifeStage;
  faqs?: ArticleFaq[];
  related?: ArticleSlug[];
  /** Optional editorial hero photo (see HeroImage). */
  heroImage?: HeroImage;
};

export type ChapterCta = {
  title?: string;
  text: string;
  action?: string;
};

export type GuideChapter = Entry<ChapterSlug> & {
  chapter: number;
  healthNote: boolean;
  library?: ArticleSlug[];
  cta?: ChapterCta;
};

export type ChecklistGroup = {
  heading: string;
  items: string[];
};

export type HistorySlug =
  | "origins-in-the-scottish-highlands"
  | "recognition-in-britain"
  | "arrival-in-north-america"
  | "the-golden-retriever-club-of-america"
  | "notable-goldens-and-milestones"
  | "guisachan-gatherings";

/** A historical image is included only when a Wikimedia Commons file page
 *  explicitly marks it as public domain (e.g. PD-old, or a US federal
 *  government work via NARA). The caption shows credit, a source link, and
 *  the license, as required by the History section spec. */
export type HistoryImage = {
  src: string;
  alt: string;
  credit: string;
  sourceUrl: string;
  sourceLabel: string;
  license: string;
};

export type HistoryPage = Entry<HistorySlug> & {
  era: string;
  image?: HistoryImage;
};
