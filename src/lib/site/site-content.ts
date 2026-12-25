import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { database } from "@/lib/db/mongodb";
import { cleanHtml } from "@/lib/security/sanitize";
import { projects as staticProjects } from "@/data/project-data";
import { services as staticServices } from "@/data/service-data";
import { reviews as staticReviews } from "@/data/review-data";
import { faqs as staticFaqs } from "@/data/faq-data";
import { heroDefaults, type HeroSettings } from "@/lib/site/hero-defaults";

export const CONTENT_TAG = "site-content";

export type Service = {
  slug: string;
  title: string;
  image: string;
  intro: string;
  description: string;
  tags: string[];
  body: string;
  updatedAt?: string;
};

export type Project = {
  slug: string;
  name: string;
  image: string;
  bg: string;
  serviceSlugs: string[];
  summary: string;
  description: string;
  tags: string[];
  link: string;
  body: string;
  updatedAt?: string;
};

export type Review = {
  name: string;
  role: string;
  title: string;
  quote: string;
  rating: number;
  image: string;
  pos: string;
};
export type Faq = { q: string; a: string };
export type HeroCard = { image: string };

const fallbackHeroCards: HeroCard[] = [
  "rect-3.png",
  "rect-5.png",
  "rect-2.png",
  "rect-6.png",
  "rect-4.png",
].map((file) => ({ image: `/hero/${file}` }));

const fallbackReviews: Review[] = staticReviews.map((r) => ({ ...r }));
const fallbackFaqs: Faq[] = staticFaqs.map((f) => ({ ...f }));
const fallbackServices: Service[] = staticServices.map((s) => ({
  ...s,
  tags: [...s.tags],
  body: "",
}));
const fallbackProjects: Project[] = staticProjects.map((p) => ({
  ...p,
  serviceSlugs: [...p.serviceSlugs],
  summary: "",
  description: "",
  tags: [],
  link: "",
  body: "",
}));
const DEFAULT_BG = "bg-[#141414]";

const strings = (value: unknown) =>
  Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : [];
const str = (value: unknown) => (typeof value === "string" ? value : "");
const iso = (value: unknown) => (value instanceof Date ? value.toISOString() : undefined);

export async function getHeroCards(): Promise<HeroCard[]> {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("hours");
  try {
    const db = await database();
    const exists = await db.listCollections({ name: "hero" }, { nameOnly: true }).hasNext();
    if (!exists) return fallbackHeroCards;
    const docs = await db
      .collection("hero")
      .find({ published: true, image: { $type: "string", $ne: "" } })
      .sort({ order: 1, createdAt: 1 })
      .limit(6)
      .toArray();
    return docs.map((doc) => ({ image: str(doc.image) }));
  } catch (error) {
    console.error("[content] hero fallback:", error instanceof Error ? error.message : error);
    return fallbackHeroCards;
  }
}

export async function getHeroSettings(): Promise<HeroSettings> {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("hours");
  try {
    const doc = await (await database()).collection("site_settings").findOne({ key: "hero" });
    return { ...heroDefaults, ...(doc?.content ?? {}) };
  } catch {
    return heroDefaults;
  }
}

// Content comes from MongoDB (edited in /admin). An unseeded or unreachable database falls back to the built-in
// content so the site never goes blank. Invalidated by revalidateTag(CONTENT_TAG) whenever the admin saves.
export async function getServices(): Promise<Service[]> {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("hours");
  try {
    const col = (await database()).collection("services");
    if ((await col.estimatedDocumentCount()) === 0) return fallbackServices;
    const docs = await col.find({ published: true }).sort({ createdAt: 1 }).toArray();
    return docs.map((d) => ({
      slug: str(d.slug),
      title: str(d.title),
      image: str(d.image),
      intro: str(d.intro),
      description: str(d.description),
      tags: strings(d.tags),
      body: cleanHtml(str(d.body)),
      updatedAt: iso(d.updatedAt),
    }));
  } catch (error) {
    console.error("[content] services fallback:", error instanceof Error ? error.message : error);
    return fallbackServices;
  }
}

export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("hours");
  try {
    const col = (await database()).collection("projects");
    if ((await col.estimatedDocumentCount()) === 0) return fallbackProjects;
    const docs = await col.find({ published: true }).sort({ createdAt: 1 }).toArray();
    return docs.map((d) => ({
      slug: str(d.slug),
      name: str(d.name),
      image: str(d.image),
      bg: str(d.bg) || fallbackProjects.find((p) => p.slug === d.slug)?.bg || DEFAULT_BG,
      serviceSlugs: strings(d.serviceSlugs),
      summary: str(d.summary),
      description: str(d.description),
      tags: strings(d.tags),
      link: str(d.link),
      body: cleanHtml(str(d.body)),
      updatedAt: iso(d.updatedAt),
    }));
  } catch (error) {
    console.error("[content] projects fallback:", error instanceof Error ? error.message : error);
    return fallbackProjects;
  }
}

export async function getReviews(): Promise<Review[]> {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("hours");
  try {
    const col = (await database()).collection("reviews");
    if ((await col.estimatedDocumentCount()) === 0) return fallbackReviews;
    const docs = await col.find({ published: true }).sort({ order: 1, createdAt: 1 }).toArray();
    return docs.map((d) => ({
      name: str(d.name),
      role: str(d.role),
      title: str(d.title),
      quote: str(d.quote),
      rating: typeof d.rating === "number" ? Math.min(5, Math.max(1, Math.round(d.rating))) : 5,
      image: str(d.image),
      pos: str(d.pos) || "50% 25%",
    }));
  } catch (error) {
    console.error("[content] reviews fallback:", error instanceof Error ? error.message : error);
    return fallbackReviews;
  }
}

export async function getFaqs(): Promise<Faq[]> {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("hours");
  try {
    const col = (await database()).collection("faqs");
    if ((await col.estimatedDocumentCount()) === 0) return fallbackFaqs;
    const docs = await col.find({ published: true }).sort({ order: 1, createdAt: 1 }).toArray();
    return docs.map((d) => ({ q: str(d.question), a: str(d.answer) }));
  } catch (error) {
    console.error("[content] faqs fallback:", error instanceof Error ? error.message : error);
    return fallbackFaqs;
  }
}
