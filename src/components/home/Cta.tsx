"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Condensed from "@/components/shared/Condensed";

// Widths are the Figma text widths; the bold font is squeezed to fit them.
const items = [
  { label: "UX UI Design", w: 196 },
  { label: "Web Development", w: 277 },
  { label: "Digital Marketing", w: 263 },
  { label: "Graphic Designing", w: 281 },
];
const STAR = 29;
const GAP = 22;
const SET_WIDTH = items.reduce((sum, i) => sum + STAR + GAP + i.w + GAP, 0);
const SPEED = 80; // px per second

function Star({ className }: { className: string }) {
  return (
    <svg
      width={STAR}
      height={STAR}
      viewBox="0 0 30 30"
      className={className}
      fill="currentColor"
      aria-hidden
    >
      <path d="M15 0C15.6 8.6 21.4 14.4 30 15C21.4 15.6 15.6 21.4 15 30C14.4 21.4 8.6 15.6 0 15C8.6 14.4 14.4 8.6 15 0Z" />
    </svg>
  );
}

function Ribbon({
  rotate,
  reverse,
  className,
  starClass,
}: {
  rotate: number;
  reverse?: boolean;
  className: string;
  starClass: string;
}) {
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        track.current,
        { x: reverse ? -SET_WIDTH : 0 },
        { x: reverse ? 0 : -SET_WIDTH, duration: SET_WIDTH / SPEED, ease: "none", repeat: -1 },
      );
    },
    { scope: track },
  );

  const set = [...items, ...items, ...items, ...items];

  return (
    <div
      className={`absolute left-1/2 top-6.25 flex h-24.5 w-[max(1638px,120%)] max-w-none -translate-x-1/2 items-center overflow-hidden ${className}`}
      style={{ rotate: `${rotate}deg` }}
    >
      <div ref={track} className="flex w-max items-center pl-6">
        {set.map((it, i) => (
          <div
            key={i}
            className="flex shrink-0 items-center"
            style={{ gap: GAP, paddingRight: GAP }}
          >
            <Star className={starClass} />
            <span
              className="block text-[41.667px] font-extrabold leading-12.5"
              style={{ width: it.w }}
            >
              <Condensed scale={0.78}>{it.label}</Condensed>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Cta() {
  return (
    <section id="contact" className="force-dark w-full overflow-hidden bg-background pb-10 pt-25">
      <div className="mx-auto flex w-full flex-col items-center gap-17.5">
        <div className="flex flex-col items-center gap-11.75 px-6">
          <div className="flex flex-col items-center gap-5">
            <p className="text-[18px] font-normal leading-5.25 text-foreground">
              <span className="text-accent">{"//"}</span> Reviews
            </p>
            <h2 className="flex flex-col items-center text-center text-[clamp(56px,6.94vw,100px)] font-extrabold uppercase leading-none tracking-heading text-foreground">
              <Condensed scale={0.66} center>
                Ready to Start
              </Condensed>
              <Condensed scale={0.66} center>
                Your Project?
              </Condensed>
            </h2>
          </div>
          <a
            href="mailto:hello@example.com"
            className="group flex h-40.375 w-[558.87px] max-w-full items-center justify-center gap-[clamp(24px,5vw,69px)] rounded-[101px] border border-black bg-white px-[clamp(24px,5vw,69px)] py-11.5 text-black"
          >
            <span className="whitespace-nowrap text-[clamp(32px,4vw,57.82px)] font-bold leading-17.25">
              Book a Call
            </span>
            <svg
              width="67"
              height="43"
              viewBox="0 0 67 43"
              fill="none"
              className="h-auto w-[clamp(36px,4.6vw,67px)] shrink-0 transition-transform duration-300 group-hover:translate-x-2"
              aria-hidden
            >
              <path
                d="M28.9107 18.3989C27.314 18.399 26.0196 19.6933 26.0196 21.29C26.0196 22.8867 27.314 24.1811 28.9107 24.1811L28.9107 21.29L28.9107 18.3989ZM28.9107 21.29L28.9107 24.1811L63.6038 24.1811L63.6038 21.29L63.6038 18.3989L28.9107 18.3989L28.9107 21.29ZM65.6481 23.3343C66.7771 22.2053 66.7771 20.3748 65.6481 19.2457L47.2493 0.846949C46.1203 -0.282091 44.2897 -0.282091 43.1607 0.846949C42.0316 1.97599 42.0316 3.80653 43.1607 4.93557L59.5152 21.29L43.1607 37.6445C42.0316 38.7735 42.0316 40.6041 43.1607 41.7331C44.2897 42.8622 46.1203 42.8622 47.2493 41.7331L65.6481 23.3343Z"
                fill="currentColor"
              />
              <path
                d="M2.89111 21.29H17.3466"
                stroke="currentColor"
                strokeWidth="5.78218"
                strokeLinecap="round"
              />
            </svg>
          </a>
        </div>

        <div className="relative h-69.75 w-full">
          <Ribbon rotate={5} className="bg-white text-black" starClass="text-black" />
          <Ribbon rotate={-5} reverse className="bg-accent text-white" starClass="text-dot" />
          <div className="pointer-events-none absolute inset-y-0 left-0 w-129 max-w-[35%] bg-gradient-to-r from-background to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-129 max-w-[35%] bg-gradient-to-l from-background to-transparent" />
        </div>
      </div>
    </section>
  );
}
