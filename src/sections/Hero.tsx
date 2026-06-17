"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { heroImage } from "@/data/images";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/translations";

export default function Hero() {
  const { lang, isRTL } = useLanguage();
  const t = translations[lang].hero;

  const linesRef = useRef<(HTMLSpanElement | null)[]>([]);

  const MONO: React.CSSProperties = {
    fontFamily: "var(--font-jetbrains-mono)",
    fontSize: "12px",
    letterSpacing: isRTL ? "0" : "0.08em",
    color: "var(--muted)",
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    (async () => {
      const { default: gsap } = await import("gsap");
      gsap.fromTo(
        linesRef.current,
        { clipPath: "inset(0 0 100% 0)", y: 24 },
        {
          clipPath: "inset(0 0 0% 0)",
          y: 0,
          duration: 0.9,
          stagger: 0.13,
          ease: "power3.out",
          delay: 0.2,
        }
      );
    })();
  }, [lang]);

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-end px-6 md:px-12 pb-16 pt-32"
      style={{ position: "relative", overflow: "hidden" }}
    >
      {/* Full-bleed background image */}
      <Image
        src={heroImage}
        alt="Decotech architecture studio"
        fill
        priority
        sizes="100vw"
        style={{ objectFit: "cover", zIndex: 0 }}
      />

      {/* Paper scrim — keeps ink text legible over any photo */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          background: "rgba(242, 241, 236, 0.62)",
        }}
      />

      {/* Text content */}
      <div style={{ position: "relative", zIndex: 2 }}>
        <p style={MONO} className="mb-8">{t.eyebrow}</p>

        <h1
          className="mb-10"
          style={{ margin: 0, padding: 0, fontWeight: "inherit", fontSize: "inherit" }}
        >
          {t.lines.map((line, i) => (
            <div key={i} style={{ overflow: "hidden" }}>
              <span
                ref={(el) => { linesRef.current[i] = el; }}
                style={{
                  display: "block",
                  fontFamily: "var(--font-space-grotesk)",
                  fontSize: "clamp(40px, 8vw, 96px)",
                  fontWeight: 500,
                  letterSpacing: isRTL ? "0" : "-0.02em",
                  lineHeight: 1.05,
                  color: "var(--ink)",
                }}
              >
                {line}
              </span>
            </div>
          ))}
        </h1>

        <p
          className="max-w-sm"
          style={{
            fontFamily: "var(--font-space-grotesk)",
            fontSize: "15px",
            lineHeight: 1.65,
            color: "var(--muted)",
          }}
        >
          {t.tagline}
        </p>
      </div>
    </section>
  );
}
