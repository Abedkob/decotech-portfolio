"use client";
import { useState } from "react";
import Image from "next/image";

interface PlaceholderProps {
  ratio?: string;
  label?: string;
  className?: string;
  fill?: boolean;
  priority?: boolean;
  /** When provided, renders a real next/image. Falls back to toned block on error. */
  src?: string;
  sizes?: string;
}

export default function Placeholder({
  ratio = "16/9",
  label = "Image",
  className = "",
  fill = false,
  priority = false,
  src,
  sizes,
}: PlaceholderProps) {
  const [errored, setErrored] = useState(false);

  const defaultSizes = fill ? "100vw" : "(max-width: 768px) 100vw, 50vw";

  /* Toned background — visible while image loads or on error */
  const tone = (
    <div
      className="absolute inset-0"
      style={{ background: "rgba(26,24,21,0.06)" }}
    />
  );

  /* Label block — shown only when there is no image at all */
  const label_block = (
    <div
      className="absolute inset-0 flex items-center justify-center"
      style={{ background: "rgba(26,24,21,0.06)", border: "1px solid var(--hairline)" }}
    >
      <span
        style={{
          fontFamily: "var(--font-jetbrains-mono)",
          fontSize: "11px",
          letterSpacing: "0.08em",
          color: "var(--muted)",
          textTransform: "uppercase",
        }}
      >
        {label}{!fill && ` — ${ratio}`}
      </span>
    </div>
  );

  const wrapFill = (children: React.ReactNode) => (
    <div className={`relative w-full h-full ${className}`}>{children}</div>
  );

  const wrapRatio = (children: React.ReactNode) => {
    const [w, h] = ratio.split("/").map(Number);
    return (
      <div
        className={`relative w-full overflow-hidden ${className}`}
        style={{ paddingTop: `${(h / w) * 100}%` }}
      >
        {children}
      </div>
    );
  };

  /* ── Real image ──────────────────────────────────────── */
  if (src && !errored) {
    const children = (
      <>
        {tone}
        <Image
          src={src}
          alt={label}
          fill
          unoptimized
          priority={priority}
          sizes={sizes ?? defaultSizes}
          style={{ objectFit: "cover", position: "absolute", inset: 0, width: "100%", height: "100%" }}
          onError={() => setErrored(true)}
        />
      </>
    );
    return fill ? wrapFill(children) : wrapRatio(children);
  }

  return fill ? wrapFill(label_block) : wrapRatio(label_block);
}
