"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  useEffect(() => {
    // The admin scrolls inside its own panel; Lenis would swallow wheel and trackpad events there.
    if (pathname.startsWith("/admin")) return;
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    const pendingSection = sessionStorage.getItem("portfolio-scroll-section");
    if (window.location.pathname === "/" && pendingSection) {
      sessionStorage.removeItem("portfolio-scroll-section");
      requestAnimationFrame(() => {
        const target = document.getElementById(pendingSection);
        if (target) lenis.scrollTo(target, { immediate: true });
      });
    }

    const scrollToSection = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      if (!(event.target instanceof Element)) return;

      const link = event.target.closest<HTMLAnchorElement>('a[href^="#"], a[href^="/#"]');
      const href = link?.getAttribute("href");
      if (
        !href ||
        href === "#" ||
        href === "/#" ||
        link?.hasAttribute("download") ||
        (link?.target && link.target !== "_self")
      )
        return;

      const isHomeLink = href.startsWith("/#");
      const sectionId = href.slice(isHomeLink ? 2 : 1);
      if (isHomeLink && window.location.pathname !== "/") {
        event.preventDefault();
        event.stopPropagation();
        sessionStorage.setItem("portfolio-scroll-section", sectionId);
        router.push("/", { scroll: false });
        return;
      }

      const target = document.getElementById(sectionId);
      if (!target) return;

      event.preventDefault();
      event.stopPropagation();
      if (window.location.hash)
        history.replaceState(history.state, "", window.location.pathname + window.location.search);
      lenis.scrollTo(target);
    };

    document.addEventListener("click", scrollToSection, true);

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      document.removeEventListener("click", scrollToSection, true);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [pathname, router]);

  return <>{children}</>;
}
