"use client";
import { useEffect, useRef } from "react";
import Placeholder from "@/components/Placeholder";
import { processImages } from "@/data/images";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/translations";

export default function Process() {
  const { lang, isRTL } = useLanguage();
  const t = translations[lang].process;

  const sectionRef = useRef<HTMLElement>(null);

  const MONO: React.CSSProperties = {
    fontFamily: "var(--font-jetbrains-mono)",
    fontSize: "12px",
    letterSpacing: isRTL ? "0" : "0.08em",
    color: "var(--muted)",
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    (async () => {
      const [{ default: gsap }, { default: ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".process-reveal",
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
          }
        );
      }, sectionRef);

      return () => ctx.revert();
    })();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="px-6 md:px-12 py-24 md:py-32"
      style={{ borderTop: "1px solid var(--hairline)" }}
    >
      <p style={MONO} className="process-reveal mb-12">{t.label}</p>

      <div
        aria-hidden="true"
        style={{ width: "100%", height: "1px", background: "var(--hairline)", marginBottom: "48px" }}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
        {t.items.map((step, i) => (
          <div
            key={step.id}
            className="img-scale-group process-reveal"
            style={{ cursor: "default", borderTop: "1px solid var(--hairline)", paddingTop: "20px" }}
          >
            <div className="img-scale-wrap" style={{ marginBottom: "20px" }}>
              <div className="img-scale-inner">
                <Placeholder
                  ratio="3/4"
                  label={step.title}
                  src={processImages[i]}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: "14px", marginBottom: "8px" }}>
              <span style={MONO}>{step.id}</span>
              <h3
                style={{
                  fontFamily: "var(--font-space-grotesk)",
                  fontSize: "clamp(16px, 2vw, 20px)",
                  fontWeight: 500,
                  letterSpacing: isRTL ? "0" : "0",
                  color: "var(--ink)",
                }}
              >
                {step.title}
              </h3>
            </div>
            <p style={{ fontSize: "13px", lineHeight: 1.65, color: "var(--muted)" }}>
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
