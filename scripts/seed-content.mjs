import { setServers } from "node:dns";
import fs from "node:fs";
import path from "node:path";
import { MongoClient } from "mongodb";

if (process.env.MONGODB_DNS_SERVERS)
  setServers(
    process.env.MONGODB_DNS_SERVERS.split(",")
      .map((x) => x.trim())
      .filter(Boolean),
  );
const { MONGODB_URI, MONGODB_DB } = process.env;
if (!MONGODB_URI || !MONGODB_DB) throw new Error("Set MONGODB_URI and MONGODB_DB.");

const slugify = (v) =>
  v
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
const names = {
  "Digi Road": "A digital platform built to make road services simple to find and use.",
  Pai: "A refined product experience with a clear identity and a sharp interface.",
  SFS: "A complete web presence combining marketing, design and development.",
  "Dash Board": "A data-rich dashboard designed to keep complex information easy to scan.",
};

const services = [
  {
    slug: "ux-ui-design",
    title: "UX UI Design",
    image: "/services/ux-ui-design.png",
    intro: "Thoughtful digital experiences that make your product clear, intuitive, and memorable.",
    description:
      "From the first idea to the final interface, we shape experiences around the people who use them. We bring structure to complex journeys and turn them into purposeful, approachable designs.",
    tags: ["Wire Frame", "Branding", "Prototype", "User Persona", "Quality control"],
  },
  {
    slug: "web-development",
    title: "Web Development",
    image: "/services/web-development.png",
    intro:
      "Digital experiences built to work beautifully across screens and grow with your business.",
    description:
      "We turn ideas and designs into responsive websites and applications. Every build brings together considered interactions, dependable functionality, and a focus on the people using it.",
    tags: ["E-commerce Solutions", "Front-End", "Back-End", "Web Application", "App Application"],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    image: "/services/digital-marketing.png",
    intro: "Creative digital marketing that helps your brand reach the right people.",
    description:
      "We connect strategy, content, and data to help your business show up with purpose. Together, we explore the channels and messages that support your goals.",
    tags: [
      "On-Page SEO",
      "Content Marketing & Social Media",
      "Paid Advertising",
      "Data & Automation",
    ],
  },
  {
    slug: "graphic-designing",
    title: "Graphic Designing",
    image: "/services/graphic-designing.png",
    intro: "Distinctive visual design that brings your ideas and brand to life.",
    description:
      "From identity to everyday content, we create visual work that gives your brand a consistent voice. Each element is designed to communicate clearly and leave an impression.",
    tags: ["Motion Graphics", "Generative Asset Creation", "Logo Design", "Social Media Graphics"],
  },
].map((s) => ({ ...s, body: "", published: true }));

const projects = [
  {
    slug: "digi-road",
    name: "Digi Road",
    image: "/projects/digi-road.png",
    bg: "bg-[#c4c9c8]",
    serviceSlugs: ["ux-ui-design", "web-development", "digital-marketing"],
  },
  {
    slug: "pai",
    name: "Pai",
    image: "/projects/pai.png",
    bg: "bg-[#141414]",
    serviceSlugs: ["ux-ui-design", "web-development", "graphic-designing"],
  },
  {
    slug: "sfs",
    name: "SFS",
    image: "/projects/sfs.png",
    bg: "bg-[#0a1a10]",
    serviceSlugs: ["web-development", "digital-marketing", "graphic-designing"],
  },
  {
    slug: "dash-board",
    name: "Dash Board",
    image: "/projects/dash-board.png",
    bg: "bg-[#302740]",
    serviceSlugs: ["ux-ui-design", "web-development"],
  },
].map((p) => ({
  ...p,
  summary: names[p.name],
  body:
    "<h2>Overview</h2><p>" +
    names[p.name] +
    "</p><h2>Approach</h2><ul><li>Research and strategy</li><li>Design</li><li>Development</li></ul>",
  published: true,
}));

const templates = [
  {
    name: "Case study",
    kind: "project",
    body: "<h2>Overview</h2><p>What the project was and who it was for.</p><h2>Challenge</h2><p>The problem we set out to solve.</p><h2>Approach</h2><ul><li>Research</li><li>Design</li><li>Build</li></ul><h2>Result</h2><p>What changed for the client.</p>",
  },
  {
    name: "Service detail",
    kind: "service",
    body: "<h2>What we do</h2><p>Describe the service.</p><h2>How we work</h2><ol><li>Discover</li><li>Deliver</li></ol>",
  },
];

for (const t of templates) t.slug = slugify(t.name);

const client = new MongoClient(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
try {
  await client.connect();
  const db = client.db(MONGODB_DB);
  await db.collection("services").createIndex({ slug: 1 }, { unique: true });
  await db.collection("projects").createIndex({ slug: 1 }, { unique: true });
  await db.collection("templates").createIndex({ name: 1 });
  await db
    .collection("templates")
    .createIndex(
      { slug: 1 },
      { unique: true, partialFilterExpression: { slug: { $type: "string" } }, name: "slug_unique" },
    );
  const now = new Date();
  await db.collection("site_settings").updateOne(
    { key: "hero" },
    {
      $setOnInsert: {
        key: "hero",
        content: {
          heading: "We build the next",
          backgroundText: "HARRIVE",
          description: "The Creative Studio Engineering the Future of Digital",
          foundersText: "Loved by 500+\nFounders",
          reviewText: "13 Review",
          reviewRating: 5,
          sideText: "Grow Fast",
          avatar1: "",
          avatar2: "",
          avatar3: "",
          reviewImage: "",
        },
        createdAt: now,
        updatedAt: now,
      },
    },
    { upsert: true },
  );
  if (process.argv.includes("--hero-settings-only")) {
    console.log("Hero settings seeded (existing settings left untouched).");
  } else {
    // Initialize the hero only once; do not restore cards an editor later removes.
    const heroExists = await db.listCollections({ name: "hero" }, { nameOnly: true }).hasNext();
    if (!heroExists) {
      const cards = ["rect-3.png", "rect-5.png", "rect-2.png", "rect-6.png", "rect-4.png"];
      await db
        .collection("hero")
        .insertMany(
          cards.map((file, i) => ({
            name: `Hero card ${i + 1}`,
            image: `/hero/${file}`,
            published: true,
            order: (i + 1) * 10,
            createdAt: now,
            updatedAt: now,
          })),
        );
    }
    // Insert-only: re-running never overwrites content edited in the admin.
    for (const [name, docs, key] of [
      ["services", services, "slug"],
      ["projects", projects, "slug"],
      ["templates", templates, "name"],
    ]) {
      for (const doc of docs) {
        await db
          .collection(name)
          .updateOne(
            { [key]: doc[key] },
            { $setOnInsert: { ...doc, createdAt: now, updatedAt: now } },
            { upsert: true },
          );
      }
    }
    // Reviews and FAQ: inserted only into empty collections, so admin edits and deletions are never undone.
    const title = 'The "Peak Performance" UX Audit; Friction Detection; Conversion Lift.';
    const quote =
      "We finally stopped guessing why users were leaving. Our platform feels faster, smoother, and just works better and intuitively. The engagement metrics don’t lie. Our conversion rate is up 20%.";
    const reviews = [
      ["/reviews/wheat.jpg", "50% 0%", "Name Surname", "Founder of Company", 5],
      ["/reviews/red.jpg", "50% 20%", "Name Surname", "Founder of Company", 5],
      ["/reviews/sarah.png", "50% 25%", "Sarah J.", "Founder of EverGreen", 4],
      ["/reviews/blonde.jpg", "50% 25%", "Name Surname", "Founder of Company", 5],
      ["/reviews/forest.jpg", "50% 80%", "Name Surname", "Founder of Company", 5],
    ].map(([image, pos, name, role, rating], i) => ({
      name,
      role,
      title,
      quote,
      rating,
      image,
      pos,
      published: true,
      order: (i + 1) * 10,
    }));
    if ((await db.collection("reviews").estimatedDocumentCount()) === 0) {
      await db
        .collection("reviews")
        .insertMany(reviews.map((r) => ({ ...r, createdAt: now, updatedAt: now })));
    }
    const faqSource = fs.readFileSync(path.join(process.cwd(), "src/data/faq-data.ts"), "utf8");
    const faqs = [...faqSource.matchAll(/q: "(.*)",\s+a: "(.*)",/g)].map((m, i) => ({
      question: m[1],
      answer: m[2],
      published: true,
      order: (i + 1) * 10,
    }));
    if ((await db.collection("faqs").estimatedDocumentCount()) === 0) {
      await db
        .collection("faqs")
        .insertMany(faqs.map((f) => ({ ...f, createdAt: now, updatedAt: now })));
    }

    // Tags for projects that have none yet: the titles of their services.
    const titles = Object.fromEntries(services.map((x) => [x.slug, x.title]));
    for (const p of projects)
      await db
        .collection("projects")
        .updateOne(
          { slug: p.slug, tags: { $exists: false } },
          {
            $set: { tags: p.serviceSlugs.map((x) => titles[x]), link: "", description: p.summary },
          },
        );
    console.log("Content seeded (existing entries left untouched).");
  }
} finally {
  await client.close();
}
