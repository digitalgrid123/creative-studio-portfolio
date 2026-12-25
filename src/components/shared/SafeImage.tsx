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
  const [status, setStatus] = useState<"loading" | "loaded" | "error">(src ? "loading" : "error");
  const imageRef = useRef<HTMLImageElement>(null);

  // An image already in the browser cache can finish before React attaches onLoad.
  useEffect(() => {
    const img = imageRef.current;
    if (img?.complete) setStatus(img.naturalWidth > 0 ? "loaded" : "error");
  }, []);

  return (
    <span
      className={`${className.includes("absolute") ? "" : "relative"} block overflow-hidden ${className}`}
      style={style}
      aria-busy={status === "loading" || undefined}
    >
      {status === "error" ? (
        <span
          role={alt ? "img" : undefined}
          aria-label={alt ? `${alt} (image unavailable)` : undefined}
          aria-hidden={alt ? undefined : true}
          className="image-skeleton absolute inset-0 flex flex-col items-center justify-center gap-2 p-3 text-center text-xs font-medium text-foreground/45"
        >
          <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="m21 15-5-5L5 21" />
          </svg>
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
      {status !== "error" && (
        <span
          aria-hidden="true"
          className={`image-skeleton pointer-events-none absolute inset-0 ${status === "loaded" ? "is-done" : ""}`}
        >
          {status === "loading" && <span className="image-skeleton-sweep absolute inset-0" />}
        </span>
      )}
    </span>
  );
}
