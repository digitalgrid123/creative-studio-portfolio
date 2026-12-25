"use client";

import { useEffect, useState } from "react";
import SafeImage from "@/components/shared/SafeImage";
import type { HeroCard } from "@/lib/site/site-content";

const PAD = 25;
const positions = [
  { left: 360, top: 45, w: 409, h: 460 },
  { left: 0, top: 45, w: 409, h: 460 },
  { left: 280, top: 23, w: 409, h: 504 },
  { left: 80, top: 23, w: 409, h: 504 },
  { left: 180, top: 0, w: 409, h: 550 },
];
const sixPositions = [
  { left: 360, top: 45, w: 409, h: 460 },
  { left: 0, top: 45, w: 409, h: 460 },
  { left: 290, top: 28, w: 409, h: 494 },
  { left: 70, top: 28, w: 409, h: 494 },
  { left: 225, top: 0, w: 409, h: 550 },
  { left: 135, top: 0, w: 409, h: 550 },
];

export default function HeroCards({ cards }: { cards: HeroCard[] }) {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setInterval> | undefined;
    const update = () => {
      clearInterval(timer);
      if (!reducedMotion.matches && cards.length > 1) {
        timer = setInterval(() => setOffset((current) => (current + 1) % cards.length), 5000);
      }
    };
    update();
    reducedMotion.addEventListener("change", update);
    return () => {
      clearInterval(timer);
      reducedMotion.removeEventListener("change", update);
    };
  }, [cards.length]);

  return (
    <div
      aria-hidden
      className="absolute left-1/2 top-75 h-137.5 w-192.25 -translate-x-1/2 scale-[0.42] origin-top md:top-143 md:scale-100"
    >
      {cards.map((card, index) => {
        const slot = (index + offset) % cards.length;
        const position =
          cards.length === 6 ? sixPositions[slot] : positions[cards.length === 1 ? 4 : slot];
        return (
          <SafeImage
            key={`${card.image}-${index}`}
            src={card.image}
            alt=""
            className="absolute max-w-none transition-[left,top,width,height] duration-1000 ease-in-out motion-reduce:transition-none"
            sizes="459px"
            imageClassName="object-fill"
            style={{
              left: position.left - PAD,
              top: position.top - PAD,
              width: position.w + PAD * 2,
              height: position.h + PAD * 2,
              zIndex: slot,
            }}
          />
        );
      })}
    </div>
  );
}
