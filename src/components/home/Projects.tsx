"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import SafeImage from "@/components/shared/SafeImage";
import Link from "next/link";
import gsap from "gsap";
import Condensed from "@/components/shared/Condensed";
import { RollButton } from "@/components/layout/Header";
import type { Project, Service } from "@/lib/site/site-content";

const CARD = 589.78;
const GAP = 60;
const CONTENT = 1240;

function ArrowUpRight() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
      <path
        d="M0.571071 22.9925C-0.190328 23.7539 -0.190328 24.9883 0.571071 25.7497C1.33247 26.5111 2.56694 26.5111 3.32834 25.7497L1.94971 24.3711L0.571071 22.9925ZM1.94971 24.3711L3.32834 25.7497L25.7497 3.32835L24.3711 1.94971L22.9925 0.571074L0.571071 22.9925L1.94971 24.3711ZM26.3208 1.94971C26.3208 0.872929 25.4479 2.55471e-05 24.3711 2.47041e-05L6.82392 2.4957e-05C5.74714 2.42827e-05 4.87424 0.872929 4.87424 1.94971C4.87424 3.02649 5.74714 3.8994 6.82392 3.8994L22.4214 3.8994L22.4214 19.4969C22.4214 20.5737 23.2943 21.4466 24.3711 21.4466C25.4479 21.4466 26.3208 20.5737 26.3208 19.4969L26.3208 1.94971Z"
        fill="#E54B1C"
      />
    </svg>
  );
}

function LeftArrow() {
  return (
    <svg width="31" height="22" viewBox="0 0 31 22" fill="none" aria-hidden>
      <path
        d="M19.2857 9.09145C20.0747 9.09145 20.7143 9.73104 20.7143 10.52C20.7143 11.309 20.0747 11.9486 19.2857 11.9486V10.52V9.09145ZM19.2857 10.52V11.9486H1.42856V10.52V9.09145H19.2857V10.52ZM0.418411 11.5302C-0.139482 10.9723 -0.139482 10.0678 0.418411 9.50987L9.50978 0.418494C10.0677 -0.139398 10.9722 -0.139398 11.5301 0.418494C12.088 0.976386 12.088 1.88091 11.5301 2.4388L3.44887 10.52L11.5301 18.6012C12.088 19.1591 12.088 20.0637 11.5301 20.6215C10.9722 21.1794 10.0677 21.1794 9.50978 20.6215L0.418411 11.5302Z"
        fill="black"
      />
      <path d="M27.1433 10.52H23.5719" stroke="black" strokeWidth="2.85714" strokeLinecap="round" />
    </svg>
  );
}

export default function Projects({
  projects,
  services,
}: {
  projects: Project[];
  services: Service[];
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const goTo = useCallback((i: number, animate = true) => {
    const vw = viewport.current?.clientWidth ?? 0;
    const cardWidth = track.current?.firstElementChild?.getBoundingClientRect().width ?? CARD;
    const startX = Math.max(24, (vw - CONTENT) / 2);
    gsap.to(track.current, {
      x: startX - i * (cardWidth + GAP),
      duration: animate ? 0.7 : 0,
      ease: "power3.out",
      overwrite: true,
    });
  }, []);

  useEffect(() => {
    goTo(index, false);
    const onResize = () => goTo(index, false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [index, goTo]);

  const step = (d: number) => {
    const next = Math.min(projects.length - 1, Math.max(0, index + d));
    setIndex(next);
    goTo(next);
  };

  return (
    <section id="projects" className="force-dark w-full bg-background">
      <div className="flex w-full flex-col items-center gap-15 py-25">
        <div className="flex w-full max-w-310 flex-col gap-5 px-6 lg:px-0">
          <p className="text-[18px] font-normal leading-5.25 text-foreground">
            <span className="text-accent">{"//"}</span> Book a call
          </p>
          <div className="flex flex-wrap items-center justify-between gap-6">
            <h2 className="max-w-162.5 text-section font-extrabold uppercase leading-[0.86] tracking-heading text-foreground">
              <Condensed scale={0.7}>Our Featured</Condensed>
              <br />
              <Condensed scale={0.7}>Projects</Condensed>
            </h2>
            <RollButton href="/case-studies">View All</RollButton>
          </div>
        </div>

        <div ref={viewport} className="w-full overflow-hidden">
          <div ref={track} className="flex w-max" style={{ gap: GAP }}>
            {projects.map((p, i) => (
              <article
                key={`${p.name}-${i}`}
                className="flex w-[min(589.78px,calc(100vw-48px))] shrink-0 flex-col gap-7.75"
              >
                <Link
                  href={`/projects/${p.slug}`}
                  className="group flex flex-col gap-7.75 rounded-tile focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                  aria-label={`View ${p.name} project`}
                >
                  <div
                    className={`relative aspect-[589.78/438.68] w-full overflow-hidden rounded-tile ${p.bg}`}
                  >
                    <SafeImage
                      src={p.image}
                      alt={`${p.name} project`}
                      sizes="590px"
                      className="h-full w-full"
                      imageClassName="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col gap-4.875">
                    <div className="flex items-center justify-between">
                      <h3 className="text-[39px] font-medium leading-11.75 text-foreground">
                        {p.name}
                      </h3>
                      <ArrowUpRight />
                    </div>
                    <p className="text-[23.4px] font-normal leading-7 text-foreground">
                      {services
                        .filter((s) => p.serviceSlugs.includes(s.slug))
                        .map((s) => s.title)
                        .join(", ")}
                    </p>
                    <div className="flex flex-wrap gap-4.875">
                      {p.serviceSlugs.slice(0, 2).map((slug) => (
                        <span
                          key={slug}
                          className="rounded-full border border-foreground px-4.875 py-[11.7px] text-[17.5px] font-medium uppercase leading-5.25 text-foreground"
                        >
                          {services.find((s) => s.slug === slug)?.title}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-label="Previous project"
            onClick={() => step(-1)}
            disabled={index === 0}
            className="flex h-12.5 w-12.5 items-center justify-center rounded-full bg-mist transition-opacity disabled:opacity-40"
          >
            <LeftArrow />
          </button>
          <button
            type="button"
            aria-label="Next project"
            onClick={() => step(1)}
            disabled={index === projects.length - 1}
            className="flex h-12.5 w-12.5 items-center justify-center rounded-full bg-mist transition-opacity disabled:opacity-40"
          >
            <span className="-scale-x-100">
              <LeftArrow />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
