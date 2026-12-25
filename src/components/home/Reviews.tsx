"use client";

import { useEffect, useRef, useState } from "react";
import SafeImage from "@/components/shared/SafeImage";
import gsap from "gsap";
import Condensed from "@/components/shared/Condensed";
import { RollButton } from "@/components/layout/Header";
import type { Review } from "@/lib/site/site-content";

// Heights of the five thumbnails around the active one (top to bottom).
const SLOT_HEIGHT = [50, 120, 222, 120, 50];

function Star({ filled }: { filled: boolean }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 12 12"
      fill="currentColor"
      className={filled ? "text-star" : "text-mist"}
      aria-hidden
    >
      <path d="M3.95215 3.62281L0.467731 4.15154L0.406016 4.16469C0.312592 4.19065 0.227423 4.24209 0.159208 4.31377C0.0909924 4.38544 0.0421745 4.47478 0.0177391 4.57266C-0.00669628 4.67054 -0.00587353 4.77345 0.0201233 4.87089C0.0461201 4.96833 0.0963594 5.0568 0.165711 5.12727L2.69 7.69892L2.0947 11.3315L2.0876 11.3943C2.08189 11.4955 2.10195 11.5964 2.14574 11.6867C2.18953 11.7771 2.25548 11.8536 2.33683 11.9085C2.41818 11.9634 2.51201 11.9947 2.60871 11.9992C2.70541 12.0036 2.80151 11.9811 2.88716 11.9339L6.00348 10.2191L9.1127 11.9339L9.16731 11.9602C9.25746 11.9974 9.35543 12.0088 9.45118 11.9932C9.54692 11.9777 9.63699 11.9358 9.71215 11.8718C9.7873 11.8078 9.84484 11.724 9.87885 11.6291C9.91287 11.5341 9.92213 11.4314 9.9057 11.3315L9.30986 7.69892L11.8352 5.1267L11.8778 5.07811C11.9387 4.99967 11.9786 4.90575 11.9935 4.80591C12.0084 4.70608 11.9977 4.6039 11.9625 4.50979C11.9274 4.41567 11.8691 4.33299 11.7935 4.27016C11.7178 4.20733 11.6277 4.1666 11.5321 4.15212L8.04771 3.62281L6.4901 0.318938C6.44503 0.223214 6.37525 0.142606 6.28867 0.0862402C6.20209 0.029874 6.10217 0 6.0002 0C5.89824 0 5.79831 0.029874 5.71174 0.0862402C5.62516 0.142606 5.55538 0.223214 5.51031 0.318938L3.95215 3.62281Z" />
    </svg>
  );
}

export default function Reviews({ reviews }: { reviews: Review[] }) {
  const [active, setActive] = useState(Math.min(2, reviews.length - 1));
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const card = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(
      card.current,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" },
    );
  }, [active]);

  useEffect(() => {
    if (hovered || focused) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setTimeout> | undefined;
    const schedule = () => {
      clearTimeout(timer);
      if (!motion.matches) {
        timer = setTimeout(() => setActive((current) => (current + 1) % reviews.length), 7000);
      }
    };
    schedule();
    motion.addEventListener("change", schedule);
    return () => {
      clearTimeout(timer);
      motion.removeEventListener("change", schedule);
    };
  }, [active, hovered, focused, reviews.length]);

  const n = reviews.length;
  const slots = [-2, -1, 0, 1, 2].map((d) => (active + d + n) % n);
  const current = reviews[active];

  return (
    <section id="reviews" className="w-full bg-background">
      <div className="mx-auto flex w-full max-w-site flex-col gap-17.5 px-6 py-25 lg:px-gutter">
        <div className="flex flex-col gap-5">
          <p className="text-[18px] font-normal leading-5.25 text-foreground">
            <span className="text-accent">{"//"}</span> Reviews
          </p>
          <div className="flex flex-wrap items-center justify-between gap-6">
            <h2 className="max-w-162.5 text-section font-extrabold uppercase leading-[0.86] tracking-heading text-foreground">
              <Condensed scale={0.7}>By Technical</Condensed>
              <br />
              <Condensed scale={0.7}>Companies</Condensed>
            </h2>
            <RollButton href="#contact">Book a Call</RollButton>
          </div>
        </div>

        <div
          className="flex flex-col gap-6 lg:h-152.5 lg:flex-row lg:items-center"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocusCapture={() => setFocused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
          }}
        >
          <div className="flex w-full shrink-0 flex-row gap-2 overflow-x-auto lg:h-152.5 lg:w-72.5 lg:flex-col lg:overflow-hidden">
            {slots.map((idx, slot) => {
              const r = reviews[idx];
              const isActive = slot === 2;
              return (
                <button
                  key={slot}
                  type="button"
                  aria-label={`Show review ${idx + 1}`}
                  aria-pressed={isActive}
                  onClick={() => setActive(idx)}
                  className={`relative h-24 w-24 shrink-0 overflow-hidden rounded-tile transition-[height] duration-500 lg:h-[var(--slot-height)] lg:w-full ${
                    isActive ? "border border-accent" : ""
                  }`}
                  style={{ "--slot-height": `${SLOT_HEIGHT[slot]}px` } as React.CSSProperties}
                >
                  <SafeImage
                    src={r.image}
                    alt={`${r.name}, ${r.role}`}
                    sizes="320px"
                    className="h-full w-full"
                    imageClassName={`object-cover ${isActive ? "" : "scale-110 blur-[4px]"}`}
                    imageStyle={{ objectPosition: r.pos }}
                  />
                  {slot === 0 && <span className="absolute inset-0 bg-black/20" />}
                  {slot === 4 && <span className="absolute inset-0 bg-black/20" />}
                </button>
              );
            })}
          </div>

          <div
            ref={card}
            className="flex w-full flex-1 flex-col justify-between gap-10 rounded-tile border border-card-border bg-card p-6 lg:h-152.5 lg:min-h-152.5 lg:p-20"
          >
            <div className="mx-auto flex w-full max-w-191.5 flex-col gap-8">
              <h3 className="text-[clamp(32px,3.42vw,49.28px)] font-normal leading-[1.12] text-foreground">
                {current.title}
              </h3>
              <p className="text-2xl font-normal leading-[1.12] text-foreground">
                “{current.quote}”
              </p>
            </div>
            <div className="mx-auto flex w-full max-w-191.5 flex-wrap items-end justify-between gap-2.5">
              <div className="flex flex-col gap-1">
                <p className="text-2xl font-bold leading-9 text-foreground">{current.name}</p>
                <p className="text-lg font-normal leading-6.75 text-muted">{current.role}</p>
              </div>
              <div
                className="flex items-center gap-[3.9px]"
                aria-label={`${current.rating} out of 5`}
              >
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} filled={i < current.rating} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
