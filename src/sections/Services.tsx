"use client";
import { useEffect, useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/translations";

export default function Services() {
  const { lang, isRTL } = useLanguage();
  const t = translations[lang].services;

  const sectionRef = useRef<HTMLElement>(null);

  const MONO: React.CSSProperties = {
    fontFamily: "var(--font-jetbrains-mono)",
    fontSize: "12px",
    letterSpacing: isRTL ? "0" : "0.08em",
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
          ".svc-row",
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.07,
            ease: "power2.out",
            scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
          }
        );
      }, sectionRef);

      return () => ctx.revert();
    })();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="px-6 md:px-12 py-24 md:py-32"
      style={{ borderTop: "1px solid var(--hairline)" }}
    >
      <p style={{ ...MONO, color: "var(--muted)" }} className="mb-12">{t.label}</p>

      {t.items.map((svc) => (
        <div
          key={svc.id}
          className="svc-row flex items-center justify-between py-5 group"
          style={{ borderBottom: "1px solid var(--hairline)", cursor: "default" }}
        >
          <div className="flex items-baseline gap-6">
            <span style={{ ...MONO, color: "var(--muted)" }}>{svc.id}</span>
            <span
              className="transition-colors duration-200 group-hover:text-[color:var(--accent)]"
              style={{
                fontFamily: "var(--font-space-grotesk)",
                fontSize: "clamp(20px, 3vw, 32px)",
                fontWeight: 500,
                letterSpacing: isRTL ? "0" : "-0.02em",
                color: "var(--ink)",
                transition: "color 0.2s",
              }}
            >
              {svc.name}
            </span>
          </div>
          <span
            className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200"
            style={{
              fontFamily: "var(--font-space-grotesk)",
              fontSize: "clamp(20px, 3vw, 32px)",
              color: "var(--muted)",
            }}
          >
            ↗
          </span>
        </div>
      ))}

      <div className="mt-12">
        <a
          href="#contact"
          style={{
            ...MONO,
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "12px 24px",
            border: "1px solid var(--hairline)",
            color: "var(--ink)",
            textDecoration: "none",
            transition: "border-color 0.2s, color 0.2s",
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--ink)"; e.currentTarget.style.color = "var(--accent)"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--hairline)"; e.currentTarget.style.color = "var(--ink)"; }}
        >
          {t.cta}
        </a>
      </div>
    </section>
  );
}
