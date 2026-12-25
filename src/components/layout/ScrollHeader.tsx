"use client";

import { useEffect, useRef, useState } from "react";

export default function ScrollHeader({ children }: { children: React.ReactNode }) {
  const [hidden, setHidden] = useState(false);
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      if (currentY < 100) {
        setHidden(false);
        lastY = currentY;
      } else if (Math.abs(currentY - lastY) >= 8) {
        const hasFocus = container.current?.contains(document.activeElement);
        setHidden(currentY > lastY && !hasFocus);
        lastY = currentY;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      ref={container}
      inert={hidden}
      className={`fixed left-1/2 top-6 z-50 w-[min(1240px,calc(100%-48px))] -translate-x-1/2 transition-[translate,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${hidden ? "-translate-y-[calc(100%+2rem)] opacity-0" : "translate-y-0 opacity-100"}`}
    >
      {children}
    </div>
  );
}
