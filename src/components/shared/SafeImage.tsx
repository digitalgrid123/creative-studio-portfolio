"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

type Props = {
  src: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
  imageClassName?: string;
  imageStyle?: CSSProperties;
  sizes?: string;
  priority?: boolean;
  unoptimized?: boolean;
};

export default function SafeImage(props: Props) {
  return <ImageWithState key={props.src} {...props} />;
}

function ImageWithState({
  src,
  alt,
  className = "",
  style,
  imageClassName = "",
  imageStyle,
  sizes = "100vw",
  priority,
  unoptimized,
}: Props) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");
  const [slow, setSlow] = useState(false);
  const containerRef = useRef<HTMLSpanElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  // Lazy images should only start their delay when they approach the viewport.
  useEffect(() => {
    if (status !== "loading") return;
    const container = containerRef.current;
    if (!container) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const startTimer = () => {
      if (timer) return;
      timer = setTimeout(() => {
        if (!imageRef.current?.complete) setSlow(true);
      }, 300);
    };
    if (typeof IntersectionObserver === "undefined") {
      startTimer();
      return () => clearTimeout(timer);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startTimer();
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(container);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [status]);

  return (
    <span
      ref={containerRef}
      className={`${className.includes("absolute") ? "" : "relative"} block overflow-hidden ${className}`}
      style={style}
    >
      {status === "loading" && slow && (
        <span aria-hidden="true" className="image-skeleton absolute inset-0">
          <span className="image-skeleton-sweep absolute inset-0" />
        </span>
      )}
      {status === "error" ? (
        <span
          role={alt ? "img" : undefined}
          aria-label={alt ? `${alt} (image unavailable)` : undefined}
          aria-hidden={alt ? undefined : true}
          className="absolute inset-0 flex items-center justify-center bg-surface p-3 text-center text-xs font-medium text-foreground/60"
        >
          <span aria-hidden="true">Image unavailable</span>
        </span>
      ) : (
        <Image
          ref={imageRef}
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          unoptimized={unoptimized}
          draggable={false}
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
          className={imageClassName}
          style={imageStyle}
        />
      )}
    </span>
  );
}
