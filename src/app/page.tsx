import Booking from "@/components/home/Booking";
import Cta from "@/components/home/Cta";
import Footer from "@/components/layout/Footer";
import Faq from "@/components/home/Faq";
import Header from "@/components/layout/Header";
import Hero from "@/components/home/Hero";
import Innovate from "@/components/home/Innovate";
import LogoMarquee from "@/components/home/LogoMarquee";
import Projects from "@/components/home/Projects";
import Reviews from "@/components/home/Reviews";
import Services from "@/components/home/Services";
import TrustedBy from "@/components/home/TrustedBy";
import type { Metadata } from "next";
import {
  getFaqs,
  getHeroCards,
  getHeroSettings,
  getProjects,
  getReviews,
  getServices,
} from "@/lib/site/site-content";
import { OG_IMAGE, SITE_NAME, jsonLd } from "@/lib/site/seo";

// Built from the live services, so the description follows whatever is published in the admin.
export async function generateMetadata(): Promise<Metadata> {
  const names = (await getServices()).map((s) => s.title);
  const list =
    names.length > 1
      ? `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`
      : (names[0] ?? "design and development");
  const title = `${SITE_NAME} | Creative Studio for Design, Development & Marketing`;
  const description = `${SITE_NAME} is a creative studio offering ${list}. We design and build websites, brands and campaigns that help companies grow.`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: "/" },
    openGraph: { type: "website", url: "/", title, description, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}

export default async function Home() {
  const [projects, services, reviews, faqs, heroCards, heroSettings] = await Promise.all([
    getProjects(),
    getServices(),
    getReviews(),
    getFaqs(),
    getHeroCards(),
    getHeroSettings(),
  ]);
  return (
    <main className="relative">
      {faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLd({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            }),
          }}
        />
      )}
      <Header />
      <Hero cards={heroCards} settings={heroSettings} />
      <LogoMarquee />
      <Innovate />
      <Services />
      {projects.length > 0 && <Projects projects={projects} services={services} />}
      {reviews.length > 0 && <Reviews reviews={reviews} />}
      <TrustedBy />
      {faqs.length > 0 && <Faq faqs={faqs} />}
      <Cta />
      <div className="force-dark bg-background text-foreground">
        <Booking />
        <Footer />
      </div>
    </main>
  );
}
