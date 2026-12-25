import Condensed from "@/components/shared/Condensed";
import Link from "next/link";
import { getServices } from "@/lib/site/site-content";
import SafeImage from "@/components/shared/SafeImage";

function ArrowUpRight() {
  return (
    <svg width="27" height="27" viewBox="0 0 27 27" fill="none" aria-hidden>
      <path
        d="M0.585825 23.5858C-0.195275 24.3668 -0.195275 25.6332 0.585825 26.4142C1.36682 27.1953 2.63322 27.1953 3.41422 26.4142L2.00002 25L0.585825 23.5858ZM27 2C27 0.8954 26.1046 0 25 0H7.00002C5.89542 0 5.00002 0.8954 5.00002 2C5.00002 3.1046 5.89542 4 7.00002 4H23V20C23 21.1046 23.8954 22 25 22C26.1046 22 27 21.1046 27 20V2ZM2.00002 25L3.41422 26.4142L26.4142 3.4142L25 2L23.5858 0.5858L0.585825 23.5858L2.00002 25Z"
        fill="#E5E7EB"
      />
    </svg>
  );
}

export default async function Services() {
  const services = await getServices();
  if (services.length === 0) return null;
  return (
    <section id="case-studies" className="w-full bg-background">
      <div className="mx-auto flex w-full max-w-site flex-col gap-17.5 px-6 py-25 lg:px-gutter">
        <div className="relative h-25 lg:h-42.75">
          <h2 className="text-[clamp(64px,13.8vw,198.7px)] font-extrabold uppercase leading-[0.86] tracking-heading text-foreground">
            <Condensed scale={0.64}>Expert Solutions</Condensed>
          </h2>
          <div className="absolute left-[246.8px] top-4 hidden -rotate-15 bg-accent px-6.25 py-2.5 shadow-[0_4px_10px_rgba(0,0,0,0.25)] lg:block">
            <span className="block text-[31px] font-bold uppercase leading-9.25 text-white">
              5 Star Services
            </span>
          </div>
        </div>

        <div className="flex flex-col">
          {services.map((s) => (
            <div key={s.title} className="flex flex-col gap-17.5 pb-17.5 last:pb-0">
              <div className="h-px w-full bg-divider" />
              <div className="flex flex-col items-center justify-between gap-10 xl:h-107.5 xl:flex-row">
                <div className="flex w-full min-w-0 flex-col gap-10 xl:w-152.75 xl:gap-16">
                  <h3 className="text-[clamp(44px,5.9vw,85px)] font-bold leading-[1.19] tracking-heading text-foreground">
                    <Condensed scale={0.7}>{s.title}</Condensed>
                  </h3>
                  <div className="flex flex-col gap-7">
                    <p className="text-[22px] font-semibold uppercase leading-6.5 text-foreground">
                      Services Included:
                    </p>
                    <ul className="flex flex-wrap gap-x-4 gap-y-3">
                      {s.tags.map((t) => (
                        <li
                          key={t}
                          className="rounded-full bg-accent px-5 py-3 text-lg font-medium uppercase leading-5.25 text-white"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <Link
                  href={`/services/${s.slug}`}
                  aria-label={`Explore ${s.title}`}
                  className="group relative block aspect-[578/430] w-full max-w-144.5 shrink-0 overflow-hidden rounded-panel border border-line focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  <SafeImage
                    src={s.image}
                    alt={s.title}
                    sizes="(max-width: 768px) 90vw, 578px"
                    className="h-full w-full"
                    imageClassName="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105"
                  />
                  <span className="absolute bottom-6 right-6 flex items-center gap-3">
                    <span
                      aria-hidden
                      className="translate-x-2 rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:translate-x-0 motion-reduce:transition-none"
                    >
                      Explore service
                    </span>
                    <span className="flex h-15.75 w-15.75 items-center justify-center rounded-full bg-dot transition-transform duration-300 motion-safe:group-hover:scale-110 motion-safe:group-focus-visible:scale-110">
                      <ArrowUpRight />
                    </span>
                  </span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
