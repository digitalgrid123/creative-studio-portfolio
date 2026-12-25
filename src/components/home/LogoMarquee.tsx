"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import SafeImage from "@/components/shared/SafeImage";

// `adapt` logos are white-on-dark exports; they get flipped in light mode.
const logos = [
  { src: "/logos/mutine.png", alt: "Mutine", w: 109, adapt: true },
  { src: "/logos/club-creative.png", alt: "Club Creative", w: 151, adapt: true },
  { src: "/logos/woky.png", alt: "Woky", w: 104, adapt: false },
  { src: "/logos/astro.png", alt: "Astro", w: 164, adapt: true },
  { src: "/logos/liv.png", alt: "Liv", w: 70, adapt: false },
];

const CELL = 340;
const SPEED = 60; // px per second

export default function LogoMarquee() {
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = track.current;
      if (!el) return;
      const half = el.scrollWidth / 2;
      gsap.fromTo(el, { x: 0 }, { x: -half, duration: half / SPEED, ease: "none", repeat: -1 });
    },
    { scope: track },
  );

  // Two copies of (set x2) so the -50% loop is seamless on wide screens.
  const cells = [...logos, ...logos, ...logos, ...logos];

  return (
    <div id="clients" className="w-full overflow-hidden bg-background" aria-label="Clients">
      <div ref={track} className="flex w-max">
        {cells.map((l, i) => (
          <div
            key={i}
            className="-mx-px flex h-55 shrink-0 items-center justify-center border border-line bg-surface"
            style={{ width: CELL }}
          >
            <SafeImage
              src={l.src}
              alt={l.alt}
              className="shrink-0"
              style={{ width: l.w, height: 52 }}
              sizes={`${l.w}px`}
              imageClassName="object-contain"
              imageStyle={l.adapt ? { filter: "var(--logo-filter)" } : undefined}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
